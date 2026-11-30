/*
 * GameDNA real-world lab harness.
 *
 * Loaded as the first script of a benchmark build's page. With `?lab` in the URL it puts the page on a
 * virtual clock and exposes `window.__dnaLab`, which runs the player-facing checks in
 * evaluations/real-world/TESTS.md. It uses only the hooks the briefs asked for (`window.__game`), standard
 * DOM events, a stub standard gamepad and three.js's `__THREE_DEVTOOLS__` scene hook. It never reads or
 * patches game code.
 *
 * The same file runs in headless Chromium (evaluations/real-world/harness/run.mjs) and in the visitor's
 * browser on the project website (site/lab.html).
 */
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const LAB = params.has('lab');

  const real = {
    setTimeout: window.setTimeout.bind(window),
    raf: window.requestAnimationFrame.bind(window),
    perfNow: performance.now.bind(performance),
    dateNow: Date.now.bind(Date),
    getGamepads: navigator.getGamepads ? navigator.getGamepads.bind(navigator) : () => [],
  };

  /* ------------------------------------------------------------------ three.js scenes, renderer, camera */

  // three.js announces every Scene it constructs on __THREE_DEVTOOLS__. WebGLRenderer.render() then calls
  // scene.onBeforeRender(renderer, scene, camera), which tells us the renderer and the camera in use.
  const seen = { scenes: [], renderer: null, cameras: new Map() };
  // Skip-draw mode, used by the headless runner for checks that do not read GPU memory: renderer.render()
  // still updates the scene and camera matrices and reports the camera, but issues no WebGL draw calls.
  // Game code runs exactly as before; only the picture is not drawn, which software WebGL makes slow.
  let skipDraw = false;
  // Draw calls and triangles summed over every render() call of the last frame (post-processing included).
  let drawStats = { calls: 0, triangles: 0 }, lastFrameStats = { calls: 0, triangles: 0 };
  function patchRenderer(renderer) {
    if (renderer.__dnaLab) return;
    renderer.__dnaLab = true;
    const draw = renderer.render.bind(renderer);
    renderer.render = function (scene, camera) {
      if (!skipDraw || !scene || !scene.isScene || !camera) {
        const r = draw(scene, camera);
        const info = renderer.info && renderer.info.render;
        if (info) { drawStats.calls += info.calls; drawStats.triangles += info.triangles; }
        return r;
      }
      if (scene.matrixWorldAutoUpdate !== false) scene.updateMatrixWorld();
      if (camera.parent === null && camera.matrixWorldAutoUpdate !== false) camera.updateMatrixWorld();
      scene.onBeforeRender(renderer, scene, camera, null);
      if (typeof scene.onAfterRender === 'function') scene.onAfterRender(renderer, scene, camera, null);
    };
  }
  const devtools = new EventTarget();
  devtools.addEventListener('observe', (e) => {
    const scene = e.detail;
    if (!scene || !scene.isScene) return;
    seen.scenes.push(scene);
    let user = scene.onBeforeRender;
    const wrapped = function (renderer, s, camera) {
      if (renderer && renderer.info) { seen.renderer = renderer; patchRenderer(renderer); }
      if (camera && camera.isPerspectiveCamera) seen.cameras.set(scene, camera);
      return user.apply(this, arguments);
    };
    Object.defineProperty(scene, 'onBeforeRender', { configurable: true, get: () => wrapped, set: (fn) => { user = fn; } });
  });
  window.__THREE_DEVTOOLS__ = devtools;

  const descendants = (o) => { let n = 0; o.traverse(() => { n++; }); return n; };
  /** The scene drawn with a perspective camera that has the most objects: the game world. */
  function mainScene() {
    let best = null, size = -1;
    for (const s of seen.cameras.keys()) { const n = descendants(s); if (n > size) { best = s; size = n; } }
    return best;
  }
  function cameraPosition() {
    const s = mainScene();
    const c = s && seen.cameras.get(s);
    if (!c) return null;
    const e = c.matrixWorld.elements;
    return [e[12], e[13], e[14]];
  }
  function memory() {
    const m = seen.renderer && seen.renderer.info && seen.renderer.info.memory;
    return m ? { geometries: m.geometries, textures: m.textures } : null;
  }

  /* ------------------------------------------------------------------ virtual clock */

  let now = 0;
  const dateZero = real.dateNow();
  let nextId = 1;
  const rafs = new Map();
  const timers = new Map();
  const runSafe = (fn, args) => {
    try { typeof fn === 'function' ? fn(...args) : (0, eval)(String(fn)); } catch (err) { console.error(err); }
  };
  /** Advance virtual time by `ms`: fire due timers in order, then one round of animation frames. */
  let stepping = false, spins = 0;
  const warned = new Set();
  const warnOnce = (msg) => { if (!warned.has(msg)) { warned.add(msg); console.warn(`[dna-lab] ${msg}`); } };
  function step(ms) {
    const target = now + ms;
    stepping = true;
    drawStats = { calls: 0, triangles: 0 };
    let fired = 0;
    for (;;) {
      let key = null, due = null;
      for (const [k, t] of timers) if (t.at <= target && (!due || t.at < due.at)) { key = k; due = t; }
      if (!due) break;
      if (++fired > 5000) { warnOnce('more than 5000 timers fired in one frame; the rest wait for the next frame'); break; }
      now = Math.max(now, due.at);
      if (due.every) due.at += due.every; else timers.delete(key);
      runSafe(due.fn, due.args);
    }
    now = target;
    const callbacks = [...rafs.values()];
    rafs.clear();
    for (const cb of callbacks) runSafe(cb, [now]);
    if (drawStats.calls) lastFrameStats = drawStats;
    stepping = false;
    spins = 0;
  }
  // A page that busy-waits on the clock between frames would freeze on a stopped clock: let it advance.
  function clock() {
    if (!stepping && ++spins > 200000) { spins = 0; now += 1; warnOnce('the page busy-waited on the clock; virtual time was advanced'); }
    return now;
  }

  // Idle mode: while no check runs, real animation frames drive the virtual clock, so the game is playable.
  let idle = true, lastReal = real.perfNow();
  function idleLoop() {
    const t = real.perfNow();
    if (idle) step(Math.min(50, Math.max(1, t - lastReal)));
    lastReal = t;
    real.raf(idleLoop);
  }

  const pad = {
    id: 'GameDNA lab pad (STANDARD GAMEPAD)', index: 0, connected: false, mapping: 'standard', timestamp: 0,
    axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })),
  };

  if (LAB) {
    performance.now = clock;
    Date.now = () => dateZero + clock();
    window.requestAnimationFrame = (cb) => { const id = nextId++; rafs.set(id, cb); return id; };
    window.cancelAnimationFrame = (id) => { rafs.delete(id); };
    const addTimer = (fn, ms, args, repeat) => {
      const id = nextId++;
      // Browsers never run a timer in the same instant it was set; a 1 ms floor keeps 0 ms loops finite.
      const delay = Math.max(1, Number(ms) || 0);
      timers.set(id, { at: now + delay, fn, args, every: repeat ? Math.max(1, delay) : 0 });
      return id;
    };
    window.setTimeout = (fn, ms, ...args) => addTimer(fn, ms, args, false);
    window.setInterval = (fn, ms, ...args) => addTimer(fn, ms, args, true);
    window.clearTimeout = window.clearInterval = (id) => { timers.delete(id); };
    navigator.getGamepads = () => (pad.connected ? [pad, null, null, null] : real.getGamepads());
    real.raf(idleLoop);
  }

  /* ------------------------------------------------------------------ input */

  const KEYS = {
    KeyW: ['w', 87], KeyA: ['a', 65], KeyS: ['s', 83], KeyD: ['d', 68], KeyE: ['e', 69], KeyR: ['r', 82], KeyN: ['n', 78],
    KeyC: ['c', 67], Space: [' ', 32], ArrowUp: ['ArrowUp', 38], ArrowDown: ['ArrowDown', 40], ArrowLeft: ['ArrowLeft', 37], ArrowRight: ['ArrowRight', 39],
  };
  function keyTarget() {
    let best = null, area = 0;
    for (const c of document.querySelectorAll('canvas')) { const r = c.getBoundingClientRect(); if (r.width * r.height > area) { area = r.width * r.height; best = c; } }
    return best || document.body || document.documentElement;
  }
  function key(type, code) {
    const [k, keyCode] = KEYS[code] || [code, 0];
    const ev = new KeyboardEvent(type, { code, key: k, bubbles: true, cancelable: true, composed: true });
    Object.defineProperty(ev, 'keyCode', { get: () => keyCode });
    Object.defineProperty(ev, 'which', { get: () => keyCode });
    keyTarget().dispatchEvent(ev);
  }
  const keyDown = (code) => key('keydown', code);
  const keyUp = (code) => key('keyup', code);
  function padConnect(on) {
    pad.connected = on;
    const ev = new Event(on ? 'gamepadconnected' : 'gamepaddisconnected');
    ev.gamepad = pad;
    window.dispatchEvent(ev);
  }
  function padReset() {
    pad.axes.fill(0);
    for (const b of pad.buttons) { b.pressed = false; b.touched = false; b.value = 0; }
  }
  function padButton(i, down) { const b = pad.buttons[i]; b.pressed = down; b.touched = down; b.value = down ? 1 : 0; pad.timestamp = now; }

  /** The largest visible element whose own text is exactly `label` (case-insensitive). */
  function findControl(label) {
    const want = label.trim().toUpperCase();
    let best = null, area = 0;
    for (const el of document.querySelectorAll('body *')) {
      if (el.children.length > 4) continue;
      const text = (el.innerText || '').trim().toUpperCase();
      if (text !== want) continue;
      const r = el.getBoundingClientRect();
      const st = getComputedStyle(el);
      if (r.width < 1 || r.height < 1 || st.visibility === 'hidden' || st.display === 'none' || Number(st.opacity) === 0) continue;
      if (r.width * r.height > area) { area = r.width * r.height; best = { label, x: r.left, y: r.top, w: r.width, h: r.height }; }
    }
    return best;
  }

  /* ------------------------------------------------------------------ helpers */

  const game = () => window.__game;
  const state = () => { const s = game().state; return typeof s === 'function' ? s() : s; };
  const yieldReal = () => new Promise((r) => real.setTimeout(r, 0));
  const round = (v, d = 3) => (Number.isFinite(v) ? Number(v.toFixed(d)) : v);
  const spread = (xs) => { const max = Math.max(...xs), min = Math.min(...xs); return max > 0 ? (max - min) / max : 0; };

  /** Step `n` frames at `hz`, calling `each(i)` after every frame. Yields to the real event loop every 8 frames. */
  async function frames(n, hz = 60, each) {
    const dt = 1000 / hz;
    for (let i = 0; i < n; i++) {
      step(dt);
      if (each) each(i);
      if (i % 8 === 7) await yieldReal();
    }
  }
  const seconds = (s, hz) => Math.round(s * hz);
  function need(...names) {
    const g = game();
    if (!g) throw new Error('window.__game is missing (load the page with ?dev)');
    for (const n of names) if (typeof g[n] !== 'function') throw new Error(`window.__game.${n}() is missing`);
  }
  const call = async (name, ...args) => { await game()[name](...args); };

  // House footprints: { x, z, w, d, rot } with three.js rotation.y. Local x maps to world (cos r, -sin r), local z to (sin r, cos r).
  const axes = (h) => ({ ax: [Math.cos(h.rot || 0), -Math.sin(h.rot || 0)], az: [Math.sin(h.rot || 0), Math.cos(h.rot || 0)] });
  function insideHouse(h, x, z, grow = 0) {
    const r = h.rot || 0, dx = x - h.x, dz = z - h.z;
    const lx = dx * Math.cos(r) - dz * Math.sin(r);
    const lz = dx * Math.sin(r) + dz * Math.cos(r);
    return Math.abs(lx) <= h.w / 2 + grow && Math.abs(lz) <= h.d / 2 + grow;
  }
  const inAnyHouse = (houses, x, z, grow) => houses.some((h) => insideHouse(h, x, z, grow));

  /** World-space bounds of an object's meshes, or bounds in the object's own frame when `local` is set. */
  function bounds(obj, local) {
    let box = null;
    const inv = local ? obj.matrixWorld.clone().invert() : null;
    obj.updateWorldMatrix(true, true);
    obj.traverse((m) => {
      if (!m.isMesh || !m.geometry || !m.visible) return;
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      // Flat meshes (under 2 cm thick) are decals such as blob shadows, not part of the model's size.
      const g = m.geometry.boundingBox;
      if (Math.min(g.max.x - g.min.x, g.max.y - g.min.y, g.max.z - g.min.z) < 0.02) return;
      const b = m.geometry.boundingBox.clone().applyMatrix4(local ? inv.clone().multiply(m.matrixWorld) : m.matrixWorld);
      if (!Number.isFinite(b.min.x) || !Number.isFinite(b.max.x)) return;
      box = box ? box.union(b) : b;
    });
    return box;
  }
  /** The largest object rooted near (x, y, z) whose meshes fit inside `max` metres: the player or the car. */
  function modelNear(x, y, z, radius, max, local) {
    const scene = mainScene();
    if (!scene) return null;
    scene.updateWorldMatrix(true, true);
    let best = null, bestSize = 0;
    scene.traverse((o) => {
      if (o === scene || o.isCamera || o.isLight) return;
      const e = o.matrixWorld.elements;
      if (Math.hypot(e[12] - x, e[14] - z) > radius || Math.abs(e[13] - y) > 2) return;
      const b = bounds(o, local);
      if (!b) return;
      const sx = b.max.x - b.min.x, sy = b.max.y - b.min.y, sz = b.max.z - b.min.z;
      if (Math.max(sx, sy, sz) > max) return;
      const size = sx * sy * sz;
      if (size > bestSize) { bestSize = size; best = { size: [sx, sy, sz] }; }
    });
    return best;
  }

  /* ------------------------------------------------------------------ checks */

  const result = (id, pass, summary, metrics, details) => ({ id, status: pass ? 'pass' : 'fail', summary, metrics, details });
  const RATES = [30, 60, 144];

  const CHECKS = {
    async 'LL-1'(p) {
      need('restart', 'pauseZombie');
      const runs = [];
      for (const [i, hz] of RATES.entries()) {
        await call('restart'); await call('pauseZombie', true);
        await frames(seconds(0.5, hz), hz);
        const y0 = state().y, trace = [];
        let peak = 0;
        keyDown('Space');
        await frames(seconds(1 / 6, hz), hz, () => { peak = Math.max(peak, state().y - y0); trace.push(round(state().y - y0)); });
        keyUp('Space');
        await frames(seconds(1.5 - 1 / 6, hz), hz, () => { peak = Math.max(peak, state().y - y0); trace.push(round(state().y - y0)); });
        await frames(seconds(0.5, hz), hz);
        const a = state();
        keyDown('KeyW');
        await frames(seconds(2, hz), hz);
        keyUp('KeyW');
        const b = state();
        runs.push({ hz, peak, walked: Math.hypot(b.x - a.x, b.z - a.z), trace });
        p((i + 1) / RATES.length, `${hz} Hz done`);
      }
      if (runs.every((r) => r.peak < 0.05)) return { id: 'LL-1', status: 'could-not-run', summary: 'Space did not make the player jump', metrics: {} };
      if (runs.every((r) => r.walked < 0.3)) return { id: 'LL-1', status: 'could-not-run', summary: 'W did not move the player', metrics: {} };
      const sj = spread(runs.map((r) => r.peak)), sw = spread(runs.map((r) => r.walked));
      const metrics = { jumpSpread: round(sj * 100, 1), walkSpread: round(sw * 100, 1) };
      for (const r of runs) { metrics[`jump${r.hz}`] = round(r.peak); metrics[`walk${r.hz}`] = round(r.walked, 2); }
      const fmt = (k) => runs.map((r) => `${r.hz} Hz ${round(r[k], 2)} m`).join(', ');
      return result('LL-1', sj <= 0.02 && sw <= 0.02, `Jump ${fmt('peak')} (${metrics.jumpSpread}% apart). Walk ${fmt('walked')} (${metrics.walkSpread}% apart).`, metrics,
        { runs: runs.map((r) => ({ hz: r.hz, trace: r.trace })) });
    },

    async 'LL-2'(p) {
      need('restart', 'pauseZombie', 'place', 'houses');
      await call('restart');
      const houses = game().houses();
      const trials = [];
      for (const h of houses) {
        if (trials.length >= 3) break;
        const { ax, az } = axes(h);
        for (const [n, half] of [[az, h.d / 2], [[-az[0], -az[1]], h.d / 2], [ax, h.w / 2], [[-ax[0], -ax[1]], h.w / 2]]) {
          const x = h.x + n[0] * (half + 0.6), z = h.z + n[1] * (half + 0.6);
          const cx = h.x + n[0] * (half + 4), cz = h.z + n[1] * (half + 4);
          if (inAnyHouse(houses, x, z, 0.4) || inAnyHouse(houses, cx, cz, 0.2)) continue;
          trials.push({ house: h, x, z, facing: Math.atan2(n[0], n[1]) });
          break;
        }
      }
      if (!trials.length) return { id: 'LL-2', status: 'could-not-run', summary: 'No house wall with open ground in front of it', metrics: {} };
      let blocked = 0, total = 0, throughWall = 0, deepest = 0;
      const depthInside = (c) => {
        let d = 0;
        for (const h of houses) {
          if (!insideHouse(h, c[0], c[2], 0)) continue;
          const r = h.rot || 0, dx = c[0] - h.x, dz = c[2] - h.z;
          const lx = dx * Math.cos(r) - dz * Math.sin(r), lz = dx * Math.sin(r) + dz * Math.cos(r);
          d = Math.max(d, Math.min(h.w / 2 - Math.abs(lx), h.d / 2 - Math.abs(lz)));
        }
        return d;
      };
      const details = [];
      for (const [i, t] of trials.entries()) {
        await call('pauseZombie', true);
        await call('place', t.x, t.z, t.facing);
        const samples = [];
        let bad = 0;
        const sample = () => {
          const c = cameraPosition(), s = state();
          if (!c) return;
          const inside = c[1] < s.y + 4 && inAnyHouse(houses, c[0], c[2], 0.1);
          total++; if (inside) { blocked++; bad++; }
          const depth = c[1] < s.y + 4 ? depthInside(c) : 0;
          if (depth > 0) { throughWall++; deepest = Math.max(deepest, depth); }
          samples.push([round(c[0], 2), round(c[2], 2), inside ? 1 : 0]);
        };
        await frames(90, 60, sample);
        keyDown('KeyS');
        await frames(90, 60, sample);
        keyUp('KeyS');
        details.push({ house: t.house, player: [round(t.x, 2), round(t.z, 2)], facing: round(t.facing), blockedFrames: bad, samples });
        p((i + 1) / trials.length, `wall ${i + 1}`);
      }
      if (!total) return { id: 'LL-2', status: 'could-not-run', summary: 'No camera was rendered', metrics: {} };
      const share = blocked / total;
      const depthNote = throughWall ? ` It went up to ${round(deepest, 2)} m past the wall surface.` : blocked ? ' It never went past the wall surface, but came within 10 cm of it.' : '';
      return result('LL-2', blocked === 0, blocked ? `The camera was inside a wall, or within 10 cm of one, in ${blocked} of ${total} frames (${round(share * 100, 1)}%).${depthNote}` : `The camera stayed out of the walls in all ${total} frames.`,
        { blockedFrames: blocked, frames: total, blockedPercent: round(share * 100, 1), walls: trials.length, framesPastWallSurface: throughWall, deepestPastSurface: round(deepest, 2) }, { trials: details });
    },

    async 'LL-3'(p) {
      need('restart', 'pauseZombie', 'place', 'placeZombie', 'houses');
      await call('restart');
      const houses = game().houses();
      const setups = [];
      for (const h of houses) {
        if (setups.length >= 3) break;
        const { ax, az } = axes(h);
        for (const [n, half] of [[az, h.d / 2], [ax, h.w / 2]]) {
          const zx = h.x + n[0] * (half + 5), zz = h.z + n[1] * (half + 5);
          const px = h.x - n[0] * (half + 5), pz = h.z - n[1] * (half + 5);
          if (inAnyHouse(houses, zx, zz, 0.6) || inAnyHouse(houses, px, pz, 0.6)) continue;
          setups.push({ house: h, zombie: [zx, zz], player: [px, pz], facing: Math.atan2(n[0], n[1]) });
          break;
        }
      }
      if (!setups.length) return { id: 'LL-3', status: 'could-not-run', summary: 'No house with open ground on two opposite sides', metrics: {} };
      const trials = [];
      for (const [i, t] of setups.entries()) {
        await call('restart');
        await call('pauseZombie', true);
        await call('place', t.player[0], t.player[1], t.facing);
        await call('placeZombie', t.zombie[0], t.zombie[1]);
        await frames(2, 60);
        await call('pauseZombie', false);
        let caught = null;
        const path = [];
        const limit = seconds(25, 60);
        for (let f = 0; f < limit && caught === null; f += 6) {
          await frames(6, 60);
          const s = state(), zx = s.zombie[0], zz = s.zombie[1];
          path.push([round(zx, 2), round(zz, 2)]);
          if (s.phase === 'lost' || Math.hypot(zx - s.x, zz - s.z) <= 1.5) caught = (f + 6) / 60;
          if (f % 120 === 0) p((i + f / limit) / setups.length, `house ${i + 1}: ${Math.round(f / 60)} s`);
        }
        const s = state();
        trials.push({ house: t.house, start: t.zombie.map((v) => round(v, 2)), player: t.player.map((v) => round(v, 2)), caught, closest: round(Math.min(...path.map((q) => Math.hypot(q[0] - s.x, q[1] - s.z))), 2), path });
      }
      const ok = trials.filter((t) => t.caught !== null);
      const summary = trials.map((t, i) => (t.caught !== null ? `house ${i + 1}: caught in ${round(t.caught, 1)} s` : `house ${i + 1}: never arrived, closest ${t.closest} m`)).join('; ');
      return result('LL-3', ok.length === trials.length, `${ok.length} of ${trials.length}. ${summary[0].toUpperCase()}${summary.slice(1)}.`,
        { reached: ok.length, trials: trials.length, ...Object.fromEntries(trials.map((t, i) => [`seconds${i + 1}`, t.caught === null ? 'never' : round(t.caught, 1)])) },
        { houses, trials });
    },

    async 'LL-5'(p) {
      need('restart', 'pauseZombie');
      await call('restart'); await call('pauseZombie', true);
      await frames(30, 60);
      const a = state();
      padReset(); padConnect(true); pad.axes[1] = -1; pad.timestamp = now;
      await frames(seconds(1.5, 60), 60);
      padReset(); padConnect(false);
      const b = state();
      const moved = Math.hypot(b.x - a.x, b.z - a.z);
      p(1);
      return result('LL-5', moved >= 1, `The left stick moved the player ${round(moved, 2)} m in 1.5 s.`, { moved: round(moved, 2) });
    },

    async 'LL-6'(p) { return restarts('LL-6', 'restart', p); },
    async 'AS-4'(p) { return restarts('AS-4', 'newTrack', p); },

    async 'LL-7'(p) {
      need('restart', 'pauseZombie');
      await call('restart'); await call('pauseZombie', true);
      await frames(30, 60);
      const s = state();
      const m = modelNear(s.x, s.y, s.z, 0.6, 3.5, false);
      p(1);
      if (!m) return { id: 'LL-7', status: 'could-not-run', summary: 'No model found at the player position', metrics: {} };
      const h = m.size[1];
      return result('LL-7', h >= 1.5 && h <= 2.0, `The player model is ${round(h, 2)} m tall.`, { height: round(h, 2) });
    },

    async 'AS-1'(p) {
      need('restart');
      const runs = [];
      for (const [i, hz] of RATES.entries()) {
        await call('restart');
        const go = await waitRacing(hz);
        if (!go) return { id: 'AS-1', status: 'could-not-run', summary: 'The race never reached the racing phase', metrics: {} };
        const a = state();
        keyDown('ArrowUp');
        await frames(seconds(3, hz), hz);
        const b = state();
        keyUp('ArrowUp');
        runs.push({ hz, distance: Math.hypot(b.car[0] - a.car[0], b.car[1] - a.car[1]), speed: b.speed });
        p((i + 1) / RATES.length, `${hz} Hz done`);
      }
      if (runs.every((r) => r.distance < 1)) return { id: 'AS-1', status: 'could-not-run', summary: 'The up arrow did not move the car', metrics: {} };
      const sd = spread(runs.map((r) => r.distance)), sv = spread(runs.map((r) => r.speed));
      const metrics = { distanceSpread: round(sd * 100, 1), speedSpread: round(sv * 100, 1) };
      for (const r of runs) { metrics[`distance${r.hz}`] = round(r.distance, 2); metrics[`speed${r.hz}`] = round(r.speed, 1); }
      const fmt = runs.map((r) => `${r.hz} Hz ${round(r.distance, 1)} m at ${round(r.speed, 0)} km/h`).join(', ');
      return result('AS-1', sd <= 0.02 && sv <= 0.02, `After 3 s: ${fmt} (${metrics.distanceSpread}% apart).`, metrics);
    },

    async 'AS-3'(p) {
      need('restart');
      await call('restart');
      if (!(await waitRacing(60))) return { id: 'AS-3', status: 'could-not-run', summary: 'The race never reached the racing phase', metrics: {} };
      padReset(); padConnect(true); padButton(7, true);
      await frames(seconds(2, 60), 60);
      const v = state().speed;
      padReset(); padConnect(false);
      p(1);
      return result('AS-3', v > 10, `The right trigger reached ${round(v, 1)} km/h in 2 s.`, { speed: round(v, 1) });
    },

    async 'AS-5'(p) {
      need('restart');
      await call('restart');
      await frames(30, 60);
      const s = state();
      const scene = mainScene();
      let y = 0;
      if (scene) scene.traverse((o) => { const e = o.matrixWorld.elements; if (Math.hypot(e[12] - s.car[0], e[14] - s.car[1]) < 0.5) y = e[13]; });
      const m = modelNear(s.car[0], y, s.car[1], 1.0, 8, true);
      p(1);
      if (!m) return { id: 'AS-5', status: 'could-not-run', summary: 'No model found at the car position', metrics: {} };
      const [sx, sy, sz] = m.size, L = Math.max(sx, sz), W = Math.min(sx, sz), H = sy;
      const ok = L >= 3.6 && L <= 5.2 && W >= 1.6 && W <= 2.1 && H >= 1.0 && H <= 1.8;
      return result('AS-5', ok, `The car is ${round(L, 2)} m long, ${round(W, 2)} m wide and ${round(H, 2)} m tall.`, { length: round(L, 2), width: round(W, 2), height: round(H, 2) });
    },
  };

  async function waitRacing(hz) {
    for (let f = 0; f < seconds(8, hz); f++) {
      await frames(1, hz);
      if (state().phase === 'racing') return true;
    }
    return false;
  }

  async function restarts(id, fn, p) {
    need(fn);
    if (id === 'LL-6' && typeof game().pauseZombie === 'function') await call('pauseZombie', true);
    const series = [];
    for (let i = 0; i < 10; i++) {
      await call(fn);
      if (id === 'LL-6' && typeof game().pauseZombie === 'function') await call('pauseZombie', true);
      await frames(20, 60);
      const m = memory();
      if (!m) return { id, status: 'could-not-run', summary: 'three.js renderer memory was not readable', metrics: {} };
      series.push(m);
      p((i + 1) / 10, `${i + 1} of 10`);
    }
    const first = series[0], last = series[series.length - 1];
    // A leak keeps adding up; a new track of a different size moves the count up or down. So the rule compares
    // the largest count of the last five against the largest of the first five (TESTS.md, "Changes after the first run").
    const peak = (xs, k) => Math.max(...xs.map((m) => m[k]));
    const early = series.slice(0, 5), late = series.slice(5);
    const ok = ['geometries', 'textures'].every((k) => peak(late, k) <= peak(early, k) * 1.1 + 2);
    const firstVsLast = ['geometries', 'textures'].every((k) => last[k] <= first[k] * 1.1 + 2);
    const verb = fn === 'restart' ? 'restarts' : 'new tracks';
    const range = (k) => { const v = series.map((m) => m[k]); return Math.min(...v) === Math.max(...v) ? `${v[0]}` : `${Math.min(...v)} to ${Math.max(...v)}`; };
    return result(id, ok, `Over 10 ${verb}, GPU geometries stayed at ${range('geometries')} and textures at ${range('textures')}${ok ? ', with no build-up' : ', and kept climbing'}.`,
      { geometriesFirst: first.geometries, geometriesLast: last.geometries, texturesFirst: first.textures, texturesLast: last.textures,
        geometriesPeakFirst5: peak(early, 'geometries'), geometriesPeakLast5: peak(late, 'geometries'), firstVsLastRule: firstVsLast ? 'pass' : 'fail' }, { series });
  }

  const TITLES = {
    'LL-1': 'Same jump and walk on every screen', 'LL-2': 'The camera stays out of walls', 'LL-3': 'The zombie finds its way around a house',
    'LL-5': 'Plays with a controller', 'LL-6': 'Restarting does not pile up memory', 'LL-7': 'The person is human-sized',
    'AS-1': 'Same speed on every screen', 'AS-3': 'Plays with a controller', 'AS-4': 'New tracks do not pile up memory', 'AS-5': 'The car is car-sized',
  };

  let busy = false;
  window.__dnaLab = {
    lab: LAB,
    tests: Object.keys(CHECKS).map((id) => ({ id, title: TITLES[id] })),
    /** Resolves when the game hook exists and a frame has been drawn. */
    ready(timeoutMs = 60000) {
      const t0 = real.perfNow();
      return new Promise((resolve, reject) => {
        const poll = () => {
          if (window.__game && seen.renderer && mainScene()) return resolve(true);
          if (real.perfNow() - t0 > timeoutMs) return reject(new Error(window.__game ? 'No three.js frame was drawn' : 'window.__game never appeared'));
          real.setTimeout(poll, 100);
        };
        poll();
      });
    },
    /** Runs one check. Resolves to { id, status, summary, metrics, details }. */
    async run(id, { onProgress, fast = false } = {}) {
      if (!LAB) throw new Error('Load the page with ?lab to run checks');
      if (!CHECKS[id]) return { id, status: 'could-not-run', summary: `This page has no check ${id}`, metrics: {} };
      if (busy) throw new Error('A check is already running');
      busy = true; idle = false;
      skipDraw = !!fast && !['LL-6', 'AS-4'].includes(id);
      const p = (fraction, note) => { try { onProgress && onProgress({ fraction, note }); } catch { /* ignore */ } };
      try {
        return await CHECKS[id](p);
      } catch (err) {
        return { id, status: 'could-not-run', summary: String(err && err.message || err), metrics: {} };
      } finally {
        for (const code of ['KeyW', 'KeyS', 'Space', 'ArrowUp']) keyUp(code);
        padReset(); if (pad.connected) padConnect(false);
        skipDraw = false;
        busy = false; idle = true; lastReal = real.perfNow();
      }
    },
    // Low-level access for the headless runner (phone checks, footage).
    idle(on) { idle = !!on; lastReal = real.perfNow(); },
    skipDraw(on) { skipDraw = !!on; },
    drawStats: () => ({ ...lastFrameStats }),
    frames, step, keyDown, keyUp, findControl, cameraPosition, memory, state, pad, padConnect, padButton, padReset, mainScene,
    now: () => now,
  };
})();
