// Shared installer core. Every host adapter hands it a list of files to install and the base folder
// they belong to. The core never knows a host's format; it only places, tracks and removes files.
//
// Safety rules:
// - A file that exists and that GameDNA did not install is never overwritten, removed or adopted.
//   An identical unowned file is left alone and is not recorded as owned.
// - A file GameDNA installed and the user edited is kept unless force is set.
// - Every owned file is recorded with its SHA-256 in .gamedna/install-<host>.json under the base.
// - Paths are relative and must stay inside the base. Absolute paths and ".." segments are refused,
//   both in the planned files and in keys read from a manifest.
// - Nothing is read or written through a symbolic link, at any depth, including the manifest.
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, rmdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export const INSTALLER_VERSION = '3.0.0-rc.1';
export const MANIFEST_DIR = '.gamedna';

const sha = (buf) => createHash('sha256').update(buf).digest('hex');

export function manifestRel(host) {
  return `${MANIFEST_DIR}/install-${host}.json`;
}

/** Normalizes a relative path to forward slashes and refuses anything that could leave the base. */
export function safeRelative(rel) {
  if (typeof rel !== 'string' || rel.length === 0) throw new Error('empty install path');
  if (path.isAbsolute(rel) || rel.startsWith('/') || rel.startsWith('\\') || /^[A-Za-z]:/.test(rel)) throw new Error(`absolute install path refused: ${rel}`);
  const parts = rel.split(/[\\/]+/);
  if (parts.some((p) => p === '' || p === '..' || p === '.')) throw new Error(`unsafe install path refused: ${rel}`);
  return parts.join('/');
}

/** Throws when any existing component between base and rel is a symbolic link. */
export function assertNoSymlink(base, rel) {
  let cur = base;
  for (const part of rel.split('/')) {
    cur = path.join(cur, part);
    if (existsSync(cur) && lstatSync(cur).isSymbolicLink()) {
      throw new Error(`refusing to use a symbolic link: ${path.relative(base, cur).split(path.sep).join('/')}`);
    }
  }
}

function readManifest(base, host, legacyRel) {
  const candidates = [manifestRel(host), legacyRel].filter(Boolean);
  for (const rel of candidates) {
    const file = path.join(base, rel);
    assertNoSymlink(base, rel);
    if (!existsSync(file)) continue;
    const j = JSON.parse(readFileSync(file, 'utf8'));
    const files = {};
    for (const [key, hash] of Object.entries(j.files ?? {})) {
      // A manifest is data, not authority: every key must be a safe relative path before it is used.
      files[safeRelative(key)] = hash;
    }
    return { file, rel, files, gamedna: j.gamedna ?? null };
  }
  return { file: path.join(base, manifestRel(host)), rel: manifestRel(host), files: {}, gamedna: null };
}

function pruneEmptyDirs(base, rel) {
  let dir = path.dirname(path.join(base, rel));
  while (dir.startsWith(base) && dir !== base) {
    try { rmdirSync(dir); } catch { break; }
    dir = path.dirname(dir);
  }
}

/** Removes a manifest written by an earlier GameDNA version after its records moved to the new manifest. */
function retireLegacy(base, legacyRel, dryRun) {
  if (dryRun || !legacyRel) return;
  const file = path.join(base, legacyRel);
  assertNoSymlink(base, legacyRel);
  if (existsSync(file)) rmSync(file);
}

function writeManifest(base, host, files, gamednaVersion, dryRun) {
  const rel = manifestRel(host);
  const file = path.join(base, rel);
  if (dryRun) return;
  assertNoSymlink(base, rel);
  if (Object.keys(files).length === 0) {
    if (existsSync(file)) rmSync(file);
    pruneEmptyDirs(base, rel);
    return;
  }
  mkdirSync(path.dirname(file), { recursive: true });
  const body = { version: 1, host, gamedna: gamednaVersion, files: Object.fromEntries(Object.entries(files).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) };
  writeFileSync(file, `${JSON.stringify(body, null, 2)}\n`);
}

/**
 * Installs or updates the planned files. `planned` is [{ from, to }]: `from` is an absolute source
 * file and `to` a relative destination under `base`. Files GameDNA owned but no longer plans are
 * removed when unchanged and kept when edited. The manifest is written even when a step fails, so
 * every file that did get written is still recorded.
 */
export function installPlanned({ base, host, planned, gamednaVersion, legacyRel = null, dryRun = false, force = false }) {
  const manifest = readManifest(base, host, legacyRel);
  const report = { created: [], updated: [], unchanged: [], keptUserEdits: [], conflicts: [], removed: [], obsoleteKept: [] };
  const next = { ...manifest.files };
  const wanted = new Set();
  try {
    for (const { from, to: rawTo } of planned) {
      const to = safeRelative(rawTo);
      wanted.add(to);
      assertNoSymlink(base, to);
      const data = readFileSync(from);
      const hash = sha(data);
      const dest = path.join(base, to);
      const recorded = manifest.files[to];
      if (existsSync(dest)) {
        const current = sha(readFileSync(dest));
        if (current === hash) {
          report.unchanged.push(to);
          if (recorded) next[to] = hash; // owned and current; an identical unowned file stays unowned
          continue;
        }
        if (!recorded) {
          report.conflicts.push(to);
          delete next[to];
          continue;
        }
        if (current !== recorded && !force) {
          report.keptUserEdits.push(to);
          continue;
        }
        report.updated.push(to);
      } else {
        report.created.push(to);
      }
      next[to] = hash;
      if (!dryRun) {
        mkdirSync(path.dirname(dest), { recursive: true });
        writeFileSync(dest, data);
      }
    }
    for (const rel of Object.keys(manifest.files)) {
      if (wanted.has(rel)) continue;
      const dest = path.join(base, rel);
      if (!existsSync(dest)) { delete next[rel]; continue; }
      assertNoSymlink(base, rel);
      if (sha(readFileSync(dest)) === manifest.files[rel] || force) {
        report.removed.push(rel);
        delete next[rel];
        if (!dryRun) { rmSync(dest); pruneEmptyDirs(base, rel); }
      } else {
        report.obsoleteKept.push(rel);
      }
    }
  } finally {
    writeManifest(base, host, next, gamednaVersion, dryRun);
    retireLegacy(base, legacyRel, dryRun);
  }
  return report;
}

/** Removes every file GameDNA owns under this host and base that is unchanged. Edited files stay. */
export function uninstallOwned({ base, host, legacyRel = null, dryRun = false, force = false }) {
  const manifest = readManifest(base, host, legacyRel);
  const report = { removed: [], keptUserEdits: [], missing: [] };
  const remaining = {};
  for (const [rel, hash] of Object.entries(manifest.files)) {
    const dest = path.join(base, rel);
    if (!existsSync(dest)) { report.missing.push(rel); continue; }
    assertNoSymlink(base, rel);
    if (!force && sha(readFileSync(dest)) !== hash) { report.keptUserEdits.push(rel); remaining[rel] = hash; continue; }
    report.removed.push(rel);
    if (!dryRun) { rmSync(dest); pruneEmptyDirs(base, rel); }
  }
  writeManifest(base, host, remaining, manifest.gamedna, dryRun);
  retireLegacy(base, legacyRel, dryRun);
  return report;
}

/** Reports what the manifest records and what is on disk now, without writing. */
export function statusOf({ base, host, legacyRel = null }) {
  const manifest = readManifest(base, host, legacyRel);
  const entries = Object.entries(manifest.files);
  const modified = [], missing = [];
  for (const [rel, hash] of entries) {
    const dest = path.join(base, rel);
    if (!existsSync(dest)) missing.push(rel);
    else if (sha(readFileSync(dest)) !== hash) modified.push(rel);
  }
  return {
    installed: entries.length > 0,
    manifest: existsSync(manifest.file) ? manifest.rel : null,
    gamedna: manifest.gamedna,
    files: entries.length,
    modified,
    missing,
  };
}

/** Lists the regular files under a directory, sorted, as relative paths with forward slashes. */
export function listFiles(dir, prefix = '') {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
    const full = path.join(dir, e.name);
    const rel = prefix ? `${prefix}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...listFiles(full, rel));
    else if (e.isFile()) out.push(rel);
  }
  return out;
}
