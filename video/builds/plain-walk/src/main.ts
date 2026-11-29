import * as THREE from 'three';
import './style.css';
import { Action, InputManager } from './input/devices';
import { createCharacter } from './render/character';
import { buildWorldView } from './render/scene';
import { clearFraction, toLocal } from './sim/collision';
import { formatTime, Game } from './sim/game';
import { applyLook, createPlayer, forwardOf, PLAYER, placePlayer, stepPlayer, View } from './sim/player';
import { hashSeed, mulberry32 } from './sim/rng';
import { generateWorld, spotNearMarker } from './sim/world';

// ---------------------------------------------------------------------------
// Seed from the URL (?seed=...). Without one, pick a random seed and put it in the URL so it can be shared.
const params = new URLSearchParams(location.search);
let seed = (params.get('seed') ?? '').trim().slice(0, 64);
if (!seed) {
  seed = Math.floor(Math.random() * 36 ** 6)
    .toString(36)
    .padStart(6, '0');
  params.set('seed', seed);
  history.replaceState(null, '', `${location.pathname}?${params.toString()}${location.hash}`);
}
const DEV = params.has('dev');
const seedNum = hashSeed(seed);

const $ = <T extends HTMLElement = HTMLElement>(id: string) => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} missing`);
  return el as T;
};

// ---------------------------------------------------------------------------
// World, rules, player
const world = generateWorld(seed);
const game = new Game(world.markers);
const player = createPlayer(world, world.start.x, world.start.z, world.start.yaw);
let view: View = 'third';

// ---------------------------------------------------------------------------
// Rendering
const canvas = $<HTMLCanvasElement>('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.05, 600);
const worldView = buildWorldView(world, seedNum);
const scene = worldView.scene;
const hero = createCharacter(mulberry32(seedNum ^ 0x51f15e)());
scene.add(hero.group);

window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

// ---------------------------------------------------------------------------
// HUD
const hud = {
  count: $('count'),
  timer: $('timer'),
  prompt: $('prompt'),
  toast: $('toast'),
  hint: $('hint'),
  crosshair: $('crosshair'),
  viewLabel: $('view-label'),
  pauseCard: $('pause-card'),
  finishCard: $('finish-card'),
};
$('pause-seed').textContent = seed;
$('finish-seed').textContent = seed;
let toastTimer = 0;
function toast(msg: string) {
  hud.toast.textContent = msg;
  hud.toast.classList.remove('hidden');
  toastTimer = 1.6;
}
let lastPrompt = '';
function setPrompt(html: string) {
  if (html === lastPrompt) return;
  lastPrompt = html;
  hud.prompt.innerHTML = html;
  hud.prompt.classList.toggle('hidden', html === '');
}

// ---------------------------------------------------------------------------
// Input
const input = new InputManager(canvas, {
  root: $('touch'),
  stickBase: $('stick-base'),
  stickKnob: $('stick-knob'),
  buttons: { jump: $('t-jump'), run: $('t-run'), use: $('t-use'), view: $('t-view') },
});
let hintTimer = -1;
input.onAnyInput = () => {
  if (hintTimer < 0) hintTimer = 5;
};
input.onPointerLockLost = () => {
  if (!game.paused && !game.finished) setPaused(true);
};

function setPaused(p: boolean) {
  if (game.finished) return;
  game.setPaused(p);
  hud.pauseCard.classList.toggle('hidden', !p);
  if (p) {
    if (document.pointerLockElement) document.exitPointerLock();
  }
}

function setView(v: View) {
  view = v;
  hero.head.visible = v === 'third';
  hud.viewLabel.textContent = v === 'third' ? '3rd person' : '1st person';
  hud.crosshair.classList.toggle('hidden', v === 'third');
}

function resetGame() {
  game.reset();
  placePlayer(player, world, world.start.x, world.start.z, world.start.yaw);
  worldView.markers.forEach((m) => (m.group.visible = true));
  hud.pauseCard.classList.add('hidden');
  hud.finishCard.classList.add('hidden');
  setPrompt('');
}

function newSeed() {
  const p = new URLSearchParams(location.search);
  p.set('seed', Math.floor(Math.random() * 36 ** 6).toString(36));
  location.search = p.toString();
}

game.onCollect = (i, n) => {
  worldView.markers[i].group.visible = false;
  toast(n < game.total ? `Marker ${n} / ${game.total}` : 'All markers found!');
};
let finishedAt = 0;
game.onFinish = (t) => {
  finishedAt = performance.now();
  $('finish-time').textContent = formatTime(t);
  $('finish-count').textContent = String(game.total);
  hud.finishCard.classList.remove('hidden');
  if (document.pointerLockElement) document.exitPointerLock();
};

$('btn-pause').addEventListener('click', () => setPaused(!game.paused));
$('btn-resume').addEventListener('click', () => {
  setPaused(false);
  input.requestLock();
});
$('btn-reset').addEventListener('click', resetGame);
$('btn-again').addEventListener('click', resetGame);
$('btn-new-seed').addEventListener('click', newSeed);
$('btn-finish-new').addEventListener('click', newSeed);

if (input.touchActive) hud.hint.textContent = 'Find the 8 glowing markers. Left thumb moves, drag right side to look, USE collects.';
window.addEventListener(
  'touchstart',
  () => (hud.hint.textContent = 'Find the 8 glowing markers. Left thumb moves, drag right side to look, USE collects.'),
  { once: true, passive: true },
);

// ---------------------------------------------------------------------------
// Camera
const eyeTarget = new THREE.Vector3();
const lookDir = new THREE.Vector3();
const home = world.buildings[world.doorway.building];
const homeBase = world.groundHeight(home.x, home.z);

function insideHome(x: number, z: number, margin = 0): boolean {
  const l = toLocal(x - home.x, z - home.z, home.rot);
  return Math.abs(l.x) < home.w / 2 + margin && Math.abs(l.z) < home.d / 2 + margin;
}

function updateCamera() {
  lookDir.set(Math.sin(player.yaw) * Math.cos(player.pitch), -Math.sin(player.pitch), Math.cos(player.yaw) * Math.cos(player.pitch));
  if (view === 'first') {
    const fw = forwardOf(player.yaw);
    camera.position.set(player.x + fw.x * 0.09, player.y + PLAYER.eye, player.z + fw.z * 0.09);
    eyeTarget.copy(camera.position).add(lookDir);
    camera.lookAt(eyeTarget);
    hero.group.visible = true;
    return;
  }
  eyeTarget.set(player.x, player.y + 1.5, player.z);
  let dist = 3.4;
  const bx = eyeTarget.x - lookDir.x * dist;
  const bz = eyeTarget.z - lookDir.z * dist;
  const frac = clearFraction(world.colliders, eyeTarget.x, eyeTarget.z, bx, bz, 0.2);
  dist = Math.max(0.35, dist * frac);
  camera.position.copy(eyeTarget).addScaledVector(lookDir, -dist);
  const g = world.groundHeight(camera.position.x, camera.position.z) + 0.25;
  if (camera.position.y < g) camera.position.y = g;
  if (insideHome(player.x, player.z) || insideHome(camera.position.x, camera.position.z, 0.3)) {
    camera.position.y = Math.min(camera.position.y, homeBase + home.h - 0.25);
  }
  hero.group.visible = dist > 0.7;
  camera.lookAt(eyeTarget);
}

// ---------------------------------------------------------------------------
// Main loop
const clock = new THREE.Clock();
let elapsed = 0;
let nearIndex = -1;

function frame() {
  const dt = Math.min(clock.getDelta(), 0.1);
  elapsed += dt;
  const f = input.poll(dt);

  if (f.reset) resetGame();
  if (f.pause && !game.finished) {
    setPaused(!game.paused);
    if (!game.paused && input.device === 'keyboard') input.requestLock();
  }
  // Gamepad / touch friendly: A or X on the finish card walks again.
  if (game.finished && (f.jump || f.interact) && performance.now() - finishedAt > 1200) resetGame();

  if (!game.paused && !game.finished) {
    if (f.view) setView(view === 'third' ? 'first' : 'third');
    applyLook(player, f, view);
    stepPlayer(player, f, dt, world);
    if (f.moveX !== 0 || f.moveY !== 0 || f.jump || f.interact) game.start();
    if (f.interact) game.interact(player.x, player.y, player.z);
    game.tick(dt);
  }

  nearIndex = game.paused || game.finished ? -1 : game.inReach(player.x, player.y, player.z);
  if (nearIndex >= 0) {
    const key = input.device === 'gamepad' ? 'X' : input.device === 'touch' ? 'USE' : 'E';
    setPrompt(`Press <kbd>${key}</kbd> to collect`);
  } else setPrompt('');

  hud.count.textContent = `${game.count} / ${game.total}`;
  hud.timer.textContent = formatTime(game.time);
  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) hud.toast.classList.add('hidden');
  }
  if (hintTimer > 0) {
    hintTimer -= dt;
    if (hintTimer <= 0) hud.hint.classList.add('fade');
  }

  hero.group.position.set(player.x, player.y, player.z);
  hero.group.rotation.y = player.yaw;
  hero.update(player.speed, player.stride, player.onGround, dt);
  updateCamera();
  worldView.update(elapsed, hero.group.position, nearIndex);
  renderer.render(scene, camera);
}

setView('third');
renderer.setAnimationLoop(frame);

// ---------------------------------------------------------------------------
// ?dev test hook
export interface DevState {
  x: number;
  y: number;
  z: number;
  speed: number;
  view: View;
  count: number;
  total: number;
  time: number;
  yaw: number;
  pitch: number;
  onGround: boolean;
  paused: boolean;
  finished: boolean;
  nearMarker: number;
  seed: string;
}

declare global {
  interface Window {
    __game?: {
      readonly state: DevState;
      standAtMarker(i: number): DevState;
      press(action: Action): void;
      markers(): { x: number; y: number; z: number; collected: boolean; indoor: boolean }[];
      doorway: typeof world.doorway;
    };
  }
}

if (DEV) {
  const snapshot = (): DevState => ({
    x: player.x,
    y: player.y,
    z: player.z,
    speed: player.speed,
    view,
    count: game.count,
    total: game.total,
    time: game.time,
    yaw: player.yaw,
    pitch: player.pitch,
    onGround: player.onGround,
    paused: game.paused,
    finished: game.finished,
    nearMarker: game.inReach(player.x, player.y, player.z),
    seed,
  });
  window.__game = {
    get state() {
      return snapshot();
    },
    standAtMarker(i: number) {
      if (!Number.isInteger(i) || i < 0 || i >= world.markers.length) throw new RangeError(`marker index 0..${world.markers.length - 1}`);
      const s = spotNearMarker(world, i, PLAYER.radius);
      placePlayer(player, world, s.x, s.z, s.yaw);
      // Look down at the marker in first person; keep the third-person camera level.
      player.pitch = view === 'first' ? 0.7 : 0.25;
      return snapshot();
    },
    press(action: Action) {
      input.inject(action);
    },
    markers: () => world.markers.map((m, i) => ({ ...m, collected: game.markers[i].collected })),
    doorway: world.doorway,
  };
}
