import './style.css';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Track } from './core/track';
import { Terrain } from './core/terrain';
import { Race, type RaceEvent } from './core/race';
import { autopilot } from './core/autopilot';
import { forwardSpeed, lateralSpeed, speedOf } from './core/car';
import { randomSeed } from './core/rng';
import { SIM_STEP } from './core/constants';
import { VIEWS, nextViewIndex, type ViewName } from './core/views';
import { buildWorld, type World } from './render/world';
import { createCarModel, type CarModel } from './render/carModel';
import { CameraRig } from './render/cameraRig';
import { InputManager, type Action } from './input';
import { Sfx } from './audio';
import { Hud, formatTime } from './hud';

declare global {
  interface Window {
    __game?: unknown;
  }
}

const params = new URLSearchParams(location.search);
const auto = params.get('auto') === '1';
const dev = params.has('dev');
const forceTouch = params.get('touch') === '1';

function setSeedInUrl(seed: string): void {
  params.set('seed', seed);
  history.replaceState(null, '', `${location.pathname}?${params.toString()}${location.hash}`);
}

let seed = (params.get('seed') ?? '').trim().slice(0, 64) || randomSeed();
setSeedInUrl(seed);

// ---------- renderer & scene ----------
const app = document.getElementById('app') as HTMLElement;
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
app.appendChild(renderer.domElement);
const ui = document.createElement('div');
ui.className = 'ui';
ui.style.cssText = 'position:absolute;inset:0;pointer-events:none;';
app.appendChild(ui);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;
const hemi = new THREE.HemisphereLight(0xcfe6ff, 0x4a5a3a, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -70;
sun.shadow.camera.right = 70;
sun.shadow.camera.top = 70;
sun.shadow.camera.bottom = -70;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 450;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);

const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
const rig = new CameraRig(window.innerWidth / window.innerHeight);
const showTouch = forceTouch || 'ontouchstart' in window || window.matchMedia('(pointer: coarse)').matches;
const input = new InputManager(renderer.domElement, ui, showTouch);
const hud = new Hud(ui, (a) => input.push(a));
const sfx = new Sfx();
input.onFirstGesture(() => sfx.unlock());

// ---------- session (one track) ----------
interface Session {
  seed: string;
  track: Track;
  terrain: Terrain;
  race: Race;
  world: World;
  car: CarModel;
}

let session: Session | null = null;
let viewIndex = 0;
let lastFrame = performance.now();
let acc = 0;

function load(newSeed: string): Session {
  if (session) {
    scene.remove(session.world.group, session.car.root);
    session.world.dispose();
    session.car.dispose();
  }
  seed = newSeed;
  setSeedInUrl(seed);
  const track = Track.generate(seed);
  const terrain = new Terrain(track);
  const world = buildWorld(track, terrain, seed, anisotropy);
  const car = createCarModel(seed);
  scene.add(world.group, car.root);
  scene.fog = new THREE.Fog(world.palette.fog, 140, 900);
  sun.color.copy(world.palette.sunColor);
  hemi.color.copy(world.palette.skyHorizon);
  const race = new Race(track);
  session = { seed, track, terrain, race, world, car };
  rig.snap();
  acc = 0;
  lastFrame = performance.now();
  return session;
}

function current(): Session {
  return session as Session;
}

function handleAction(a: Action): void {
  const s = current();
  switch (a) {
    case 'reset':
      s.race.reset();
      sfx.setPaused(false);
      rig.snap();
      hud.flash('Back to the grid');
      break;
    case 'pause':
      s.race.togglePause();
      sfx.setPaused(s.race.paused);
      break;
    case 'newTrack':
      load(randomSeed());
      sfx.setPaused(false);
      hud.flash(`New track: ${seed}`);
      break;
    case 'camera':
      viewIndex = nextViewIndex(viewIndex);
      rig.snap();
      hud.flash(VIEWS[viewIndex], 900);
      break;
  }
}

function onEvent(ev: RaceEvent): void {
  switch (ev.type) {
    case 'beep':
      sfx.beep(false);
      break;
    case 'go':
      sfx.beep(true);
      break;
    case 'checkpoint':
      sfx.checkpoint();
      hud.flash(`Checkpoint ${ev.index + 1}`, 900);
      break;
    case 'lap':
      sfx.lap(ev.best);
      hud.flash(`Lap ${ev.lap}  ${formatTime(ev.time)}${ev.best ? '  BEST' : ''}`);
      break;
    case 'finish':
      sfx.finish();
      input.releaseMouse();
      break;
    case 'hit':
      sfx.hit(ev.impact);
      break;
  }
}

function syncCar(dt: number): void {
  const { race, track, car } = current();
  const c = race.car;
  const y = track.elevationAt(c.s);
  const p = track.pointAt(c.s);
  const slope = (track.elevationAt(c.s + 2) - track.elevationAt(c.s - 2)) / 4;
  const along = Math.cos(c.heading - p.heading);
  car.root.position.set(c.x, y, c.z);
  car.root.rotation.set(-Math.atan(slope * along), c.heading, 0, 'YXZ');
  car.update(dt, c.steer, forwardSpeed(c), c.brake > 0.1 && forwardSpeed(c) > 0.5);
}

const view = (): ViewName => VIEWS[viewIndex];

function frame(now: number): void {
  requestAnimationFrame(frame);
  const s = current();
  const dt = Math.min(0.1, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  const inp = input.poll(dt);
  for (const a of inp.actions) handleAction(a);
  const { race } = current();
  if (!race.paused) {
    acc += dt;
    let steps = 0;
    while (acc >= SIM_STEP && steps < 15) {
      const drive = auto ? autopilot(race.track, race.car) : inp.drive;
      for (const ev of race.step(SIM_STEP, drive)) onEvent(ev);
      acc -= SIM_STEP;
      steps++;
    }
    if (steps === 15) acc = 0;
  } else {
    acc = 0;
  }
  syncCar(dt);
  const sess = current();
  sess.car.interior.visible = view() === 'Cockpit';
  const v = speedOf(race.car);
  rig.update(dt, view(), sess.car.root, race.car.heading, v, inp.look, (x, z) => sess.terrain.height(x, z));
  const sky = sess.world.group.getObjectByName('sky');
  if (sky) sky.position.copy(rig.camera.position);
  const cp = sess.car.root.position;
  sun.target.position.copy(cp);
  sun.position.copy(cp).addScaledVector(sess.world.palette.sunDir, 200);
  sfx.update(v, race.phase === 'racing' ? race.car.throttle : 0, Math.abs(lateralSpeed(race.car)), !race.paused);
  hud.update({ race, speedKmh: v * 3.6, view: view(), seed: s.seed, auto, mouseLocked: input.mouseLocked });
  renderer.render(scene, rig.camera);
}

window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  rig.camera.aspect = window.innerWidth / window.innerHeight;
  rig.camera.updateProjectionMatrix();
});

load(seed);
requestAnimationFrame(frame);

if (dev) {
  window.__game = {
    get state() {
      const { race } = current();
      const c = race.car;
      return {
        phase: race.phase,
        lap: race.lap,
        totalLaps: race.totalLaps,
        speed: Math.round(speedOf(c) * 3.6 * 10) / 10,
        car: [c.x, c.z] as [number, number],
        heading: c.heading,
        steer: c.steer,
        throttle: c.throttle,
        brake: c.brake,
        view: view(),
        countdown: race.countdown,
        lapTime: race.lapTime,
        bestLap: race.bestLap,
        lapTimes: [...race.lapTimes],
        raceTime: race.raceTime,
        nextCheckpoint: race.nextCheckpoint,
        paused: race.paused,
        s: c.s,
        lateral: c.lateral,
        trackLength: race.track.length,
        seed,
        auto,
      };
    },
    get race() {
      return current().race;
    },
    get track() {
      return current().track;
    },
    views: VIEWS,
    action: (a: Action) => input.push(a),
    reset: () => handleAction('reset'),
    pause: () => handleAction('pause'),
    cycleView: () => handleAction('camera'),
    newTrack: (s?: string) => load(s ?? randomSeed()),
    renderer,
    scene,
  };
}
