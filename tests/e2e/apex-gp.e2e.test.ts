/**
 * Browser test of the production build of Apex GP (needs `npm run build -w apex-gp` and
 * `npx playwright install chromium`). The page must draw its three.js canvas, show the start menu
 * with the control list, start the countdown on a key press, and run without page errors.
 */
import path from 'node:path';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { launchChromium, serveDist } from './kit-browser.js';

const root = path.resolve(import.meta.dirname, '../..');
let browser: Browser;

beforeAll(async () => {
  browser = await launchChromium();
});
afterAll(async () => {
  await browser?.close();
});

describe('Apex GP production build', () => {
  it('draws the race, lists its controls and runs without page errors', async () => {
    const server = await serveDist(path.join(root, 'examples', 'apex-gp', 'dist'));
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(String(err)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    try {
      await page.goto(server.url);
      await page.waitForSelector('canvas', { timeout: 60_000 });
      await page.waitForFunction(() => (document.getElementById('hud')?.textContent ?? '').includes('Steer'), null, { timeout: 60_000 });
      const size = await page.evaluate(() => {
        const c = document.querySelector('canvas');
        return c ? { w: c.width, h: c.height } : null;
      });
      expect(size?.w).toBeGreaterThan(0);
      expect(size?.h).toBeGreaterThan(0);

      await page.waitForTimeout(800);
      await page.keyboard.press('Enter');
      await page.keyboard.down('KeyW');
      await page.waitForTimeout(1500);
      await page.keyboard.up('KeyW');
      expect(errors).toEqual([]);
    } finally {
      await page.close();
      await server.close();
    }
  });
});
