/**
 * Ridgeline Racer wiring: stage, scenery, car, input, camera rig, HUD, audio and effects around one
 * fixed-step loop. `tick` samples input and steps the simulation; `render` interpolates, updates the
 * camera and draws once. Presentation never writes simulation state.
 */
import * as THREE from 'three';
import { createRaceAudio } from './audio.js';
import { autoDrive } from './autodrive.js';
import { CONTRACTS, DT } from './contracts.js';
import { controlsFromFrame, DRIVING, MOUSE_STEER_PER_PX, paintFor, TOUCH } from './controls.js';
import { createEffects, type Effects } from './effects.js';
import { createHud, formatTicks } from './hud.js';
import { createFrameSampler } from './kit/budget.js';
import { createCameraRig, VIEW_PRESETS } from './kit/camera.js';
import { checkBudget } from './kit/contracts.js';
import { disposeObject3D } from './kit/dispose.js';
import { createShake } from './kit/feedback.js';
import { createInput, measureTouchLayout } from './kit/input.js';
import { exposeDevHook, onPageHidden, runFixedStep } from './kit/loop.js';
import { clamp, createRng, deriveSeed, ease, wrapAngle } from './kit/random.js';
import { createStage, hsv } from './kit/stage.js';
import { animateCar, buildCar, measureCar, setCockpitView, type CarView } from './kit/vehicle.js';
import { buildScenery, type Scenery } from './scenery.js';
import { RaceSim, TUNE, type Controls } from './sim.js';
import { buildTrack, parseSeed } from './track.js';

const params = new URLSearchParams(location.search);
const quality = params.get('quality') === 'low' ? 'low' : 'high';
const auto = params.has('auto') && params.get('auto') !== '0';
let seed = parseSeed(params.get('seed')) ?? ((Math.random() * 1_000_000) >>> 0);
const writeSeedToUrl = () => {
  const p = new URLSearchParams(location.search);
  p.set('seed', String(seed));
  history.replaceState(null, '', `${location.pathname}?${p.toString()}${location.hash}`);
};
writeSeedToUrl();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Let the loading text paint before the synchronous generation work.
await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

const sunFor = (s: number) => {
  const rng = createRng(deriveSeed(s, 'sun')), az = rng.range(0, Math.PI * 2), el = rng.range(0.38, 0.56);
  return new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).normalize();
};
const sunDirection = sunFor(seed);
const stage = createStage({
  sunDirection,
  zenith: new THREE.Color(0.12, 0.25, 0.55),
  horizon: new THREE.Color(0.62, 0.68, 0.74),
  sunColor: new THREE.Color(1.0, 0.84, 0.64),
  cloudCover: 0.8,
  fog: 0.0011,
  far: 2800,
  quality,
});
stage.renderer.info.autoReset = false;
const shadowTexel = (2 * 55) / (quality === 'low' ? 1024 : 2048);

let track = buildTrack(seed);
let sim = new RaceSim(track);
let scenery: Scenery = buildScenery(track, { anisotropy: stage.anisotropy, quality });
stage.scene.add(scenery.group);

const makeCar = (s: number): CarView => {
  const p = paintFor(s);
  const view = buildCar({ preset: 'coupe', paint: hsv(p.h, p.s, p.v), caliper: hsv((p.h + 180) % 360, 0.7, 0.75) });
  view.root.rotation.order = 'YXZ';
  stage.scene.add(view.root);
  return view;
};
let car = makeCar(seed);
let effects: Effects = createEffects(stage.scene, car.layout.rearAxle, car.layout.track);

const input = createInput({ element: stage.canvas, bindings: DRIVING, touchLayout: TOUCH, mouseLook: 'lock' });
const hud = createHud();
const audio = createRaceAudio(seed);
const shake = createShake({ seed, maxOffset: 0.16, maxAngle: 0.02, decay: 1.6, reducedMotion });
const VIEWS = [VIEW_PRESETS.chase, VIEW_PRESETS.chaseFar, VIEW_PRESETS.hood, VIEW_PRESETS.cockpit] as const;
const rig = createCameraRig(stage.camera, {
  views: VIEWS,
  ground: (x, z) => scenery.cameraGround(x, z),
  onChange: (v) => {
    setCockpitView(car, v.kind === 'mount' && v.interior === true);
    hud.showView(v.name);
  },
});

// Flow outside the simulation: pause, view requests and track changes are presentation-level.
let paused = false, viewRequests = 0, newTrackRequest: number | null = null, mouseSteer = 0, finishShown = false;
const controls: Controls = { steer: 0, throttle: 0, brake: 0, drift: false };
const setPaused = (on: boolean) => {
  if (paused === on) return;
  paused = on;
  audio.setPaused(on);
  // Free the cursor so the overlay buttons can be clicked.
  if (on && document.pointerLockElement) document.exitPointerLock();
};
const restart = () => {
  sim.reset();
  effects.clear();
  finishShown = false;
  hud.showFinish(null);
  setPaused(false);
};
const newTrack = (next: number) => {
  seed = next >>> 0;
  writeSeedToUrl();
  scenery.dispose();
  track = buildTrack(seed);
  sim = new RaceSim(track);
  scenery = buildScenery(track, { anisotropy: stage.anisotropy, quality });
  stage.scene.add(scenery.group);
  stage.scene.remove(car.root);
  disposeObject3D(car.root);
  car = makeCar(seed);
  setCockpitView(car, rig.view.kind === 'mount' && rig.view.interior === true);
  effects.clear();
  finishShown = false;
  hud.showFinish(null);
  setPaused(false);
  sunDirection.copy(sunFor(seed));
  hud.notice('NEW TRACK', 1200, 'info');
};
const nextSeed = () => deriveSeed(seed, 'next') % 1_000_000;
hud.onAction((a) => {
  if (a === 'resume') setPaused(false);
  else if (a === 'restart') restart();
  else newTrackRequest = nextSeed();
});
onPageHidden(() => setPaused(true));
let wasLocked = false;
document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === stage.canvas;
  if (wasLocked && !locked && sim.phase === 'racing') setPaused(true);
  wasLocked = locked;
});

function tick(): void {
  const frame = input.sample();
  if (frame.pressed.has('pause')) setPaused(!paused);
  if (frame.pressed.has('camera')) viewRequests++;
  if (frame.pressed.has('reset')) restart();
  if (frame.pressed.has('newTrack')) newTrackRequest = nextSeed();
  if (paused) return;
  if (auto) autoDrive(sim.track, sim.car, {}, controls);
  else controlsFromFrame(frame, mouseSteer, controls);
  sim.step(controls);
}

// Scratch objects for render, made once.
const focus = new THREE.Vector3(), snapped = new THREE.Vector3(), sx = new THREE.Vector3(), sy = new THREE.Vector3(), worldUp = new THREE.Vector3(0, 1, 0);
const frames = createFrameSampler(240);
let pitch = 0, roll = 0, lastFrame = performance.now(), time = 0;

function snapToShadowTexels(p: THREE.Vector3, toSun: THREE.Vector3, texel: number, out: THREE.Vector3): THREE.Vector3 {
  sx.copy(worldUp).cross(toSun).normalize();
  sy.copy(toSun).cross(sx);
  const u = Math.round(p.dot(sx) / texel) * texel, v = Math.round(p.dot(sy) / texel) * texel;
  return out.copy(sx).multiplyScalar(u).addScaledVector(sy, v).addScaledVector(toSun, p.dot(toSun));
}

function handleEvents(): void {
  for (const e of sim.drainEvents()) {
    switch (e.type) {
      case 'countdown': audio.beep(false); break;
      case 'go': audio.beep(true); hud.notice('GO!', 900, 'good'); break;
      case 'checkpoint': audio.chime('checkpoint'); hud.notice(`CHECKPOINT ${e.payload.index + 1}/2`, 1200, 'good'); break;
      case 'lap':
        if (e.payload.lap < sim.laps) {
          audio.chime(e.payload.best && e.payload.lap > 1 ? 'best' : 'lap');
          hud.notice(`LAP ${e.payload.lap + 1}/${sim.laps} · ${formatTicks(e.payload.ticks)}${e.payload.best && e.payload.lap > 1 ? ' · BEST' : ''}`, 2400, 'good');
        }
        break;
      case 'finish':
        audio.chime('finish');
        break;
      case 'hit': {
        const p = e.payload.power;
        audio.hit(p);
        shake.add(0.2 + 0.55 * p);
        const c = sim.car;
        effects.impact(c.x + Math.cos(c.heading) * e.payload.side, c.z - Math.sin(c.heading) * e.payload.side, scenery.terrain.height(c.x, c.z), p, reducedMotion);
        break;
      }
      case 'reset': effects.clear(); break;
      case 'notice': hud.notice(e.payload.text); break;
    }
  }
  if (sim.phase === 'finished' && !finishShown) {
    finishShown = true;
    if (document.pointerLockElement) document.exitPointerLock();
    hud.showFinish({ totalTicks: sim.race.totalTicks, lapTimes: sim.race.lapTimes, bestTicks: sim.race.bestTicks ?? 0, sessionBest: sim.sessionBest });
  }
}

function render(alpha: number, dt: number): void {
  const now = performance.now();
  frames.push(now - lastFrame);
  lastFrame = now;
  if (newTrackRequest !== null) { const s = newTrackRequest; newTrackRequest = null; newTrack(s); }
  handleEvents();
  while (viewRequests > 0) { rig.next(); viewRequests--; }
  const a = paused ? 1 : alpha, fdt = paused ? 0 : dt;
  time += fdt;

  // Car pose: interpolated between ticks, tilted onto the terrain at the wheels.
  const c = sim.car, lay = car.layout;
  const x = c.prevX + (c.x - c.prevX) * a, z = c.prevZ + (c.z - c.prevZ) * a, h = c.prevHeading + wrapAngle(c.heading - c.prevHeading) * a;
  const fx = Math.sin(h), fz = Math.cos(h), lx = Math.cos(h), lz = -Math.sin(h), H = scenery.terrain.height, half = lay.track / 2;
  const at = (side: number, along: number) => H(x + lx * side + fx * along, z + lz * side + fz * along);
  const fl = at(half, lay.frontAxle), fr = at(-half, lay.frontAxle), rl = at(half, lay.rearAxle), rr = at(-half, lay.rearAxle);
  const k = ease(fdt, 0.08);
  pitch += (-Math.atan2((fl + fr) / 2 - (rl + rr) / 2, lay.frontAxle - lay.rearAxle) - pitch) * k;
  roll += (Math.atan2((fl + rl) / 2 - (fr + rr) / 2, lay.track) - roll) * k;
  car.root.position.set(x, (fl + fr + rl + rr) / 4, z);
  car.root.rotation.set(pitch, h, roll);
  const m = sim.motion;
  animateCar(car, { steerAngle: c.steer * 0.42, speed: c.speed, lateralAccel: m.latAccel, longitudinalAccel: m.accel, braking: sim.input.brake > 0.2 && c.speed > 0.5 }, fdt);

  // Mouse driving: while a mouse pedal is held under pointer lock, horizontal movement turns a virtual wheel.
  const locked = document.pointerLockElement === stage.canvas;
  const mouseDriving = locked && (input.raw.mouse.has(0) || input.raw.mouse.has(2));
  if (mouseDriving) {
    mouseSteer = clamp(mouseSteer - input.raw.look.x * MOUSE_STEER_PER_PX, -1, 1);
    input.raw.look.x = 0;
    mouseSteer *= Math.exp(-dt / 1.5);
  } else mouseSteer *= Math.exp(-dt / 0.15);
  const look = input.takeLook(dt);
  rig.update(dt, { object: car.root, mountObject: car.shell, mounts: car.mounts, velocity: { x: c.vx, z: c.vz }, speed: Math.abs(c.speed), topSpeed: TUNE.top }, look);
  const o = shake.update(dt), inside = rig.view.kind === 'mount' ? 0.25 : 1;
  stage.camera.translateX(o.x * inside);
  stage.camera.translateY(o.y * inside);
  stage.camera.rotateZ(o.angle * inside);

  effects.update(fdt, { x, z, heading: h, speed: c.speed, slip: m.slip, braking: sim.input.brake > 0.6 }, H, reducedMotion);
  audio.update({ speed: paused ? 0 : c.speed, throttle: paused ? 0 : sim.input.throttle, slip: paused ? 0 : m.slip, offroad: c.offroad });
  hud.update({
    phase: sim.phase, paused, lap: sim.lap, laps: sim.laps, lapTicks: sim.race.lapTicks, bestTicks: sim.sessionBest,
    lastTicks: sim.race.lapTimes.at(-1) ?? null, nextCheckpoint: sim.race.nextCheckpoint, speedKmh: sim.speedKmh,
    gear: audio.gear, countdownTicks: sim.countdownTicks, wrongWay: sim.wrongWay, seed, device: input.device, auto,
  });
  scenery.update(time);

  focus.set(x + fx * 12, car.root.position.y, z + fz * 12);
  snapToShadowTexels(focus, sunDirection, shadowTexel, snapped);
  stage.renderer.info.reset();
  stage.render(dt, snapped, snapped);
}

// Place the camera once and compile every shader before the first frame of play.
render(0, 1 / 60);
await stage.renderer.compileAsync(stage.scene, stage.camera);
document.getElementById('loading')?.remove();
lastFrame = performance.now();
const loop = runFixedStep({ hz: CONTRACTS.simulation.hz, maxStepsPerFrame: CONTRACTS.simulation.maxStepsPerFrame, tick, render });

exposeDevHook({
  get state() {
    const c = sim.car;
    return {
      phase: sim.phase,
      lap: sim.lap,
      laps: sim.laps,
      lapsCompleted: sim.race.lapsCompleted,
      nextCheckpoint: sim.race.nextCheckpoint,
      speed: Math.round(sim.speedKmh * 10) / 10,
      car: [c.x, c.z] as [number, number],
      heading: c.heading,
      view: rig.view.name,
      paused,
      seed,
      auto,
      countdown: sim.countdownTicks,
      lapTime: sim.race.lapTicks * DT,
      lapTimes: sim.race.lapTimes.map((t) => t * DT),
      bestLap: sim.sessionBest === null ? null : sim.sessionBest * DT,
      offroad: c.offroad,
      wrongWay: sim.wrongWay,
      hits: sim.race.hits,
      device: input.device,
      audio: audio.state,
      trackLength: track.length,
    };
  },
  get sim() { return sim; },
  get track() { return track; },
  input,
  rig,
  stage,
  restart,
  newTrack: (s?: number) => { newTrackRequest = s ?? nextSeed(); },
  nextView: () => { viewRequests++; },
  pause: (on = !paused) => setPaused(on),
  touchLayout: () => measureTouchLayout('.hud'),
  carSize: () => measureCar(car),
  scenery: () => ({ ...scenery.stats, extent: scenery.terrain.extent }),
  perf: () => {
    const info = stage.renderer.info, stats = frames.stats();
    return {
      ...stats, drawCalls: info.render.calls, triangles: info.render.triangles, geometries: info.memory.geometries, textures: info.memory.textures,
      budget: checkBudget(CONTRACTS.performance, { frameMs: frames.quantile(0.95), drawCalls: info.render.calls, triangles: info.render.triangles }),
    };
  },
});

import.meta.hot?.dispose(() => {
  loop.stop();
  input.dispose();
  effects.dispose();
  scenery.dispose();
  disposeObject3D(car.root);
  stage.dispose();
});
