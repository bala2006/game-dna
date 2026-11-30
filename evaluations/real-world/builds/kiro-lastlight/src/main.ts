// Last Light — entry point. Wires the pure simulation to the three.js
// renderer, the input layer, the audio engine and the HUD, runs the frame
// loop and (with `?dev`) exposes the `window.__game` test hooks.

import * as THREE from 'three';
import { createGame, Game, CONFIG } from './game';
import { generateLayout } from './layout';
import { World } from './scene';
import { Input } from './input';
import { Hud } from './hud';
import { AudioEngine } from './audio';
import type { Layout, Phase } from './types';

const params = new URLSearchParams(location.search);
const seedParam = params.get('seed');
const devMode = params.has('dev');

// ---- renderer ----------------------------------------------------------
const canvas = document.createElement('canvas');
canvas.id = 'game-canvas';
document.body.appendChild(canvas);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const input = new Input(canvas, () => {
  audio.resume();
  audio.startWind();
});
const audio = new AudioEngine();

// Quality: desktops get shadows and a crisper buffer; phones stay light so
// they keep a steady frame rate.
const shadows = !input.isTouch;
const pixelCap = input.isTouch ? 1.5 : 2;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelCap));
renderer.shadowMap.enabled = shadows;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

// ---- world + game ------------------------------------------------------
let layout: Layout = generateLayout(seedParam);
let game: Game = new Game(layout);
let world: World = new World(layout, { shadows });

const hud = new Hud(input.isTouch);

// Third-person orbit camera. Yaw follows the player; pitch is camera-only.
let camPitch = 0.12;
const CAM_DIST = 5.2;

function resize(): void {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  world.camera.aspect = w / h;
  world.camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

function restart(): void {
  game.reset();
  world.resetLanterns();
  camPitch = 0.12;
  hud.setPhase('playing');
  hud.setLanterns(0, CONFIG.lanternCount);
}

// ---- dev / test hooks --------------------------------------------------
if (devMode) {
  (window as unknown as { __game: unknown }).__game = {
    get state() {
      return game.state;
    },
    place(x: number, z: number, facing: number) {
      game.place(x, z, facing);
      camPitch = 0.12;
      updateCamera();
    },
    placeZombie(x: number, z: number) {
      game.placeZombie(x, z);
    },
    pauseZombie(paused: boolean) {
      game.pauseZombie(paused);
    },
    houses() {
      return game.houses();
    },
    restart() {
      restart();
    },
  };
}

// ---- camera ------------------------------------------------------------
function updateCamera(): void {
  const yaw = game.player.yaw;
  const px = game.player.x;
  const py = game.player.y + 1.5;
  const pz = game.player.z;
  const cp = Math.cos(camPitch);
  const camX = px - Math.sin(yaw) * CAM_DIST * cp;
  const camZ = pz - Math.cos(yaw) * CAM_DIST * cp;
  const camY = py + Math.sin(camPitch) * CAM_DIST + 0.6;
  world.camera.position.set(camX, camY, camZ);
  world.camera.lookAt(px, py, pz);
}

// ---- frame loop --------------------------------------------------------
let prevPhase: Phase = 'playing';
let footTimer = 0;
let growlTimer = 0;
const clock = new THREE.Clock();

function frame(): void {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.05);
  const fi = input.sample();

  if (fi.restart) restart();

  // Apply camera pitch from look input (clamped so we never flip).
  camPitch = Math.max(-0.25, Math.min(1.1, camPitch + fi.pitchDelta));

  if (fi.jump && game.player.grounded && game.phase === 'playing') audio.jump();

  game.step(dt, {
    forward: fi.forward,
    right: fi.right,
    yawDelta: fi.yawDelta,
    jump: fi.jump,
    use: fi.use,
  });

  // Audio reactions.
  if (game.justLit) audio.light();
  if (game.phase !== prevPhase) {
    if (game.phase === 'won') audio.win();
    if (game.phase === 'lost') audio.lose();
    prevPhase = game.phase;
  }

  const moving = game.lastMoveDist > 1e-4 && game.player.grounded;
  if (moving) {
    footTimer -= dt;
    if (footTimer <= 0) {
      audio.footstep();
      footTimer = 0.33;
    }
  }

  // Zombie growl scales with closeness.
  growlTimer -= dt;
  if (growlTimer <= 0 && game.phase === 'playing' && !game.isZombiePaused()) {
    const dx = game.player.x - game.zombie.x;
    const dz = game.player.z - game.zombie.z;
    const d = Math.hypot(dx, dz);
    if (d < 18) {
      audio.growl(1 - d / 18);
      growlTimer = 1.1 + Math.random() * 0.8;
    } else {
      growlTimer = 1.5;
    }
  }

  // Visual sync.
  const zyaw = Math.atan2(
    game.player.x - game.zombie.x,
    game.player.z - game.zombie.z,
  );
  world.updatePlayer(game.player.x, game.player.y, game.player.z, game.player.yaw, moving, dt);
  world.updateZombie(game.zombie.x, game.zombie.z, zyaw, dt);
  world.updateLanterns(game.lanternsLit);
  updateCamera();

  // HUD.
  hud.setLanterns(game.lanternCountLit, CONFIG.lanternCount);
  hud.setPrompt(game.phase === 'playing' && game.nearestLightableLantern() >= 0);
  hud.setPhase(game.phase);

  renderer.render(world.scene, world.camera);
}

frame();
