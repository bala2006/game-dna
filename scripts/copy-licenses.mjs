#!/usr/bin/env node
// Writes <dist>/THIRD_PARTY_LICENSES.txt with the license text of each named package, plus the text of any
// `--notices <file>` (for code vendored inside a package, such as the libraries inside Phaser's bundle).
//   node copy-licenses.mjs <dist> <package...> [--notices <file>]
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const [dist, ...rest] = process.argv.slice(2);
const at = rest.indexOf('--notices');
const noticeFiles = at >= 0 ? rest.slice(at + 1) : [];
const pkgs = at >= 0 ? rest.slice(0, at) : rest;
const req = createRequire(path.join(process.cwd(), 'package.json'));
const packageDir = (name) => {
  try {
    return path.dirname(req.resolve(`${name}/package.json`));
  } catch {
    // Packages with an `exports` map (three) hide package.json; walk up from the entry point instead.
    let dir = path.dirname(req.resolve(name));
    while (!existsSync(path.join(dir, 'package.json')) || JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8')).name !== name) dir = path.dirname(dir);
    return dir;
  }
};
const firstParty = readFileSync(fileURLToPath(new URL('../LICENSE', import.meta.url)), 'utf8').trim();
const parts = pkgs.map((name) => {
  const dir = packageDir(name);
  const pkg = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const file = readdirSync(dir).find((f) => /^licen[cs]e/i.test(f));
  return `${pkg.name}@${pkg.version} (${pkg.license})\n${'-'.repeat(60)}\n${file ? readFileSync(path.join(dir, file), 'utf8').trim() : 'See the package repository.'}\n`;
});
for (const f of noticeFiles) parts.push(readFileSync(path.resolve(f), 'utf8').trim() + '\n');
writeFileSync(path.join(dist, 'THIRD_PARTY_LICENSES.txt'), `Third-party code in this build. Game code and assets: MIT, GameDNA contributors.\n\n${firstParty}\n\n${parts.join('\n')}`);
console.log(`copy-licenses: ${[...pkgs, ...noticeFiles.map((f) => path.basename(f))].join(', ')} -> ${dist}/THIRD_PARTY_LICENSES.txt`);
