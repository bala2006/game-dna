import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const root = path.resolve(import.meta.dirname, '..');
const tool = path.join(root, 'packages/kit/tools/single-file.mjs');
const tmp = mkdtempSync(path.join(tmpdir(), 'single-file-test-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

let count = 0;

/** A Vite-shaped dist: index.html loads assets/index.js and assets/index.css, plus the extra files given. */
function makeDist(extra: Record<string, string | Buffer>, js: string, css = 'body{margin:0}'): string {
  const dir = path.join(tmp, `dist-${count++}`);
  const put = (rel: string, body: string | Buffer) => {
    mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    writeFileSync(path.join(dir, rel), body);
  };
  put('index.html', '<!doctype html><html><head><link rel="stylesheet" crossorigin href="./assets/index.css"></head><body><script type="module" crossorigin src="./assets/index.js"></script></body></html>');
  put('assets/index.js', js);
  put('assets/index.css', css);
  for (const [rel, body] of Object.entries(extra)) put(rel, body);
  return dir;
}

function pack(dir: string): { status: number | null; html: string } {
  const out = path.join(dir, 'single.html');
  const r = spawnSync(process.execPath, [tool, dir, out], { encoding: 'utf8' });
  return { status: r.status, html: r.status === 0 ? readFileSync(out, 'utf8') : '' };
}

const dataUri = (mime: string, bytes: Buffer) => `data:${mime};base64,${bytes.toString('base64')}`;

describe('single-file.mjs', () => {
  it('keeps a relative URL that names no file in dist as written', () => {
    const dir = makeDist({}, 'const u = "./missing.json";');
    const r = pack(dir);
    expect(r.status).toBe(0);
    expect(r.html).toContain('<script type="module">const u = "./missing.json";</script>');
    expect(r.html).not.toContain('data:');
  });

  it('inlines a public file that the script loads by a relative URL', () => {
    const wav = Buffer.from([0x52, 0x49, 0x46, 0x46, 0, 1, 2, 3]);
    const dir = makeDist({ 'sfx-ping.wav': wav }, 'new Audio("./sfx-ping.wav");');
    const r = pack(dir);
    expect(r.html).toContain(`new Audio("${dataUri('audio/wav', wav)}");`);
    expect(r.html).not.toContain('./sfx-ping.wav');
  });

  it('inlines a file that a stylesheet references relative to the stylesheet folder', () => {
    const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>');
    const dir = makeDist({ 'bg.svg': svg }, 'void 0;', 'body{background:url("../bg.svg")}');
    const r = pack(dir);
    expect(r.html).toContain(`<style>body{background:url("${dataUri('image/svg+xml', svg)}")}</style>`);
  });

  it('resolves a module URL against the module folder before the page root', () => {
    const glb = Buffer.from([0x67, 0x6c, 0x54, 0x46]);
    const json = Buffer.from('{"levels":[]}');
    const dir = makeDist(
      { 'assets/model.glb': glb, 'data/levels.json': json },
      'new URL("./model.glb", import.meta.url); fetch("./data/levels.json");',
    );
    const r = pack(dir);
    expect(r.html).toContain(dataUri('model/gltf-binary', glb));
    expect(r.html).toContain(dataUri('application/json', json));
  });

  it('leaves code files and paths outside dist alone', () => {
    const dir = makeDist({ 'assets/chunk.js': 'export {};' }, 'import("./chunk.js"); fetch("./../../secret.txt");');
    writeFileSync(path.join(tmp, 'secret.txt'), 'outside dist');
    const r = pack(dir);
    expect(r.html).toContain('import("./chunk.js"); fetch("./../../secret.txt");');
    expect(r.html).not.toContain('data:');
  });
});
