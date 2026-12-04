#!/usr/bin/env node
// Assembles the GitHub Pages site in _site/ from site/, the four built demo games, the README
// screenshots and the benchmark builds for the lab. Dependency-free. Run `npm run build:apps` first.
//
//   site/**                    -> _site/**            (except site/lab/builds/**)
//   examples/<app>/dist/**         -> _site/play/<app>/**   (the six games in APPS)
//   docs/images/*.png          -> _site/img/
//   site/lab/builds/<name>/**  -> _site/lab/builds/<name>/**, with the lab harness injected as the
//                                 first child of <head> in index.html
//   _site/lab/builds.json      the names of the lab builds found, for the lab page
//   _site/.nojekyll            so GitHub Pages serves the files as they are, without Jekyll
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const siteDir = path.join(root, 'site');
const out = path.join(root, '_site');
const APPS = ['gravity-shift', 'neon-survivor', 'ridgeline-racer', 'trail-walk', 'apex-gp', 'gravity-flip'];
const BUILDS_REL = path.join('lab', 'builds');
const HARNESS_TAG = '<script src="../../harness.js"></script>';

const rel = (p) => path.relative(root, p) || '.';

function fail(message) {
  console.error(`build-site: ${message}`);
  process.exit(1);
}

function warn(message) {
  console.warn(`build-site: warning: ${message}`);
}

// 1. Check the inputs before touching _site/.
if (!existsSync(path.join(siteDir, 'index.html'))) fail('site/index.html is missing.');

const missing = APPS.filter((app) => !existsSync(path.join(root, 'examples', app, 'dist', 'index.html')));
if (missing.length) {
  fail(`no build found for ${missing.map((a) => `examples/${a}/dist`).join(', ')}. Run \`npm run build:apps\` first, then run this script again.`);
}

for (const name of existsSync(path.join(siteDir, 'data')) ? readdirSync(path.join(siteDir, 'data')) : []) {
  if (!name.endsWith('.json')) continue;
  const file = path.join(siteDir, 'data', name);
  try {
    JSON.parse(readFileSync(file, 'utf8'));
  } catch (err) {
    fail(`${rel(file)} is not valid JSON: ${err instanceof Error ? err.message : String(err)}`);
  }
}

// 2. Start from an empty _site/.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// 3. The site itself, without the lab builds.
cpSync(siteDir, out, {
  recursive: true,
  filter: (src) => {
    const r = path.relative(siteDir, src);
    if (path.basename(src) === '.DS_Store') return false;
    return r !== BUILDS_REL && !r.startsWith(BUILDS_REL + path.sep);
  },
});

// 4. The four demo games.
for (const app of APPS) {
  cpSync(path.join(root, 'examples', app, 'dist'), path.join(out, 'play', app), { recursive: true });
}

// 5. Screenshots.
const imagesDir = path.join(root, 'docs', 'images');
const images = existsSync(imagesDir) ? readdirSync(imagesDir).filter((f) => f.toLowerCase().endsWith('.png')) : [];
mkdirSync(path.join(out, 'img'), { recursive: true });
for (const file of images) copyFileSync(path.join(imagesDir, file), path.join(out, 'img', file));

// 6. Lab builds, each with the harness as the first child of <head>, plus _site/lab/builds.json
//    listing them, so the lab page knows which builds exist without probing for missing files.
const buildsSrc = path.join(siteDir, BUILDS_REL);
const labBuilds = [];
if (!existsSync(buildsSrc)) {
  warn('site/lab/builds/ does not exist yet. The lab page will show "Build not available yet" for every build.');
} else {
  if (!existsSync(path.join(siteDir, 'lab', 'harness.js'))) {
    warn('site/lab/harness.js does not exist yet. The lab builds will load, but live checks will report "could not run".');
  }
  for (const entry of readdirSync(buildsSrc, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const from = path.join(buildsSrc, entry.name);
    const to = path.join(out, BUILDS_REL, entry.name);
    cpSync(from, to, { recursive: true });
    const index = path.join(to, 'index.html');
    if (!existsSync(index)) {
      warn(`${rel(from)} has no index.html; the lab cannot load it.`);
      continue;
    }
    const html = readFileSync(index, 'utf8');
    if (!html.includes(HARNESS_TAG)) {
      const head = /<head(\s[^>]*)?>/i.exec(html);
      if (!head) fail(`${rel(path.join(from, 'index.html'))} has no <head> element to inject the lab harness into.`);
      const at = head.index + head[0].length;
      writeFileSync(index, `${html.slice(0, at)}\n${HARNESS_TAG}${html.slice(at)}`);
    }
    labBuilds.push(entry.name);
  }
}
mkdirSync(path.join(out, 'lab'), { recursive: true });
writeFileSync(path.join(out, 'lab', 'builds.json'), `${JSON.stringify({ builds: labBuilds.sort() }, null, 2)}\n`);

// 7. Turn off Jekyll on GitHub Pages.
writeFileSync(path.join(out, '.nojekyll'), '');

console.log(`build-site: wrote ${rel(out)}/`);
console.log(`  games: ${APPS.map((a) => `play/${a}/`).join(', ')}`);
console.log(`  images: ${images.length ? images.map((f) => `img/${f}`).join(', ') : 'none'}`);
console.log(`  lab builds: ${labBuilds.length ? labBuilds.join(', ') : 'none'}`);
