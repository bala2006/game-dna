// Browser play check over the DevTools protocol (no extra deps).
// Serves dist/ itself, drives headless Chrome/Edge, prints a state report and writes screenshots to tests/e2e/shots.
//   npm run build && node tests/e2e/play-check.mjs
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const dist = resolve('dist');
const out = resolve('tests/e2e/shots');
mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer((req, res) => {
  const path = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname === '/' ? '/index.html' : new URL(req.url, 'http://x').pathname));
  if (!existsSync(path)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
  res.end(readFileSync(path));
}).listen(4317);
const BASE = 'http://127.0.0.1:4317/';

const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => p && existsSync(p));
const DEBUG = 9334;
const profile = join(out, 'profile');
const proc = spawn(chrome, ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required',
  `--remote-debugging-port=${DEBUG}`, `--user-data-dir=${profile}`, '--window-size=1280,720', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl = '';
for (let i = 0; i < 50 && !wsUrl; i++) { try { wsUrl = (await (await fetch(`http://127.0.0.1:${DEBUG}/json/version`)).json()).webSocketDebuggerUrl; } catch { await sleep(200); } }
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let nextId = 1; const pending = new Map(); const errors = [];
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
});
const send = (method, params = {}, sessionId) => new Promise((r) => { const id = nextId++; pending.set(id, r); ws.send(JSON.stringify({ id, method, params, sessionId })); });
async function page(url) {
  const { result: { targetId } } = await send('Target.createTarget', { url: 'about:blank' });
  const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Runtime.enable', {}, sessionId);
  await send('Page.enable', {}, sessionId);
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false }, sessionId);
  await send('Page.navigate', { url }, sessionId);
  const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sessionId)).result?.result?.value;
  const shot = async (name) => { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }, sessionId); writeFileSync(join(out, name + '.jpg'), Buffer.from(r.result.data, 'base64')); };
  const vk = { Enter: 13, KeyW: 87, KeyC: 67, KeyA: 65 };
  const key = (type, code, keyName) => send('Input.dispatchKeyEvent', { type, code, key: keyName, windowsVirtualKeyCode: vk[code], text: type === 'keyDown' && keyName.length === 1 ? keyName : undefined }, sessionId);
  return { ev, shot, key, close: () => send('Target.closeTarget', { targetId }) };
}
const report = {};
const state = `(() => { const g = window.__game; if (!g) return null; const p = g.cars[0]; return { screen: g.screen, phase: g.race.phase, time: +g.race.time.toFixed(1), speed: +p.speed.toFixed(1), gear: p.gear, lap: p.lap, pos: p.position, lat: +p.trackLat.toFixed(1), surface: p.surface, fps: +g.fps.toFixed(0), calls: g.drawCalls, cam: g.camera, paused: g.paused, ticks: g.ticks, cdt: +g.race.countdownTime.toFixed(2), lights: g.race.lights, aiMaxSpeed: +Math.max(...g.cars.slice(1).map(c => c.speed)).toFixed(1) }; })()`;

if (process.env.QUICK) { const q = await page(BASE + '?auto&quality=low'); for (let i = 0; i < 4; i++) { await sleep(2500); console.log(JSON.stringify(await q.ev(state))); } console.log(errors); proc.kill(); server.close(); process.exit(0); }
// 1) manual play: menu -> Enter -> hold W
const m = await page(BASE + '?quality=low');
await sleep(5000);
report.menu = await m.ev(state);
report.menuText = await m.ev(`document.querySelector('#hud').innerText.replace(/\\s+/g,' ').slice(0,120)`);
await m.shot('0-menu');
await m.key('keyDown', 'Enter', 'Enter'); await sleep(100); await m.key('keyUp', 'Enter', 'Enter');
await sleep(2500);
await m.shot('1-countdown');
report.countdown = await m.ev(state);
await m.key('keyDown', 'KeyW', 'w');
await sleep(9000);
report.manualDriving = await m.ev(state);
await m.shot('2-manual-chase');
await m.key('keyUp', 'KeyW', 'w');
await m.close();

// 2) auto driver, all cameras
const a = await page(BASE + '?auto&quality=low');
await sleep(18000);
report.auto = await a.ev(state);
await a.shot('3-auto-chase');
await a.ev(`window.__game.setCamera('cockpit')`); await sleep(1500);
await a.shot('4-auto-cockpit');
await a.ev(`window.__game.setCamera('thirdPerson')`); await sleep(1500);
await a.shot('5-auto-third');
report.autoLater = await a.ev(state);
report.errors = errors;
console.log(JSON.stringify(report, null, 1));
ws.close(); proc.kill(); server.close();
await sleep(800);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
process.exit(0);
