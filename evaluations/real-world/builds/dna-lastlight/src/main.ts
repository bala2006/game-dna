/**
 * Wiring: stage, input, camera, loop, presentation and the dev hook. The simulation steps in `tick` at the
 * contract rate; `render` reads it, interpolates by `alpha` and writes only meshes, camera, DOM and sound.
 */
import * as THREE from 'three';
import { createFrameSampler, createQualityGovernor, frameBudgetMs } from './kit/budget.js';
import { createCameraRig, VIEW_PRESETS, type CameraRig } from './kit/camera.js';
import { checkBudget } from './kit/contracts.js';
import { createShake } from './kit/feedback.js';
import { createInput, type Device } from './kit/input.js';
import { exposeDevHook, onPageHidden, runFixedStep } from './kit/loop.js';
import { clamp, wrapAngle } from './kit/random.js';
import { createStage } from './kit/stage.js';
import { animatePlayer, animateZombie, buildPlayer, buildZombie } from './actors.js';
import { createAudio } from './audio.js';
import { CONTRACTS } from './contracts.js';
import { CONTROLS, TOUCH } from './controls.js';
import { createEffects } from './effects.js';
import { createHud } from './hud.js';
import { generateLayout, parseSeed } from './layout.js';
import { buildScenery } from './scenery.js';
import { Sim, type GameState } from './sim.js';
import { createSurfaces } from './textures.js';
import { TUNING } from './tuning.js';

const params = new URLSearchParams(location.search);
const dev = params.has('dev');
const seed = parseSeed(params.get('seed'));
const coarse = matchMedia('(pointer: coarse)').matches;
const quality: 'high' | 'low' = params.get('quality') === 'low' ? 'low' : params.get('quality') === 'high' ? 'high' : coarse ? 'low' : 'high';
const low = quality === 'low';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
// A refused pointer lock (headless browsers, iframes, a second request within a second of Esc) is not an error:
// the game keeps working with drag-free look disabled until the next click.
addEventListener('unhandledrejection', (e) => { if (/pointer ?lock/i.test(String((e.reason as Error | undefined)?.message ?? e.reason))) e.preventDefault(); });

// ------------------------------------------------------------------ world and rules
const layout = generateLayout(seed);
const sim = new Sim(layout);
const LANTERNS = layout.lanterns.length;

// ------------------------------------------------------------------ stage: dusk, low orange sun, mauve haze
const sunElevation = (9 * Math.PI) / 180;
const sunDirection = new THREE.Vector3(-0.8 * Math.cos(sunElevation), Math.sin(sunElevation), -0.6 * Math.cos(sunElevation)).normalize();
const stage = createStage({
  sunDirection, zenith: '#151f3b', horizon: '#9a6a5e', sunColor: '#ff8a40', cloudCover: 0.75, fog: 0.012,
  sunIntensity: 1.7, environmentIntensity: 0.55, exposure: 1.2, shadowExtent: 32, far: 520, fov: 62,
  bloom: { strength: 0.5, radius: 0.55, threshold: 1.3 }, vignette: 0.38, quality,
});
stage.renderer.info.autoReset = false;

const surfaces = createSurfaces(seed, low);
const scenery = buildScenery(layout, surfaces, { low });
stage.scene.add(scenery.root);
const player = buildPlayer();
const zombie = buildZombie();
stage.scene.add(player.root, zombie.root);
const effects = createEffects(surfaces.glow, seed, layout.half);
stage.scene.add(...effects.points);
if (low) effects.setFireflies(30);

// ------------------------------------------------------------------ HUD, input, audio
const hud = createHud(LANTERNS);
hud.setLanterns(0, LANTERNS);
const audio = createAudio(seed);
const shake = createShake({ seed, maxOffset: 0.16, maxAngle: 0.03, decay: 1.6, reducedMotion });

const controlsText = (d: Device) =>
  d === 'touch' ? 'Left thumb: move stick · Drag the right side to look · JUMP · USE lights a lantern'
    : d === 'gamepad' ? 'Left stick move · Right stick look · A jump · X light · View restart · Menu pause'
      : 'WASD move · Mouse look · Space jump · E light · R restart · P pause · M mute';

let device: Device = 'keyboard';
const input = createInput({
  element: stage.canvas, bindings: CONTROLS, touchLayout: TOUCH, mouseLook: 'lock',
  onDevice: (d) => { device = d; hud.setDevice(d); refreshHint(); },
});
device = input.device;
hud.setDevice(device);

// ------------------------------------------------------------------ camera
const ray = new THREE.Raycaster();
const occlude = (from: THREE.Vector3, dir: THREE.Vector3, far: number): number | null => {
  ray.set(from, dir);
  ray.far = far;
  return ray.intersectObjects(scenery.occluders, false)[0]?.distance ?? null;
};
const makeRig = (): CameraRig => createCameraRig(stage.camera, { views: [VIEW_PRESETS.shoulder], ground: () => 0, occlude });
let rig = makeRig();
let heading = layout.playerSpawn.facing;
const NO_LOOK = { x: 0, y: 0 };
const playerTarget = { object: player.root, speed: 0, topSpeed: TUNING.player.ground.jog };

// ------------------------------------------------------------------ flow
let started = dev, paused = false, time = 0, lastProgress = 0, endAt = -1, endShown = false, startPos = { x: layout.playerSpawn.x, z: layout.playerSpawn.z }, movedAway = false;
let wasLocked = false;

function refreshHint(): void {
  if (!started || paused || sim.phase !== 'playing') { hud.hint(null); return; }
  const locked = document.pointerLockElement === stage.canvas;
  if (device === 'keyboard' && !locked && !dev) { hud.hint('Click to look around · ' + controlsText(device)); return; }
  hud.hint(movedAway ? null : controlsText(device));
}

function setPaused(on: boolean): void {
  if (paused === on) return;
  paused = on;
  audio.setPaused(on);
  hud.pause(on, !audio.muted);
  if (on && document.pointerLockElement) document.exitPointerLock();
  refreshHint();
}

function lockPointer(): void {
  if (device === 'keyboard' && !coarse && document.pointerLockElement !== stage.canvas) {
    try { stage.canvas.requestPointerLock?.()?.catch(() => { /* refused: no gesture, or not supported here */ }); } catch { /* older browsers throw */ }
  }
}

function start(): void {
  if (started) return;
  started = true;
  hud.title(false, '');
  lockPointer();
  hud.banner('Light the six lanterns', 3.5);
  lastProgress = time;
  refreshHint();
}

function snapPlayerView(): void {
  const p = sim.player;
  player.root.position.set(p.x, p.y, p.z);
  player.root.rotation.y = p.facing;
  rig = makeRig();
  const r = rig.update(1 / 60, playerTarget, NO_LOOK);
  heading = r.heading;
}

function restart(): void {
  sim.reset();
  sim.events.drain();
  for (let i = 0; i < LANTERNS; i++) scenery.setLit(i, false, time);
  effects.clear();
  shake.reset();
  player.fall = zombie.fall = player.strike = zombie.reach = 0;
  hud.end(null, '', '');
  hud.setLanterns(0, LANTERNS);
  hud.setThreat(null);
  hud.banner('Light the six lanterns', 3);
  audio.restart();
  endAt = -1;
  endShown = false;
  lastProgress = time;
  movedAway = false;
  setPaused(false);
  snapPlayerView();
  refreshHint();
}

const clockText = (ticks: number) => { const s = Math.floor(ticks / CONTRACTS.simulation.hz); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const againText = () => (device === 'touch' ? 'Tap Play again' : device === 'gamepad' ? 'Press A or View to play again' : 'Press R or Space to play again');

hud.onButton('start', () => { audio.click(); start(); });
hud.onButton('resume', () => { audio.click(); setPaused(false); lockPointer(); });
hud.onButton('restart', () => { audio.click(); restart(); lockPointer(); });
hud.onButton('again', () => { audio.click(); restart(); lockPointer(); });
hud.onButton('newVillage', () => {
  const next = new URLSearchParams(location.search);
  next.set('seed', String(Math.floor(Math.random() * 100000)));
  location.search = next.toString();
});
hud.onButton('sound', () => { audio.toggleMute(); hud.pause(true, !audio.muted); });
if (!started) {
  hud.title(true, controlsText(device));
  addEventListener('keydown', (e) => { if (!started && e.code !== 'Escape' && e.code !== 'KeyM') start(); });
}

document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === stage.canvas;
  if (wasLocked && !locked && started && sim.phase === 'playing' && !dev) setPaused(true);
  wasLocked = locked;
  refreshHint();
});
if (!dev) onPageHidden(() => { if (started && sim.phase === 'playing') setPaused(true); });

// ------------------------------------------------------------------ simulation tick
function tick(): void {
  const f = input.sample();
  if (f.pressed.has('mute')) audio.toggleMute();
  if (!started) {
    if (f.device === 'gamepad' && f.pressed.size > 0) start();
    return;
  }
  if (f.pressed.has('restart')) { restart(); return; }
  if (sim.phase !== 'playing') {
    if (endShown && (f.pressed.has('jump') || f.pressed.has('interact'))) { restart(); return; }
    sim.step({ moveX: 0, moveY: 0, jump: false, use: false, cameraYaw: heading });
    return;
  }
  if (f.pressed.has('pause')) setPaused(!paused);
  if (paused) return;
  sim.step({ moveX: f.axes.moveX ?? 0, moveY: f.axes.moveY ?? 0, jump: f.pressed.has('jump'), use: f.pressed.has('interact'), cameraYaw: heading });
}

// ------------------------------------------------------------------ presentation events
function onEvents(): void {
  for (const e of sim.events.drain()) {
    switch (e.type) {
      case 'jump': audio.jump(); break;
      case 'land': {
        const fall = (e.payload as { fall: number }).fall;
        audio.land(clamp(fall / 0.6, 0, 1));
        shake.add(0.08 * fall);
        break;
      }
      case 'lanternLit': {
        const { index, lit } = e.payload as { index: number; lit: number };
        scenery.setLit(index, true, time);
        const head = scenery.lanterns[index]?.head;
        if (head) effects.burst(head, low ? 24 : 48);
        audio.light();
        hud.setLanterns(lit, LANTERNS);
        hud.flash('rgba(255,170,80,1)', reducedMotion ? 0 : 0.22);
        hud.banner(lit < LANTERNS ? `Lantern lit · ${LANTERNS - lit} to go` : 'The last lantern burns!', 2.2);
        lastProgress = time;
        break;
      }
      case 'zombieAlert': {
        const { x, z } = e.payload as { x: number; z: number };
        audio.screech(x, z);
        shake.add(0.22);
        break;
      }
      case 'zombieLost': hud.banner('You lost it… for now', 1.8); break;
      case 'caught':
        audio.lost();
        shake.add(0.9);
        hud.flash('rgba(150,0,0,1)', reducedMotion ? 0.15 : 0.4);
        endAt = time;
        break;
      case 'won':
        audio.won();
        endAt = time;
        break;
      default: break;
    }
  }
}

// ------------------------------------------------------------------ performance
const frames = createFrameSampler(120);
const governor = createQualityGovernor({
  performance: CONTRACTS.performance,
  targetMs: frameBudgetMs(CONTRACTS.performance) * 1.15,
  hysteresis: 0.1,
  start: low ? 1 : 0,
  onChange: (level) => {
    const keep = level === 'high';
    for (const m of scenery.treeMeshes) m.castShadow = keep;
    effects.setFireflies(keep ? 70 : 30);
  },
});
let lastFrame = performance.now();

// ------------------------------------------------------------------ render
const v = new THREE.Vector3(), focus = new THREE.Vector3();
let prevPhase = 0;
function render(alpha: number, dt: number): void {
  const now = performance.now();
  frames.push(now - lastFrame);
  governor.frame(now - lastFrame);
  lastFrame = now;
  time += dt;
  onEvents();

  // Interpolated transforms: one tick of latency for smooth motion at 60, 120 or 144 Hz.
  const p = sim.player, zb = sim.zombie, za = zb.agent;
  player.root.position.set(p.prevX + (p.x - p.prevX) * alpha, p.prevY + (p.y - p.prevY) * alpha, p.prevZ + (p.z - p.prevZ) * alpha);
  let yaw = p.prevFacing + wrapAngle(p.facing - p.prevFacing) * alpha;
  const striking = sim.strikeIndex >= 0 ? layout.lanterns[sim.strikeIndex] : undefined;
  if (striking) yaw = Math.atan2(striking.x - p.x, striking.z - p.z);
  player.root.rotation.y = yaw;
  const speed = Math.hypot(p.vx, p.vz);
  animatePlayer(player, { speed, grounded: p.grounded, vy: p.vy, striking: !!striking, lost: sim.phase === 'lost', time }, dt);
  // Footsteps on each heel strike.
  const ph = player.phase;
  if (p.grounded && speed > 0.6 && ((prevPhase < 0.5 && ph >= 0.5) || ph < prevPhase)) audio.footstep(clamp(speed / 3.6, 0.4, 1));
  prevPhase = ph;
  zombie.root.position.set(zb.prevX + (za.x - zb.prevX) * alpha, 0, zb.prevZ + (za.y - zb.prevZ) * alpha);
  zombie.root.rotation.y = zb.prevFacing + wrapAngle(zb.facing - zb.prevFacing) * alpha;
  animateZombie(zombie, { speed: zb.speed, mode: zb.fsm.state, destroyed: sim.phase === 'won', time }, dt);

  // Camera: look input per frame, never smoothed; the yaw goes into the next tick.
  const look = input.takeLook(dt);
  playerTarget.speed = speed;
  const r = rig.update(dt, playerTarget, started && !paused ? look : NO_LOOK);
  heading = r.heading;
  if (stage.camera.aspect < 1) {
    // Portrait phones: keep about 62 degrees across.
    const vfov = (2 * Math.atan(Math.tan((62 * Math.PI) / 360) / stage.camera.aspect) * 180) / Math.PI;
    stage.camera.fov = Math.min(100, vfov);
    stage.camera.updateProjectionMatrix();
  }
  const o = shake.update(dt);
  stage.camera.translateX(o.x);
  stage.camera.translateY(o.y);
  stage.camera.rotateZ(o.angle);

  scenery.update(time);
  effects.update(dt, time);

  // HUD
  const playing = sim.phase === 'playing' && started;
  const near = playing && !paused ? sim.nearestUnlit() : -1;
  if (near >= 0 && sim.rootTicks === 0) {
    v.copy(scenery.lanterns[near]!.head).y += 0.35;
    v.project(stage.camera);
    if (v.z < 1) hud.prompt(((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight, input.prompt('interact'), 'Light the lantern');
    else hud.hidePrompt();
  } else hud.hidePrompt();
  const zDist = Math.hypot(za.x - p.x, za.y - p.z), mode = zb.fsm.state;
  hud.setThreat(!playing ? null : mode !== 'hunt' ? 'sees' : zDist < 14 ? 'near' : null);
  if (!movedAway && Math.hypot(p.x - startPos.x, p.z - startPos.z) > 8) { movedAway = true; refreshHint(); }
  // Guidance ladder, last rung: after 25 s without a new light, a chevron points to the nearest unlit lantern.
  if (playing && !paused && time - lastProgress > 25) {
    let best = -1, bestD = Infinity;
    layout.lanterns.forEach((l, i) => { const d = Math.hypot(l.x - p.x, l.z - p.z); if (!sim.lit[i] && d < bestD) { bestD = d; best = i; } });
    const l = layout.lanterns[best];
    if (l) {
      const dx = l.x - p.x, dz = l.z - p.z;
      hud.guide(Math.atan2(dx * -Math.cos(heading) + dz * Math.sin(heading), dx * Math.sin(heading) + dz * Math.cos(heading)));
    } else hud.guide(null);
  } else hud.guide(null);
  if (endAt >= 0 && !endShown && time - endAt > (sim.phase === 'won' ? 1.6 : 1.2)) {
    endShown = true;
    if (document.pointerLockElement) document.exitPointerLock();
    hud.end(sim.phase === 'won' ? 'won' : 'lost',
      sim.phase === 'won' ? `All six lanterns burn. The dead one is ash. Time ${clockText(sim.tick)}.` : `You lit ${sim.litCount} of ${LANTERNS} lanterns in ${clockText(sim.tick)}.`,
      againText());
  }
  hud.update(dt);
  audio.update(dt, { x: p.x, z: p.z, yaw: heading }, { x: za.x, z: za.y, mode, active: playing && !paused && !zb.paused }, sim.litCount);

  // The sun's shadow box sits a few metres ahead of the player, where the camera looks.
  focus.set(player.root.position.x + Math.sin(heading) * 6, 0, player.root.position.z + Math.cos(heading) * 6);
  stage.renderer.info.reset();
  stage.render(dt, focus, focus);
}

// ------------------------------------------------------------------ start
snapPlayerView();
await stage.renderer.compileAsync(stage.scene, stage.camera);
document.getElementById('loading')?.remove();
const loop = runFixedStep({ hz: CONTRACTS.simulation.hz, maxStepsPerFrame: CONTRACTS.simulation.maxStepsPerFrame, tick, render });
refreshHint();

// ------------------------------------------------------------------ dev hook (only with ?dev)
exposeDevHook({
  get state(): GameState { return sim.state(); },
  place(x: number, z: number, facing: number) {
    sim.placePlayer(Number(x), Number(z), Number(facing) || 0);
    snapPlayerView();
  },
  placeZombie(x: number, z: number) { sim.placeZombie(Number(x), Number(z)); },
  pauseZombie(paused: boolean) { sim.setZombiePaused(!!paused); },
  houses() { return layout.houses.map(({ x, z, w, d, rot }) => ({ x, z, w, d, rot })); },
  restart,
  // Extras for tests and debugging.
  seed,
  quality,
  input,
  lanterns() { return layout.lanterns.map((l, i) => ({ x: l.x, z: l.z, lit: sim.lit[i] ?? false })); },
  car() { const c = layout.car; return { x: c.x, z: c.z, rot: c.rot, length: c.length, width: c.width, height: c.height }; },
  trees() { return layout.trees.map((t) => ({ x: t.x, z: t.z, r: t.trunk, height: t.height })); },
  zombieMode() { return sim.zombie.fsm.state; },
  camera() { const c = stage.camera; return { x: c.position.x, y: c.position.y, z: c.position.z, yaw: heading, fov: c.fov, near: c.near }; },
  audioState() { return audio.state; },
  perf() {
    const info = stage.renderer.info, stats = frames.stats();
    return {
      ...stats, level: governor.level, drawCalls: info.render.calls, triangles: info.render.triangles,
      geometries: info.memory.geometries, textures: info.memory.textures, programs: info.programs?.length ?? 0,
      budget: checkBudget(CONTRACTS.performance, { frameMs: frames.quantile(0.95), drawCalls: info.render.calls, triangles: info.render.triangles }),
    };
  },
});

import.meta.hot?.dispose(() => {
  loop.stop();
  input.dispose();
  effects.dispose();
  scenery.tracker.dispose();
  stage.dispose();
});
