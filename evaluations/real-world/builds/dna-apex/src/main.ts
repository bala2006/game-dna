/**
 * Apex Sprint: wiring. Stage, input, camera rig, fixed-step loop, HUD, audio, URL seed and the
 * `?dev` hook. Rules live in sim.ts; this file reads simulation state and writes only
 * presentation (meshes, camera, DOM, sound).
 */
import * as THREE from 'three';
import { autopilot } from './autopilot.js';
import { createPlayerCar } from './carview.js';
import { CONTRACTS, ticksToMs } from './contracts.js';
import { DRIVE_BINDINGS, TOUCH_LAYOUT, driveInput } from './controls.js';
import { createSkidMarks } from './effects.js';
import { formatTime } from './format.js';
import { Hud } from './hud.js';
import { createFrameSampler, createQualityGovernor, frameBudgetMs } from './kit/budget.js';
import { VIEW_PRESETS, createCameraRig, type ViewPreset } from './kit/camera.js';
import { checkBudget } from './kit/contracts.js';
import { createShake } from './kit/feedback.js';
import { auditTouchLayout, createInput, measureTouchLayout } from './kit/input.js';
import { exposeDevHook, runFixedStep } from './kit/loop.js';
import { wrapAngle } from './kit/random.js';
import { createStage } from './kit/stage.js';
import { measureCar } from './kit/vehicle.js';
import { createLook } from './look.js';
import { createRecords, safeStorage } from './records.js';
import { buildScenery } from './scenery.js';
import { NO_INPUT, RaceSim, type DriveInput } from './sim.js';
import { buildTrack, parseSeed } from './track.js';
import { CAR } from './tuning.js';
import { createGameAudio } from './audio.js';

const params = new URLSearchParams(location.search);
const autoDrive = params.has('auto');
const coarse = matchMedia('(pointer: coarse)').matches;

/** True on CPU rasterizers (SwiftShader, llvmpipe), which headless browsers and some GPU-less machines use. */
function softwareRenderer(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
}
const software = softwareRenderer();
const quality: 'high' | 'low' = params.get('quality') === 'low' ? 'low' : params.get('quality') === 'high' ? 'high' : coarse || software ? 'low' : 'high';
/** Scenery density for this device: software rasterizers get the lightest set. */
const sceneryOptions = { quality, ...(software ? { trees: 900, treeRange: 360 } : {}) };
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const storage = safeStorage();

const randomSeed = (): number => 1 + Math.floor(Math.random() * 999_999);
function writeSeed(seed: number): void {
  const url = new URL(location.href);
  url.searchParams.set('seed', String(seed));
  history.replaceState(history.state, '', url);
}

// Stage: late-afternoon sun at about 25 degrees so the hills show their shape.
const sunDirection = new THREE.Vector3(-0.55, 0.43, -0.72).normalize();
const stage = createStage({
  sunDirection, quality, fog: 0.00085, cloudCover: 0.55, shadowExtent: 60,
  sunColor: new THREE.Color(1.0, 0.83, 0.6), horizon: new THREE.Color(0.64, 0.7, 0.78),
});
// Dynamic resolution, only without post-processing (the stage's composer keeps its own size).
let renderScale = software ? 0.5 : 1;
const baseRatio = stage.renderer.getPixelRatio();
const applyScale = () => { stage.renderer.setPixelRatio(baseRatio * renderScale); stage.renderer.setSize(innerWidth, innerHeight); };
if (quality === 'low') applyScale();
if (software) stage.sun.castShadow = false;
stage.canvas.setAttribute('aria-label', 'Apex Sprint race view. The controls are listed in the hint line and the pause menu.');
const look = createLook({ anisotropy: stage.anisotropy, quality });
const hud = new Hud();
const records = createRecords(storage);
const audio = createGameAudio({ muted: storage.getItem('apex-sprint:muted') === '1' });
hud.setMuted(audio.muted);

// World: track data, rules and scenery from one seed.
let seed = parseSeed(params.get('seed')) ?? randomSeed();
writeSeed(seed);
let track = buildTrack(seed);
let sim = new RaceSim(track);
let scenery = buildScenery(track, look, sceneryOptions);
stage.scene.add(scenery.group);
const ground = (x: number, z: number) => track.height(x, z);
const car = createPlayerCar(() => track.height);
car.setPaint(seed);
stage.scene.add(car.view.root);
const skids = createSkidMarks({ rearAxle: car.view.layout.rearAxle, halfTrack: car.view.layout.track / 2 });
stage.scene.add(skids.mesh);

// Input: keyboard, gamepad and touch onto the same actions.
const input = createInput({
  element: stage.canvas, bindings: DRIVE_BINDINGS, touchLayout: TOUCH_LAYOUT, mouseLook: 'drag',
  onDevice: (d) => { hud.setDevice(d); },
});
hud.setDevice(input.device);
const touchRoot = () => document.querySelector<HTMLElement>('.gdi-root');
// Touch laptops report a fine pointer: show the overlay on the first touch so the next one lands on it.
addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && input.device !== 'touch') touchRoot()?.classList.add('on'); }, { capture: true });
if (params.has('touch')) { touchRoot()?.classList.add('on'); hud.setDevice('touch'); }

// Camera: chase and driver's-seat views first, so C toggles between them; hood and far chase follow.
const views: ViewPreset[] = [{ ...VIEW_PRESETS.chase }, { ...VIEW_PRESETS.cockpit, name: 'Driver' }, { ...VIEW_PRESETS.hood }, { ...VIEW_PRESETS.chaseFar }];
const baseFov = views.map((v) => v.fov);
const rig = createCameraRig(stage.camera, {
  views,
  ground,
  onChange: (v) => {
    car.setInside(v.kind === 'mount' && v.mount === 'eye');
    hud.showView(`${v.name} view`);
  },
});
function fitViews(): void {
  // Portrait phones: widen the vertical FOV until the horizontal view stays usable.
  const aspect = innerWidth / innerHeight;
  views.forEach((v, i) => {
    const [a, b] = baseFov[i] ?? v.fov;
    const widen = (deg: number) => {
      if (aspect >= 1.2) return deg;
      const h = 2 * Math.atan(Math.tan((deg * Math.PI) / 360) * 1.2);
      return Math.min(100, (2 * Math.atan(Math.tan(h / 2) / aspect) * 180) / Math.PI);
    };
    (v as { fov: readonly [number, number] }).fov = [widen(a), widen(b)];
  });
}
fitViews();
addEventListener('resize', fitViews);
const shake = createShake({ seed: 7, maxOffset: 0.16, maxAngle: 0.03, decay: 1.6, reducedMotion });

// Flow state that belongs to presentation: pause, splits, banners.
let paused = false;
let lastInput: DriveInput = { ...NO_INPUT };
let splits: number[] = [], bestSplits: number[] = [];
let gantryOffIn = 0;

function wireEvents(s: RaceSim): void {
  s.events.on('countdown', ({ n }) => {
    hud.banner(String(n), n === 3 ? 'Get ready' : '', 0.95);
    scenery.setGantry(n === 3 ? 3 : n === 2 ? 2 : 1);
    audio.beep('count');
  });
  s.events.on('go', () => {
    hud.banner('GO!', '', 1);
    scenery.setGantry('go');
    gantryOffIn = 2.5;
    audio.beep('go');
    if (!autoDrive) hud.showHint(7);
  });
  s.events.on('checkpoint', ({ index, splitTicks }) => {
    splits[index] = splitTicks;
    const best = bestSplits[index];
    if (best !== undefined) hud.split(ticksToMs(splitTicks - best));
  });
  s.events.on('lap', ({ lap, lapTicks, best }) => {
    if (best) bestSplits = splits.slice();
    splits = [];
    const time = formatTime(ticksToMs(lapTicks));
    if (lap < s.track.laps) {
      const next = lap + 1 === s.track.laps ? 'FINAL LAP' : `LAP ${lap + 1}`;
      hud.banner(next, best && lap > 1 ? `${time} · BEST LAP` : time, 1.8, best && lap > 1 ? 'best' : '');
      audio.beep(best && lap > 1 ? 'best' : 'lap');
    }
  });
  s.events.on('finish', ({ raceTicks, bestLapTicks }) => {
    const raceMs = ticksToMs(raceTicks), lapMs = ticksToMs(bestLapTicks);
    const result = records.submit(seed, lapMs, raceMs);
    hud.clearBanner();
    hud.showFinish({
      totalMs: raceMs, lapsMs: s.lapTimes.map(ticksToMs), bestMs: lapMs, record: result.previous ? { lapMs: result.current.lapMs, raceMs: result.current.raceMs } : null,
      newLapRecord: result.newLap && result.previous !== null, newRaceRecord: result.newRace && result.previous !== null, seed,
    });
    audio.beep('finish');
    document.getElementById('btn-again')?.focus({ preventScroll: true });
  });
  s.events.on('hit', ({ power }) => {
    shake.add(0.22 + 0.5 * power);
    audio.hit(power);
    if (input.device === 'touch') navigator.vibrate?.(Math.round(20 + 40 * power));
  });
}
wireEvents(sim);

function resetPresentation(): void {
  setPaused(false);
  hud.hideFinish();
  hud.clearBanner();
  hud.setTrack(seed);
  if (!autoDrive) hud.showHint(Infinity);
  skids.clear();
  shake.reset();
  splits = [];
  bestSplits = [];
  lastInput = { ...NO_INPUT };
  scenery.setGantry('off');
}

function restart(): void {
  sim.reset();
  resetPresentation();
}

function newTrack(next: number = randomSeed()): void {
  scenery.dispose();
  seed = next >>> 0;
  writeSeed(seed);
  track = buildTrack(seed);
  sim = new RaceSim(track);
  wireEvents(sim);
  scenery = buildScenery(track, look, sceneryOptions);
  scenery.setDetail(governor.level === 'low' ? 'low' : 'high', sim.car);
  stage.scene.add(scenery.group);
  car.setPaint(seed);
  resetPresentation();
}

function setPaused(on: boolean): void {
  paused = on && sim.phase !== 'finished';
  hud.showPause(paused);
  audio.setPaused(paused);
  if (paused) document.getElementById('btn-resume')?.focus({ preventScroll: true });
}

function toggleMute(): void {
  audio.setMuted(!audio.muted);
  hud.setMuted(audio.muted);
  try { storage.setItem('apex-sprint:muted', audio.muted ? '1' : '0'); } catch { /* storage unavailable */ }
}

const click = (id: string, fn: () => void) => document.getElementById(id)?.addEventListener('click', () => { audio.beep('ui'); fn(); });
click('btn-again', restart);
click('btn-new', () => newTrack());
click('btn-resume', () => setPaused(false));
click('btn-restart', restart);
click('btn-pause-new', () => newTrack());
click('btn-mute', toggleMute);
document.addEventListener('visibilitychange', () => { if (document.hidden && !autoDrive) setPaused(true); });

// Performance: frame-time sampling and a governor that sheds tree shadows and far trees.
const info = stage.renderer.info;
info.autoReset = false;
const frames = createFrameSampler(240), resFrames = createFrameSampler(45);
const governor = createQualityGovernor({
  performance: CONTRACTS.performance,
  targetMs: frameBudgetMs(CONTRACTS.performance) * 1.15,
  hysteresis: 0.1,
  start: quality === 'low' ? 1 : 0,
  onChange: (level) => scenery.setDetail(level === 'low' ? 'low' : 'high', sim.car),
});
if (quality === 'low') scenery.setDetail('low', sim.car);

function tick(): void {
  const f = input.sample();
  if (f.pressed.has('mute')) toggleMute();
  if (f.pressed.has('restart')) { restart(); return; }
  // On a pad, X starts a new track only from the pause or finish card, so a stray press mid-race is safe.
  if (f.pressed.has('newTrack') && (f.device !== 'gamepad' || paused || sim.phase === 'finished')) { newTrack(); return; }
  if (f.pressed.has('pause')) setPaused(!paused);
  if (paused) {
    if (f.pressed.has('confirm')) setPaused(false);
    return;
  }
  if (sim.phase === 'finished' && f.pressed.has('confirm') && hud.finishVisible) { restart(); return; }
  if (f.pressed.has('camera')) rig.next();
  lastInput = autoDrive ? autopilot(sim) : driveInput(f);
  sim.step(lastInput);
}

const focus = new THREE.Vector3(), ahead = new THREE.Vector3();
let time = 0, lastFrame = performance.now(), frameCount = 0, firstFrame = true, lastWrongWay = false;

function render(alpha: number, dt: number): void {
  const now = performance.now();
  if (!firstFrame) { frames.push(now - lastFrame); resFrames.push(now - lastFrame); governor.frame(now - lastFrame); }
  lastFrame = now;
  const pdt = paused ? 0 : dt;
  time += pdt;
  sim.events.flush();
  hud.tick(pdt);
  if (gantryOffIn > 0 && (gantryOffIn -= pdt) <= 0) scenery.setGantry('off');

  const c = sim.car, p = sim.prev, a = paused ? 1 : alpha;
  const x = p.x + (c.x - p.x) * a, z = p.z + (c.z - p.z) * a, heading = p.heading + wrapAngle(c.heading - p.heading) * a;
  car.update({ x, z, heading, speed: c.speed, steer: c.steer, latAccel: sim.out.latAccel, accel: sim.out.accel, braking: sim.applied.brake > 0.2 && c.speed > 0.5 }, pdt);
  const view = rig.update(dt, {
    object: car.view.root, mountObject: car.view.shell, mounts: car.view.mounts,
    velocity: { x: c.vx, z: c.vz }, speed: Math.abs(c.speed), topSpeed: CAR.top,
  }, input.takeLook(dt)).view;
  const o = shake.update(pdt), inside = view.kind === 'mount' ? 0.25 : 1;
  stage.camera.translateX(o.x * inside);
  stage.camera.translateY(o.y * inside);
  stage.camera.rotateZ(o.angle * inside);

  scenery.update(time, pdt);
  if (!paused) skids.update({ x, z, heading }, sim.out.slip, sim.distance < track.roadHalf + track.curb + 0.4, ground);
  frameCount++;
  if (governor.level === 'low' && frameCount % 90 === 0) scenery.setDetail('low', c);
  if (quality === 'low' && resFrames.count >= 45) {
    // Sustained long frames lower the render resolution step by step; short ones raise it back.
    const p95 = resFrames.quantile(0.95), next = p95 > 34 ? Math.max(0.5, renderScale * 0.85) : p95 < 18 ? Math.min(1, renderScale * 1.1) : renderScale;
    if (Math.abs(next - renderScale) > 0.01) { renderScale = next; applyScale(); }
    resFrames.reset();
  }

  hud.update({
    lap: sim.lap, laps: track.laps, lapMs: ticksToMs(sim.lapTicks),
    bestMs: sim.bestLapTicks === null ? null : ticksToMs(sim.bestLapTicks),
    lastMs: sim.lapTimes.length ? ticksToMs(sim.lapTimes.at(-1) ?? 0) : null,
    kmh: sim.speedKmh,
  });
  if (sim.wrongWay && !lastWrongWay) hud.hold('WRONG WAY', 'Turn around', 'warn');
  if (!sim.wrongWay && lastWrongWay && hud.bannerText === 'WRONG WAY') hud.clearBanner();
  lastWrongWay = sim.wrongWay;
  audio.update({ speed: c.speed, throttle: sim.applied.throttle, slip: sim.out.slip, offroad: sim.offroad, live: sim.phase !== 'countdown' });

  focus.set(x, car.view.root.position.y, z);
  ahead.set(x + Math.sin(heading) * 22, focus.y, z + Math.cos(heading) * 22);
  info.reset();
  stage.render(dt, focus, ahead);
  if (firstFrame) { firstFrame = false; hud.hideLoading(); }
}

hud.setTrack(seed);
if (autoDrive) document.getElementById('hint')?.classList.add('hidden');
else hud.showHint(Infinity);
// Compile every shader before the first frame; in parallel where the browser supports it.
try {
  if (stage.renderer.extensions.has('KHR_parallel_shader_compile')) await stage.renderer.compileAsync(stage.scene, stage.camera);
  else stage.renderer.compile(stage.scene, stage.camera);
} catch { /* shaders compile on first draw instead */ }
const loop = runFixedStep({ hz: CONTRACTS.simulation.hz, maxStepsPerFrame: CONTRACTS.simulation.maxStepsPerFrame, tick, render });

exposeDevHook({
  /** The automated-test contract: phase, current lap, km/h, car [x, z] in meters, heading in radians. */
  get state() {
    return { phase: sim.phase, lap: sim.lap, speed: sim.speedKmh, car: [sim.car.x, sim.car.z] as [number, number], heading: wrapAngle(sim.car.heading) };
  },
  restart,
  newTrack: () => newTrack(),
  get race() {
    return {
      seed, laps: track.laps, tick: sim.tick, paused, lapMs: ticksToMs(sim.lapTicks), raceMs: ticksToMs(sim.raceTicks),
      lapTimesMs: sim.lapTimes.map(ticksToMs), bestLapMs: sim.bestLapTicks === null ? null : ticksToMs(sim.bestLapTicks),
      nextCheckpoint: sim.nextCheckpoint, progress: sim.progress, trackLength: track.length, offroad: sim.offroad, wrongWay: sim.wrongWay,
      countdownMs: ticksToMs(sim.countdownTicks), input: { ...lastInput }, banner: hud.bannerText,
    };
  },
  get view() {
    const cam = stage.camera;
    return { name: rig.view.name, index: rig.index, fov: cam.fov, near: cam.near, position: [cam.position.x, cam.position.y, cam.position.z] };
  },
  setView: (v: number | string) => rig.setView(v),
  input,
  get device() { return input.device; },
  touchLayout: () => measureTouchLayout('.hud'),
  touchAudit: () => auditTouchLayout(measureTouchLayout('.hud')),
  carSize: () => measureCar(car.view),
  audio: () => ({ state: audio.state, muted: audio.muted }),
  scenery: () => ({ ...scenery.counts, quality, software, renderScale, detail: governor.level }),
  /** Renderer access for browser tests and profiling (dev only). */
  stage,
  get sceneryGroup() { return scenery.group; },
  perf: () => ({
    ...frames.stats(), drawCalls: info.render.calls, triangles: info.render.triangles,
    geometries: info.memory.geometries, textures: info.memory.textures, programs: info.programs?.length ?? 0,
    budget: checkBudget(CONTRACTS.performance, { frameMs: frames.quantile(0.95), drawCalls: info.render.calls, triangles: info.render.triangles }),
  }),
});

import.meta.hot?.dispose(() => {
  loop.stop();
  input.dispose();
  audio.dispose();
  scenery.dispose();
  skids.dispose();
  car.dispose();
  look.dispose();
  stage.dispose();
});
