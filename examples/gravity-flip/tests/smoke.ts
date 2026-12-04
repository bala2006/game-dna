// Browser check: boots the real game in Edge/Chrome, walks the menus, then replays each level's
// verified solution through the GameScene and asserts the exit is reached with no page errors.
import { chromium } from 'playwright-core';
import { readFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';

const server = await createServer({ root: fileURLToPath(new URL('..', import.meta.url)), server: { port: 5188, strictPort: false }, logLevel: 'error' });
await server.listen();
const URL_ = `${server.resolvedUrls!.local[0]}?dev`;
const sol: Record<string, string> = JSON.parse(readFileSync(new URL('./solutions.json', import.meta.url), 'utf8'));
mkdirSync(new URL('./shots/', import.meta.url), { recursive: true });
const shot = (n: string) => fileURLToPath(new URL(`./shots/${n}.png`, import.meta.url));

const browser = await chromium.launch({ channel: process.env.CHANNEL ?? 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 725 } });
const errors: string[] = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
let fail = 0;
const check = (ok: boolean, msg: string) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) fail++; };

await page.goto(URL_);
await page.waitForFunction(() => (window as any).__gs?.game?.scene?.isActive('menu'), null, { timeout: 15000 });
await page.waitForTimeout(800);
await page.screenshot({ path: shot('menu') });
check(true, 'menu scene active');

await page.keyboard.press('Enter');
await page.waitForFunction(() => (window as any).__gs.game.scene.isActive('game'), null, { timeout: 5000 });
await page.waitForTimeout(600);
// Real keyboard: hold right, then flip; the sim must respond.
const before = await page.evaluate(() => { const s = (window as any).__gs.game.scene.getScene('game').sim; return { x: s.p.x, g: s.p.g }; });
await page.keyboard.down('ArrowRight'); await page.waitForTimeout(300); await page.keyboard.up('ArrowRight');
await page.keyboard.press('Space'); await page.waitForTimeout(400);
const after = await page.evaluate(() => { const s = (window as any).__gs.game.scene.getScene('game').sim; return { x: s.p.x, g: s.p.g }; });
check(after.x > before.x + 20 && after.g === -1, `keyboard moves (${before.x.toFixed(0)}→${after.x.toFixed(0)}) and flips gravity (g=${after.g})`);
await page.waitForTimeout(800);
await page.screenshot({ path: shot('level1-play') });

for (const [i, enc] of Object.entries(sol)) {
  const res = await page.evaluate(async ({ i, enc }) => {
    const game = (window as any).__gs.game;
    const script = enc.split(' ').map((t: string) => ({ left: t[0] === 'L', right: t[0] === 'R', flip: t.endsWith('F') }));
    game.scene.getScene('game').scene.start('game', { level: Number(i), script, fast: 3 });
    const t0 = performance.now();
    await new Promise((r) => setTimeout(r, 200));
    let frames = 0, worst = 0, last = performance.now();
    while (performance.now() - t0 < 30000) {
      await new Promise((r) => requestAnimationFrame(r));
      const now = performance.now(); worst = Math.max(worst, now - last); last = now; frames++;
      const s = game.scene.getScene('game').sim;
      if (s.won) return { won: true, deaths: s.deaths, ticks: s.tick, candies: s.candiesTaken(), frames, worst };
    }
    const s = game.scene.getScene('game').sim;
    return { won: false, deaths: s.deaths, ticks: s.tick, x: s.p.x, y: s.p.y, frames, worst };
  }, { i, enc });
  check(res.won && res.deaths === 0, `L${Number(i) + 1} replay reaches exit in game (deaths ${res.deaths}, ticks ${res.ticks}, worst frame ${res.worst.toFixed(0)} ms)`);
  await page.waitForTimeout(1300);
  await page.screenshot({ path: shot(`level${Number(i) + 1}-win`) });
}

// Mid-level visuals for the later levels.
for (const lv of [2, 4]) {
  await page.evaluate((lv) => (window as any).__gs.game.scene.getScene('game').scene.start('game', { level: lv }), lv);
  await page.waitForTimeout(2600);
  await page.screenshot({ path: shot(`level${lv + 1}-start`) });
}

// Restart the level repeatedly: object count must stay flat (no leaks).
const counts: number[] = [];
for (let k = 0; k < 6; k++) {
  await page.evaluate(() => (window as any).__gs.game.scene.getScene('game').scene.restart({ level: 4 }));
  await page.waitForTimeout(250);
  counts.push(await page.evaluate(() => (window as any).__gs.game.scene.getScene('game').children.length));
}
check(new Set(counts.slice(1)).size === 1, `display list stable across restarts (${counts.join(',')})`);

await page.evaluate(() => (window as any).__gs.game.scene.getScene('game').scene.start('levels'));
await page.waitForTimeout(900);
await page.screenshot({ path: shot('levels') });
await page.evaluate(() => (window as any).__gs.game.scene.getScene('levels').scene.start('end'));
await page.waitForTimeout(900);
await page.screenshot({ path: shot('end') });

check(errors.length === 0, `no page/console errors${errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''}`);
await browser.close();
await server.close();
console.log(fail ? `${fail} check(s) failed` : 'Smoke test passed');
process.exit(fail ? 1 : 0);
