import * as THREE from 'three';
import {
  CAMERA_MODES, DT, LIVERIES, MAX_STEPS_PER_FRAME, NUM_CARS, SIM_HZ, TOTAL_LAPS,
  createCarState, type CameraMode, type CarState, type DriveInput, type RaceEvent, type RaceState,
} from './contracts';
import { createTrack } from './track/track';
import { stepCar, resolveCarContacts, resetCarToTrack } from './sim/physics';
import { createRace, startCountdown, stepRace, raceInputAllowed } from './race/race';
import { createAIDriver, driveAI, type AIDriver } from './race/ai';
import { createRenderer } from './render/renderer';
import { createEffects } from './render/effects';
import { buildWorld } from './world/world';
import { createCarModel, type CarModel } from './car/carModel';
import { createInput } from './input/input';
import { createCameraRig } from './camera/cameraRig';
import { createHud } from './hud/hud';
import { createAudio } from './audio/audio';
import { FixedStepClock } from './kit/core/loop/implementation';

const params = new URLSearchParams(location.search);
const AUTO = params.has('auto');
const qParam = params.get('quality');
const fixedQuality = qParam === 'low' || qParam === 'medium' || qParam === 'high';
const quality = fixedQuality ? qParam : 'medium';
const QUALITY_STEPS = ['low', 'medium', 'high'] as const;
let qualityLevel: number = QUALITY_STEPS.indexOf(quality);
let slowTime = 0;
const PLAYER_GRID_SLOT = 5;
const AI_SKILLS = [0.97, 0.95, 0.94, 0.92, 0.9, 0.88, 0.86];

const app = document.getElementById('app')!;
const hudRoot = document.getElementById('hud')!;

const track = createTrack();
const gfx = createRenderer(app, quality);
const world = buildWorld(track, { anisotropy: Math.min(8, gfx.renderer.capabilities.getMaxAnisotropy()) });
gfx.scene.add(world.group);
const effects = createEffects(gfx.scene);
const input = createInput(hudRoot);
const hud = createHud(hudRoot, track);
const audio = createAudio();
if (matchMedia('(pointer: coarse)').matches) input.setTouchVisible(true);

// Camera occlusion against the barrier line: march along the ray and stop where it leaves the barrier corridor.
const probe = new THREE.Vector3();
let occludeHint = 0;
const rig = createCameraRig(gfx.camera, {
  occlude(from, dir, far) {
    for (let d = 1; d <= far; d += 0.5) {
      probe.copy(from).addScaledVector(dir, d);
      if (probe.y > 1.6) continue;
      const p = track.project(probe.x, probe.z, occludeHint);
      occludeHint = p.index;
      if (p.dist > track.barrierOffset - 0.6) return d;
    }
    return null;
  },
});
if (CAMERA_MODES.includes(params.get('cam') as CameraMode)) rig.setMode(params.get('cam') as CameraMode);

// Cars: player starts mid-grid, AI ordered by skill.
const cars: CarState[] = [];
const models: CarModel[] = [];
const ais: (AIDriver | null)[] = [];
const prev = new Float64Array(NUM_CARS * 3);
let race: RaceState;

function gridSlotFor(id: number): number {
  if (id === 0) return PLAYER_GRID_SLOT;
  const order = id - 1;
  return order < PLAYER_GRID_SLOT ? order : order + 1;
}

for (let i = 0; i < NUM_CARS; i++) {
  const slot = track.grid[gridSlotFor(i)];
  const car = createCarState(i, LIVERIES[i], i === 0, slot.x, slot.z, slot.heading);
  cars.push(car);
  const m = createCarModel(LIVERIES[i]);
  gfx.scene.add(m.group);
  models.push(m);
  ais.push(null);
}

function setupRace(seed: number): void {
  for (const car of cars) {
    const slot = track.grid[gridSlotFor(car.id)];
    Object.assign(car, createCarState(car.id, car.livery, car.isPlayer, slot.x, slot.z, slot.heading));
    const p = track.project(car.x, car.z);
    car.trackIndex = p.index; car.trackS = p.s; car.trackLat = p.lat;
    const skill = car.isPlayer ? 0.96 : AI_SKILLS[car.id - 1];
    ais[car.id] = car.isPlayer && !AUTO ? null : createAIDriver(car, track, skill, seed * 31 + car.id);
  }
  race = createRace(track, cars, TOTAL_LAPS, seed);
  syncPrev();
  rig.snap(cars[0]);
}

function syncPrev(): void {
  for (const c of cars) { prev[c.id * 3] = c.x; prev[c.id * 3 + 1] = c.z; prev[c.id * 3 + 2] = c.heading; }
}

type Screen = 'menu' | 'race' | 'results';
let screen: Screen = 'menu';
let paused = false;
let seed = 1;
let resultsShown = false;
let playerAutoAfterFinish: AIDriver | null = null;
const frameEvents: RaceEvent[] = [];
const IDLE: DriveInput = { steer: 0, throttle: 0, brake: 0 };
let trauma = 0;

function beginRace(): void {
  if (screen === 'race' && race.phase !== 'menu') return;
  audio.unlock();
  hud.hideMenu();
  hud.hideResults();
  setupRace(seed++);
  resultsShown = false;
  playerAutoAfterFinish = null;
  paused = false;
  hud.showPause(false, resume, restart);
  screen = 'race';
  startCountdown(race);
}
function resume(): void { paused = false; hud.showPause(false, resume, restart); }
function restart(): void { screen = 'menu'; beginRace(); }
function togglePause(): void {
  if (screen !== 'race') return;
  paused = !paused;
  hud.showPause(paused, resume, restart);
}

setupRace(seed);
if (AUTO) beginRace(); else hud.showMenu(beginRace);
addEventListener('pointerdown', () => audio.unlock(), { once: true });
addEventListener('keydown', () => audio.unlock(), { once: true });

let ticks = 0;
function tick(): void {
  ticks++;
  if (screen === 'menu' || paused) return;
  syncPrev();
  const allowed = raceInputAllowed(race);
  const player = cars[0];
  for (const car of cars) {
    let inp: DriveInput = IDLE;
    if (allowed) {
      const ai = ais[car.id];
      if (ai) inp = driveAI(ai, car, cars, track, DT);
      else if (car.isPlayer && car.finished) {
        playerAutoAfterFinish ??= createAIDriver(car, track, 0.8, 99);
        inp = driveAI(playerAutoAfterFinish, car, cars, track, DT);
      } else inp = input.sampleDrive(DT);
    } else if (car.isPlayer) {
      input.sampleDrive(DT);
    }
    stepCar(car, inp, DT, track);
  }
  resolveCarContacts(cars);
  stepRace(race, track, DT);
  for (const e of race.events) frameEvents.push(e);
  if (player.impact > 3) trauma = Math.min(1, trauma + player.impact / 40);
}

let fps = 60, fpsAcc = 0, fpsFrames = 0;
const playerView: CarState = { ...cars[0] };

function render(alpha: number, dt: number): void {
  const b = input.sampleButtons();
  if (b.mute) { audio.setMuted(!audio.muted); hud.setMuted(audio.muted); }
  if (screen === 'menu' && b.start) beginRace();
  else if (screen === 'results' && b.start) restart();
  if (b.pause) togglePause();
  if (b.cameraNext) rig.next();
  const player = cars[0];
  if (b.reset && screen === 'race' && !paused && raceInputAllowed(race)) { resetCarToTrack(player, track); rig.snap(player); syncPrev(); }

  const a = screen === 'menu' || paused ? 1 : alpha;
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i], m = models[i];
    m.update(c, paused ? 0 : dt);
    const px = prev[i * 3], pz = prev[i * 3 + 1];
    let dh = c.heading - prev[i * 3 + 2];
    dh = Math.atan2(Math.sin(dh), Math.cos(dh));
    m.group.position.x = px + (c.x - px) * a;
    m.group.position.z = pz + (c.z - pz) * a;
    m.group.rotation.y = c.heading - dh * (1 - a);
  }
  models[0].setCockpitView(rig.mode === 'cockpit');
  if (trauma > 0) { rig.addTrauma(trauma); trauma = 0; }
  // The camera follows the same interpolated pose the model is drawn at, so the car does not jitter fore/aft on screen.
  Object.assign(playerView, player);
  playerView.x = models[0].group.position.x;
  playerView.z = models[0].group.position.z;
  playerView.heading = models[0].group.rotation.y;
  rig.update(playerView, dt, b.lookBack);

  world.setStartLights(race.lights, race.phase === 'racing' || race.phase === 'finished');
  world.update(dt, gfx.camera.position);
  effects.update(cars, paused ? 0 : dt, gfx.camera);
  audio.update(player, cars, dt, paused || screen === 'menu');
  for (const e of frameEvents) audio.event(e, player.id);

  race.events = frameEvents.slice();
  frameEvents.length = 0;
  hud.update(race, player, rig.mode, fps);

  if (screen === 'race' && player.finished && !resultsShown) {
    resultsShown = true;
    setTimeout(() => { screen = 'results'; hud.showResults(race, restart); }, 2500);
  }

  fpsAcc += dt; fpsFrames++;
  if (fpsAcc >= 0.5) {
    fps = fpsFrames / fpsAcc; fpsAcc = 0; fpsFrames = 0;
    // Adaptive quality: step down after 2 s below 50 fps.
    if (!fixedQuality && screen === 'race' && fps < 50 && qualityLevel > 0) {
      slowTime += 0.5;
      if (slowTime >= 2) { qualityLevel--; gfx.setQuality(QUALITY_STEPS[qualityLevel]); slowTime = 0; }
    } else slowTime = 0;
  }
  gfx.render(dt, player);
}

// Own frame driver: reads performance.now() each frame, because rAF timestamps can trail it and go negative.
const clock = new FixedStepClock(SIM_HZ, MAX_STEPS_PER_FRAME);
let last = performance.now(), rafHandle = 0, running = true;
function frame(): void {
  if (!running) return;
  const now = performance.now();
  const ms = Math.max(0, now - last);
  last = now;
  for (let i = clock.advance(ms); i > 0; i--) tick();
  render(clock.alpha, Math.min(0.1, ms / 1000));
  rafHandle = requestAnimationFrame(frame);
}
rafHandle = requestAnimationFrame(frame);
const loop = { stop() { running = false; cancelAnimationFrame(rafHandle); } };

(window as unknown as Record<string, unknown>).__game = {
  get race() { return race; },
  get cars() { return cars; },
  get screen() { return screen; },
  get paused() { return paused; },
  get ticks() { return ticks; },
  get camera() { return rig.mode; },
  get fps() { return fps; },
  get drawCalls() { return gfx.renderer.info.render.calls; },
  start: beginRace,
  setCamera: (m: CameraMode) => rig.setMode(m),
  setQuality: (q: 'low' | 'medium' | 'high') => gfx.setQuality(q),
};

if (import.meta.hot) {
  import.meta.hot.dispose(() => { loop.stop(); input.dispose(); hud.dispose(); audio.dispose(); effects.dispose(); world.dispose(); gfx.dispose(); });
}
