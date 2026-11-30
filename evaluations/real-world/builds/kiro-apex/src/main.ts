import * as THREE from 'three';
import './style.css';
import { forwardSpeed } from './core/car';
import { gearAndRpm } from './core/format';
import { Game, SIM_DT, type DevState } from './core/game';
import { FixedStepper } from './core/loop';
import { lerp, lerpAngle } from './core/math';
import { currentLap, currentLapTime } from './core/race';
import { normalizeSeed, randomSeed } from './core/rng';
import { groundHeight, projectLocal } from './core/track';
import { Sound } from './gfx/audio';
import { CAMERA_LABELS, CAMERA_MODES, CameraRig, type CameraMode } from './gfx/cameraRig';
import { CarModel } from './gfx/carModel';
import { createTextures, type TextureSet } from './gfx/textures';
import { FOG_COLOR, QUALITY, World, createSky, type Quality } from './gfx/world';
import { Controls, TouchControls, isTouchDevice, type Action } from './ui/controls';
import { Hud } from './ui/hud';
import { Minimap } from './ui/minimap';

declare global {
  interface Window {
    __game?: {
      readonly state: DevState;
      readonly seed: string;
      restart(): void;
      newTrack(): void;
    };
  }
}

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

// ---------------------------------------------------------------------------
// URL parameters: ?seed=..., ?dev, ?quality=low|high

const params = new URLSearchParams(location.search);
const devMode = params.has('dev');
let seed = normalizeSeed(params.get('seed')) ?? randomSeed();

function writeSeedToUrl(s: string): void {
  const p = new URLSearchParams(location.search);
  p.set('seed', s);
  const query = p.toString().replace(/(^|&)dev=(&|$)/, '$1dev$2');
  try {
    history.replaceState(null, '', `${location.pathname}?${query}${location.hash}`);
  } catch {
    /* sandboxed iframes can refuse this; the game works regardless */
  }
}
writeSeedToUrl(seed);

const touchDevice = isTouchDevice();
const smallScreen = Math.min(screen.width, screen.height) <= 900;
const qualityParam = params.get('quality');
const quality: Quality =
  qualityParam === 'low' || qualityParam === 'high'
    ? QUALITY[qualityParam]
    : touchDevice && smallScreen
      ? QUALITY.low
      : QUALITY.high;

// ---------------------------------------------------------------------------
// Simulation, input, HUD, sound

const game = new Game(seed);
// Catch up to 1 s per frame: physics is cheap, so even a slow device keeps the race clock real-time.
const stepper = new FixedStepper(SIM_DT, 1);
const sound = new Sound();
const hud = new Hud();
const minimap = new Minimap(byId<HTMLCanvasElement>('minimap'));
const unlockAudio = () => sound.unlock();

const touch = new TouchControls(
  byId('touch'),
  byId('steer-pad'),
  byId('steer-knob'),
  byId('btn-gas'),
  byId('btn-brake'),
  unlockAudio,
);
touch.setVisible(touchDevice);
window.addEventListener(
  'touchstart',
  () => {
    if (!touch.visible) touch.setVisible(true);
    unlockAudio();
  },
  { passive: true },
);
window.addEventListener('pointerdown', unlockAudio);
const controls = new Controls(touch, unlockAudio);

// Stop pinch-zoom, double-tap zoom and scrolling on phones.
document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault());

// ---------------------------------------------------------------------------
// Rendering (optional: the game keeps running without WebGL)

const canvas = byId<HTMLCanvasElement>('game');
let renderer: THREE.WebGLRenderer | null = null;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: quality.antialias,
    powerPreference: 'high-performance',
    stencil: false,
  });
} catch (err) {
  console.warn('WebGL unavailable:', err);
  document.body.classList.add('no-webgl');
}

const scene = new THREE.Scene();
scene.background = FOG_COLOR.clone();
scene.fog = new THREE.Fog(FOG_COLOR.clone(), 160, quality.fogFar);
const rig = new CameraRig();
let textures: TextureSet | null = null;
let world: World | null = null;
let carModel: CarModel | null = null;
let sky: THREE.Mesh | null = null;
const sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
const sunDir = new THREE.Vector3(0.45, 0.8, 0.35).normalize();

if (renderer) {
  renderer.shadowMap.enabled = quality.shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  textures = createTextures(renderer.capabilities.getMaxAnisotropy());
  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x58663f, 1.25));
  sun.castShadow = quality.shadows;
  if (quality.shadows) {
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -45;
    sc.right = 45;
    sc.top = 45;
    sc.bottom = -45;
    sc.near = 10;
    sc.far = 400;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
  }
  scene.add(sun, sun.target);
  sky = createSky(textures);
  scene.add(sky);
  carModel = new CarModel(textures, quality.shadows);
  scene.add(carModel.root);
  // Cheap contact shadow under the car (also on phones without shadow maps).
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 2.6),
    new THREE.MeshBasicMaterial({ map: textures.blob, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }),
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.03;
  carModel.root.add(blob);
}

function buildWorld(): void {
  world?.dispose();
  world = null;
  if (renderer && textures) {
    world = new World(game.track, textures, quality);
    scene.add(world.group);
  }
  minimap.setTrack(game.track);
  hud.setSeed(game.seed);
}
buildWorld();

// Dynamic resolution: drop the pixel ratio if frames are slow (phones), raise it again when fast.
let resolutionScale = 1;
function applySize(): void {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (renderer) {
    const ratio = Math.min(window.devicePixelRatio || 1, quality.pixelRatioCap) * resolutionScale;
    renderer.setPixelRatio(Math.max(0.5, ratio));
    renderer.setSize(w, h, false);
  }
  rig.resize(w, h);
}
applySize();
window.addEventListener('resize', applySize);
window.addEventListener('orientationchange', () => setTimeout(applySize, 200));

let slowTime = 0;
let fastTime = 0;
function adaptResolution(frameSeconds: number): void {
  if (frameSeconds > 1 / 40) {
    slowTime += frameSeconds;
    fastTime = 0;
  } else {
    fastTime += frameSeconds;
    slowTime = Math.max(0, slowTime - frameSeconds * 0.5);
  }
  if (slowTime > 2 && resolutionScale > 0.55) {
    resolutionScale = Math.max(0.55, resolutionScale - 0.15);
    slowTime = 0;
    applySize();
  } else if (fastTime > 6 && resolutionScale < 1 && frameSeconds < 1 / 70) {
    resolutionScale = Math.min(1, resolutionScale + 0.1);
    fastTime = 0;
    applySize();
  }
}

// ---------------------------------------------------------------------------
// Camera mode (remembered between visits)

const CAMERA_KEY = 'apex-sprint.camera';
function loadCamera(): CameraMode {
  try {
    const v = localStorage.getItem(CAMERA_KEY);
    if (v && (CAMERA_MODES as readonly string[]).includes(v)) return v as CameraMode;
  } catch {
    /* storage blocked */
  }
  return 'chase';
}
function setCamera(mode: CameraMode, announce: boolean): void {
  rig.setMode(mode);
  carModel?.setDriverView(mode === 'driver');
  if (announce) hud.toast(CAMERA_LABELS[mode]);
  try {
    localStorage.setItem(CAMERA_KEY, mode);
  } catch {
    /* ignore */
  }
}
setCamera(loadCamera(), false);

// ---------------------------------------------------------------------------
// Records per track (localStorage)

interface TrackRecord {
  total: number | null;
  lap: number | null;
}
const recordKey = (s: string) => `apex-sprint.record.${s}`;
function loadRecord(s: string): TrackRecord {
  try {
    const raw = localStorage.getItem(recordKey(s));
    if (raw) {
      const r = JSON.parse(raw) as Partial<TrackRecord>;
      return {
        total: typeof r.total === 'number' ? r.total : null,
        lap: typeof r.lap === 'number' ? r.lap : null,
      };
    }
  } catch {
    /* ignore */
  }
  return { total: null, lap: null };
}
function saveRecord(s: string, r: TrackRecord): void {
  try {
    localStorage.setItem(recordKey(s), JSON.stringify(r));
  } catch {
    /* ignore */
  }
}

// ---------------------------------------------------------------------------
// Actions

function restart(): void {
  game.restart();
  stepper.reset();
  controls.releaseAll();
  hud.hideFinish();
  rig.snap();
}

function newTrack(): void {
  seed = randomSeed();
  writeSeedToUrl(seed);
  game.setSeed(seed);
  stepper.reset();
  controls.releaseAll();
  hud.hideFinish();
  buildWorld();
  rig.snap();
  hud.toast(`NEW TRACK ${seed}`);
}

function toggleMute(): void {
  sound.setMuted(!sound.muted);
  byId('btn-mute').classList.toggle('off', sound.muted);
  hud.toast(sound.muted ? 'SOUND OFF' : 'SOUND ON', 1);
}

function onAction(a: Action): void {
  if (a === 'camera') setCamera(rig.cycle(), true);
  else if (a === 'restart') restart();
  else if (a === 'newTrack') newTrack();
  else if (a === 'mute') toggleMute();
  else if (a === 'confirm' && game.phase === 'finished') restart();
}
controls.onAction = onAction;
controls.onGamepad = (name, connected) => {
  hud.toast(connected ? 'CONTROLLER CONNECTED' : 'CONTROLLER DISCONNECTED');
  if (connected) console.info('Gamepad:', name);
};

const bindButton = (id: string, fn: () => void) => {
  const el = byId<HTMLButtonElement>(id);
  el.addEventListener('click', (e) => {
    e.preventDefault();
    unlockAudio();
    fn();
    el.blur();
  });
};
bindButton('btn-cam', () => onAction('camera'));
bindButton('btn-restart', () => onAction('restart'));
bindButton('btn-new', () => onAction('newTrack'));
bindButton('btn-mute', () => onAction('mute'));
bindButton('finish-again', () => onAction('restart'));
bindButton('finish-new', () => onAction('newTrack'));

if (devMode) {
  window.__game = {
    get state() {
      return game.devState();
    },
    get seed() {
      return game.seed;
    },
    restart,
    newTrack,
  };
}

// ---------------------------------------------------------------------------
// Events from the simulation

const help = byId('help');

function handleEvents(): void {
  for (const e of game.takeEvents()) {
    switch (e.type) {
      case 'count':
        sound.count();
        break;
      case 'go':
        sound.go();
        hud.go();
        help.classList.add('fade');
        break;
      case 'lap':
        if (game.phase !== 'finished') {
          sound.lap(e.best);
          hud.lapMessage(e.lap, e.time, e.best);
        }
        break;
      case 'finish': {
        sound.finish();
        const old = loadRecord(game.seed);
        const newTotal = old.total === null || e.total < old.total;
        const newLap = old.lap === null || e.bestLap < old.lap;
        saveRecord(game.seed, {
          total: newTotal ? e.total : old.total,
          lap: newLap ? e.bestLap : old.lap,
        });
        hud.showFinish({
          total: e.total,
          laps: [...game.race.lapTimes],
          best: e.bestLap,
          recordTotal: old.total,
          recordLap: old.lap,
          newRecordTotal: newTotal && old.total !== null,
          newRecordLap: newLap && old.lap !== null,
          seed: game.seed,
        });
        break;
      }
      case 'hit':
        sound.hit(e.strength);
        rig.bump(e.strength);
        break;
      case 'reset':
        hud.hideFinish();
        help.classList.remove('fade');
        break;
    }
  }
}
// ---------------------------------------------------------------------------
// Main loop

let last = performance.now();
let revs = 0;
const pose = { x: 0, y: 0, z: 0, heading: 0 };

function frame(now: number): void {
  requestAnimationFrame(frame);
  const dt = Math.min(1, Math.max(0, (now - last) / 1000));
  last = now;

  const input = controls.poll();
  const alpha = stepper.advance(dt, (h) => game.step(input, h));
  handleEvents();

  // Interpolated pose between the last two physics steps (smooth on 144 Hz screens).
  const car = game.car;
  const prev = game.prev;
  pose.x = lerp(prev.x, car.x, alpha);
  pose.y = lerp(prev.y, car.y, alpha);
  pose.z = lerp(prev.z, car.z, alpha);
  pose.heading = lerpAngle(prev.heading, car.heading, alpha);
  const vf = forwardSpeed(car);
  const race = game.race;

  hud.frame(dt, {
    phase: race.phase,
    countdown: race.countdown,
    lap: currentLap(race),
    lapTime: currentLapTime(race),
    best: race.bestLap,
    speedKmh: game.speedKmh,
    gear: gearAndRpm(vf).gear,
    wrongWay: game.wrongWay > 0.8,
  });
  minimap.draw(now, pose.x, pose.z, pose.heading);

  // Engine: free-revving during the countdown, gear-based once moving.
  const geared = gearAndRpm(vf).rpm;
  const targetRpm = race.phase === 'countdown' ? 1000 + input.throttle * 5600 : geared;
  revs += (targetRpm - revs) * (1 - Math.exp(-10 * dt));
  sound.update(revs, race.phase === 'finished' ? 0 : input.throttle, car.slip, !car.onRoad, vf, true);

  if (renderer && carModel) {
    const p = projectLocal(game.track, pose.x, pose.z, car.hint);
    const along = Math.cos(pose.heading) * p.tx + Math.sin(pose.heading) * p.tz;
    const pitch = Math.atan(p.grade * along);
    const braking = input.brake > 0 && vf > 0.5;
    carModel.update(pose.x, pose.y, pose.z, pose.heading, pitch, car.steer, vf, car.yawRate, car.accel, braking || race.phase === 'finished', dt);
    carModel.root.updateMatrixWorld(true);
    rig.update(dt, pose, vf, carModel.seat, (x, z) => groundHeight(game.track, x, z));
    if (sky) sky.position.copy(rig.camera.position);
    sun.position.set(pose.x + sunDir.x * 200, pose.y + sunDir.y * 200, pose.z + sunDir.z * 200);
    sun.target.position.set(pose.x, pose.y, pose.z);
    renderer.render(scene, rig.camera);
    adaptResolution(dt);
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    sound.suspend();
    controls.releaseAll();
  } else {
    sound.resume();
    last = performance.now();
  }
});

requestAnimationFrame((t) => {
  last = t;
  frame(t);
});

/** Exported for local debugging tools only (not part of the ?dev hook contract). */
export { game };
