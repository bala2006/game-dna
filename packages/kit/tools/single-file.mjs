#!/usr/bin/env node
// Packs a Vite build into one HTML file: every module script and stylesheet in <dist>/index.html
// is inlined, and relative URLs in them that name a non-code file in <dist> become data URIs.
// Usage: node single-file.mjs <dist> [out.html]
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [distArg, outArg] = process.argv.slice(2);
if (!distArg) {
  console.error('usage: node single-file.mjs <dist> [out.html]');
  process.exit(1);
}
const dist = path.resolve(distArg), index = path.join(dist, 'index.html');
if (!existsSync(index)) {
  console.error(`single-file: ${index} not found; run vite build first`);
  process.exit(1);
}
const locate = (src) => {
  const file = path.resolve(dist, src.replace(/^\.?\//, ''));
  if (!file.startsWith(dist)) throw new Error(`single-file: ${src} is outside ${dist}`);
  return file;
};

const MIME = { '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };
const CODE = new Set(['.js', '.mjs', '.css', '.html']);
/** Replaces each "./" or "../" URL that names a non-code file under dist with a data URI. Bases are tried in order. */
function inlineAssets(text, bases) {
  return text.replace(/(["'(])(\.{1,2}\/[^"'()\s]+)(?=["')])/g, (match, quote, url) => {
    const ext = path.extname(url).toLowerCase();
    if (CODE.has(ext)) return match;
    for (const base of bases) {
      const file = path.resolve(base, url);
      if (!file.startsWith(dist + path.sep) || !statSync(file, { throwIfNoEntry: false })?.isFile()) continue;
      return `${quote}data:${MIME[ext] ?? 'application/octet-stream'};base64,${readFileSync(file).toString('base64')}`;
    }
    return match;
  });
}
const inlineFile = (src) => {
  const file = locate(src);
  return inlineAssets(readFileSync(file, 'utf8'), [path.dirname(file), dist]);
};

const html = readFileSync(index, 'utf8')
  .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, (_, src) => `<script type="module">${inlineFile(src).replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g, (_, href) => `<style>${inlineFile(href)}</style>`)
  .replace(/<link rel="modulepreload"[^>]*>/g, '');
const out = path.resolve(outArg ?? path.join(dist, 'single.html'));
writeFileSync(out, html);
console.error(`single-file: wrote ${path.relative(process.cwd(), out)} (${(html.length / 1024).toFixed(0)} KB)`);
