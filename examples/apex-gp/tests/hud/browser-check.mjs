// Visual and timing review of the HUD preview in headless Chrome over the DevTools protocol (no extra deps).
//   npx vite build --config src/hud/preview.vite.config.ts
//   node tests/hud/browser-check.mjs
// Prints each preview's report and writes screenshots into src/hud/.preview-dist (throwaway folder).
import { spawn } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = resolve('src/hud/.preview-dist');
const chrome = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find((p) => p && existsSync(p));
if (!chrome || !existsSync(join(dist, 'preview.html'))) {
  console.error('Need Chrome/Edge and a built preview (see header).');
  process.exit(1);
}
const PORT = 9333;
const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(dist, 'profile')}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let wsUrl = '';
for (let i = 0; i < 50 && !wsUrl; i++) {
  try { wsUrl = (await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()).webSocketDebuggerUrl; } catch { await sleep(200); }
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let nextId = 1;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}, sessionId) => new Promise((r) => {
  const id = nextId++;
  pending.set(id, r);
  ws.send(JSON.stringify({ id, method, params, sessionId }));
});

const base = pathToFileURL(join(dist, 'preview.html')).href;
const cases = [
  ['race', 800, 450], ['race', 667, 375], ['race', 667, 300], ['race', 1280, 720], ['race', 1920, 1080],
  ['countdown', 800, 450], ['menu', 800, 450], ['menu', 667, 375], ['results', 800, 450], ['results', 667, 375], ['pause', 800, 450],
];
for (const [screen, w, h] of cases) {
  const { result: { targetId } } = await send('Target.createTarget', { url: 'about:blank' });
  const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }, sessionId);
  await send('Page.enable', {}, sessionId);
  await send('Page.navigate', { url: `${base}?screen=${screen}&timer=1` }, sessionId);
  let title = '';
  for (let i = 0; i < 60 && !title.startsWith('HUDREPORT'); i++) {
    await sleep(150);
    const r = await send('Runtime.evaluate', { expression: 'document.title', returnByValue: true }, sessionId);
    title = r.result?.result?.value ?? '';
  }
  const shot = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
  writeFileSync(join(dist, `shot-${screen}-${w}x${h}.png`), Buffer.from(shot.result.data, 'base64'));
  console.log(`[${screen} ${w}x${h}] ${title.replace('HUDREPORT ', '') || 'NO REPORT'}`);
  await send('Target.closeTarget', { targetId });
}
ws.close();
proc.kill();
process.exit(0);
