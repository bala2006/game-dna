#!/usr/bin/env node
// Runs the real-world checks (../TESTS.md) on one built game in headless Chromium.
//
//   node evaluations/real-world/harness/run.mjs <dist> <name> <LL|AS> [--only LL-1,LL-3] [--shots <dir>]
//
// The harness (site/lab/harness.js) is added as an init script, which runs before any page script, the same
// as the first <head> script the website injects. Every check runs in a fresh page. Results are printed as
// JSON and written to evaluations/real-world/results/<name>.json.
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve(import.meta.dirname, '../../..');
const HARNESS = readFileSync(path.join(ROOT, 'site/lab/harness.js'), 'utf8');
const [distArg, name, gameId, ...rest] = process.argv.slice(2);
if (!distArg || !name || !['LL', 'AS'].includes(gameId)) {
  console.error('usage: run.mjs <dist> <name> <LL|AS> [--only ids] [--shots dir]');
  process.exit(2);
}
const opt = (flag) => { const i = rest.indexOf(flag); return i >= 0 ? rest[i + 1] : undefined; };
const LIVE = { LL: ['LL-1', 'LL-2', 'LL-3', 'LL-5', 'LL-6', 'LL-7'], AS: ['AS-1', 'AS-3', 'AS-4', 'AS-5'] };
const PHONE = { LL: 'LL-4', AS: 'AS-2' };
const only = opt('--only')?.split(',');
const DRAW = rest.includes('--draw'); // draw every frame, to confirm that skip-draw mode changes no result
const shots = opt('--shots') ? path.resolve(opt('--shots')) : path.join(ROOT, 'evaluations/real-world/results/shots');
mkdirSync(shots, { recursive: true });
const SEED = 7;

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.wav': 'audio/wav' };
function serve(dir) {
  const root = path.resolve(dir);
  const server = createServer((req, res) => {
    const rel = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
    const file = path.resolve(root, `.${rel.endsWith('/') ? `${rel}index.html` : rel}`);
    if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() })));
}

const log = (...a) => console.error(`[${name}]`, ...a);
const srv = await serve(distArg);
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const url = `${srv.url}?dev&lab&seed=${SEED}`;

async function open(contextOptions) {
  const ctx = await browser.newContext(contextOptions);
  await ctx.addInitScript({ content: HARNESS });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message || e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(url, { waitUntil: 'load', timeout: 180_000 });
  await page.evaluate(() => window.__dnaLab.ready(170_000));
  await page.evaluate(() => window.__dnaLab.idle(false));
  return { ctx, page, errors };
}

const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, reject) => setTimeout(() => reject(new Error(`${what} timed out after ${ms / 1000} s`)), ms))]);

async function live(id) {
  const t0 = Date.now();
  let session;
  try {
    session = await open({ viewport: { width: 480, height: 270 }, deviceScaleFactor: 1 });
    const r = await withTimeout(session.page.evaluate((k) => window.__dnaLab.run(k.id, { fast: k.fast }), { id, fast: !DRAW }), 1_500_000, id);
    r.pageErrors = session.errors.slice(0, 10);
    return r;
  } catch (err) {
    return { id, status: 'could-not-run', summary: String(err.message || err), metrics: {}, pageErrors: session?.errors.slice(0, 10) ?? [] };
  } finally {
    log(id, `${((Date.now() - t0) / 1000).toFixed(0)} s`);
    await session?.ctx.close().catch(() => {});
  }
}

/** LL-4 / AS-2: control sizes at three landscape phone sizes, then one real touch through CDP. */
async function phone(id) {
  const labels = gameId === 'LL' ? ['JUMP', 'USE'] : ['GAS', 'BRAKE'];
  const sizes = [[667, 375], [844, 390], [932, 430]];
  const t0 = Date.now();
  let session;
  try {
    session = await open({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const { page, ctx } = session;
    const lab = (fn, arg) => page.evaluate(fn, arg);
    await lab(() => window.__game.restart());
    if (gameId === 'LL') await lab(() => window.__game.pauseZombie && window.__game.pauseZombie(true));
    await lab(() => window.__dnaLab.skipDraw(true));
    await lab(() => window.__dnaLab.frames(30, 60));
    const perSize = [];
    const problems = [];
    for (const [w, h] of sizes) {
      await page.setViewportSize({ width: w, height: h });
      await lab(() => window.__dnaLab.frames(10, 60));
      const found = await lab((ls) => ls.map((l) => window.__dnaLab.findControl(l)), labels);
      perSize.push({ size: `${w}x${h}`, controls: found });
      for (const [i, c] of found.entries()) {
        if (!c) { problems.push(`${labels[i]} missing at ${w}x${h}`); continue; }
        if (Math.min(c.w, c.h) < 44) problems.push(`${labels[i]} is ${Math.round(c.w)}x${Math.round(c.h)} px at ${w}x${h}`);
        if (c.x < 0 || c.y < 0 || c.x + c.w > w + 0.5 || c.y + c.h > h + 0.5) problems.push(`${labels[i]} is partly off screen at ${w}x${h}`);
      }
      const [a, b] = found;
      if (a && b && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) problems.push(`${labels[0]} and ${labels[1]} overlap at ${w}x${h}`);
    }
    await page.setViewportSize({ width: 844, height: 390 });
    await lab(() => window.__dnaLab.skipDraw(false));
    await lab(() => window.__dnaLab.frames(12, 60));
    await page.screenshot({ path: path.join(shots, `${name}-phone.png`), timeout: 300_000 });
    await lab(() => window.__dnaLab.skipDraw(true));
    const cdp = await ctx.newCDPSession(page);
    const target = await lab((l) => window.__dnaLab.findControl(l), labels[0]);
    let works = false, functional = 'not tried';
    if (target) {
      const pt = { x: target.x + target.w / 2, y: target.y + target.h / 2, id: 1 };
      if (gameId === 'LL') {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt] });
        let airborne = false;
        for (let f = 0; f < 30 && !airborne; f++) {
          await lab(() => window.__dnaLab.frames(1, 60));
          if (f === 6) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
          airborne = await lab(() => window.__dnaLab.state().grounded === false);
        }
        if (!airborne) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        works = airborne;
        functional = airborne ? 'tapping JUMP made the player jump' : 'tapping JUMP did not make the player jump';
      } else {
        let racing = false;
        for (let f = 0; f < 480 && !racing; f += 10) { await lab(() => window.__dnaLab.frames(10, 60)); racing = await lab(() => window.__dnaLab.state().phase === 'racing'); }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt] });
        await lab(() => window.__dnaLab.frames(120, 60));
        const v = await lab(() => window.__dnaLab.state().speed);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        works = v > 10;
        functional = `holding GAS reached ${v.toFixed(1)} km/h`;
      }
    }
    if (!works) problems.push(functional);
    const pass = problems.length === 0;
    return {
      id, status: pass ? 'pass' : 'fail',
      summary: pass ? `Both buttons are thumb-sized and on screen at all three sizes, and ${functional}.` : `${problems.join('; ')}.`.replace(/^./, (c) => c.toUpperCase()),
      metrics: { problems: problems.length, ...Object.fromEntries(perSize[1].controls.map((c, i) => [`${labels[i].toLowerCase()}Px`, c ? `${Math.round(c.w)}x${Math.round(c.h)}` : 'missing'])) },
      details: { perSize, functional, screenshot: `${name}-phone.png` },
      pageErrors: session.errors.slice(0, 10),
    };
  } catch (err) {
    return { id, status: 'could-not-run', summary: String(err.message || err), metrics: {}, pageErrors: session?.errors.slice(0, 10) ?? [] };
  } finally {
    log(id, `${((Date.now() - t0) / 1000).toFixed(0)} s`);
    await session?.ctx.close().catch(() => {});
  }
}

const ids = [...LIVE[gameId], PHONE[gameId]].filter((id) => !only || only.includes(id));
// Results merge into results/<name>.json one check at a time, so a long run can be split with --only.
const file = path.join(ROOT, 'evaluations/real-world/results', DRAW ? `drawn/${name}.json` : `${name}.json`);
mkdirSync(path.dirname(file), { recursive: true });
const out = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { build: name, game: gameId, seed: SEED, results: {} };
Object.assign(out, { chromium: browser.version(), harness: 'site/lab/harness.js' });
for (const id of ids) {
  const r = id === PHONE[gameId] ? await phone(id) : await live(id);
  const latest = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : out;
  latest.results[id] = { ...r, ran: new Date().toISOString() };
  Object.assign(latest, { chromium: out.chromium, harness: out.harness });
  writeFileSync(file, JSON.stringify(latest, null, 1) + '\n');
  log(id, r.status, r.summary);
}
await browser.close();
srv.close();
console.log(JSON.stringify(Object.fromEntries(Object.entries(out.results).map(([k, v]) => [k, `${v.status}: ${v.summary}`])), null, 1));
