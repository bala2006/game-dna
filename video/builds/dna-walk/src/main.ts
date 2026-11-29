/** Trail Walk: stage, input, camera rig, fixed-step loop, HUD and the `?dev` hook. */
import * as THREE from 'three';
import { CONTRACTS, MARKER_COUNT, SCALES } from './contracts.js';
import { CONTROLS, TOUCH, toSimInput } from './controls.js';
import { createHud } from './hud.js';
import { VIEW_PRESETS, createCameraRig } from './kit/camera.js';
import { animateHumanoid, setFirstPersonView } from './kit/character.js';
import { auditTouchLayout, createInput, measureTouchLayout } from './kit/input.js';
import { exposeDevHook, onFirstGesture, onPageHidden, runFixedStep } from './kit/loop.js';
import { wrapAngle } from './kit/random.js';
import { createStage } from './kit/stage.js';
import { buildLayout, parseSeed } from './layout.js';
import { buildScenery } from './scenery.js';
import { TrailSim, TUNING, type SimEvent } from './sim.js';

const params = new URLSearchParams(location.search);
const seed = parseSeed(params.get('seed'));
const quality = params.get('quality') === 'low' ? 'low' : 'high';

const layout = buildLayout(seed);
const sim = new TrailSim(layout);

// Afternoon sun about 30 degrees up: long enough shadows to show the land's shape.
const sunDirection = new THREE.Vector3(-0.55, 0.52, -0.65).normalize();
const SHADOW_EXTENT = 40;
const stage = createStage({
  sunDirection, quality, fog: 0.0015, far: 1500, shadowExtent: SHADOW_EXTENT, cloudCover: 0.6,
  sunIntensity: 3.1, environmentIntensity: 0.75, exposure: 0.95,
});
const scenery = buildScenery(layout, stage.anisotropy);
stage.scene.add(scenery.group);
const player = scenery.player;

const pending = { start: false, forcePause: false, resume: false, reset: false };
const nextSeed = new URLSearchParams(location.search);
nextSeed.set('seed', String((seed + 1) >>> 0));
const hud = createHud({
  seed,
  nextSeedHref: `?${nextSeed.toString()}`,
  onResume: () => { pending.resume = true; if (input.device === 'keyboard') void stage.canvas.requestPointerLock?.(); },
  onReset: () => { pending.reset = true; },
});

const input = createInput({
  element: stage.canvas, bindings: CONTROLS, touchLayout: TOUCH,
  onDevice: (d) => hud.setLabels(d, (a) => input.prompt(a)),
});
hud.setLabels(input.device, (a) => input.prompt(a));

// Cameras: over the shoulder and at eye height; V, pad Y or VIEW switches.
const ray = new THREE.Raycaster();
const VIEWS = [VIEW_PRESETS.shoulder, VIEW_PRESETS.firstPerson] as const;
const rig = createCameraRig(stage.camera, {
  views: VIEWS,
  ground: layout.height,
  occlude: (from, dir, far) => {
    ray.set(from, dir);
    ray.far = far;
    return ray.intersectObjects(scenery.occluders, false)[0]?.distance ?? null;
  },
  onChange: (v) => setFirstPersonView(player, v.kind === 'mount'),
});
const viewIndex = () => (sim.view === 'first-person' ? 1 : 0);

let heading = layout.spawn.facing, gait = 0, time = 0, recenter = false, locked = false;
const interp = new THREE.Vector3();

const handle = (e: SimEvent) => {
  switch (e.type) {
    case 'collect':
      scenery.burst(e.payload.index);
      hud.notice(e.payload.count < MARKER_COUNT ? `Marker ${e.payload.count} of ${MARKER_COUNT}` : 'All markers found');
      break;
    case 'finish':
      hud.showFinish(e.payload.seconds);
      if (document.pointerLockElement) document.exitPointerLock();
      break;
    case 'pause':
      if (document.pointerLockElement) document.exitPointerLock();
      break;
    case 'view':
      hud.showView(e.payload.view === 'first-person' ? 'First person' : 'Third person');
      break;
    default:
      break;
  }
};

onFirstGesture(() => { pending.start = true; });
onPageHidden(() => { pending.forcePause = true; });
document.addEventListener('pointerlockchange', () => {
  const now = document.pointerLockElement === stage.canvas;
  if (locked && !now) pending.forcePause = true;
  locked = now;
});

function tick(): void {
  const frame = input.sample();
  const si = toSimInput(frame, heading, { start: pending.start, forcePause: pending.forcePause, resume: pending.resume });
  si.reset ||= pending.reset;
  pending.start = pending.forcePause = pending.resume = pending.reset = false;
  sim.step(si);
  for (const e of sim.drainEvents()) handle(e);
}

/** `p` snapped to whole shadow-map texels across the light, so the following shadow box does not shimmer. */
const sx = new THREE.Vector3(0, 1, 0).cross(sunDirection).normalize(), sy = sunDirection.clone().cross(sx);
const texel = (2 * SHADOW_EXTENT) / (quality === 'low' ? 1024 : 2048), snapped = new THREE.Vector3();
function snapToShadowTexels(p: THREE.Vector3): THREE.Vector3 {
  const u = Math.round(p.dot(sx) / texel) * texel, v = Math.round(p.dot(sy) / texel) * texel;
  return snapped.copy(sx).multiplyScalar(u).addScaledVector(sy, v).addScaledVector(sunDirection, p.dot(sunDirection));
}

function render(alpha: number, dt: number): void {
  time += dt;
  const a = sim.prev, b = sim.body;
  interp.set(a.x + (b.x - a.x) * alpha, a.y + (b.y - a.y) * alpha, a.z + (b.z - a.z) * alpha);
  player.root.position.copy(interp);
  player.root.rotation.y = a.facing + wrapAngle(b.facing - a.facing) * alpha;
  const speed = sim.phase === 'playing' ? sim.speed : 0;
  gait = animateHumanoid(player, gait, b.grounded ? speed : 0, dt, time);

  if (rig.index !== viewIndex()) rig.setView(viewIndex());
  if (recenter) {
    // Re-entering the view makes the rig adopt the player's facing (used after a dev-hook teleport).
    const i = rig.index;
    rig.setView(i + 1);
    rig.setView(i);
    recenter = false;
  }
  const look = input.takeLook(dt);
  const active = sim.phase === 'playing' || sim.phase === 'ready';
  const view = rig.update(dt, { object: player.root, mounts: player.mounts, speed, topSpeed: TUNING.sprint, velocity: { x: b.vx, z: b.vz } }, active ? look : { x: 0, y: 0 });
  heading = view.heading;

  scenery.update(dt, time, sim.collected);
  hud.update({
    phase: sim.phase, count: sim.count, total: sim.collected.length, time: sim.ticks / CONTRACTS.simulation.hz,
    prompt: sim.phase === 'playing' && sim.nearMarker >= 0 ? input.prompt('interact') : null,
    locked,
  }, dt);
  const c = snapToShadowTexels(interp);
  stage.render(dt, c, c);
}

// Place the player and camera once at spawn, then compile every shader before the first frame of play.
player.root.position.set(sim.body.x, sim.body.y, sim.body.z);
player.root.rotation.y = sim.body.facing;
rig.update(0, { object: player.root, mounts: player.mounts }, { x: 0, y: 0 });
scenery.showAllVariants(true);
await stage.renderer.compileAsync(stage.scene, stage.camera);
scenery.showAllVariants(false);

const loop = runFixedStep({ hz: CONTRACTS.simulation.hz, maxStepsPerFrame: CONTRACTS.simulation.maxStepsPerFrame, tick, render });

exposeDevHook({
  get state() {
    const s = sim.state();
    return {
      x: s.x, y: s.y, z: s.z, speed: s.speed, view: s.view, count: s.count, total: s.total,
      phase: s.phase, time: s.time, finished: s.finished, nearMarker: s.nearMarker, prompt: hud.promptVisible,
      facing: s.facing, grounded: s.grounded, collected: s.collected, seed: s.seed, hash: layout.hash,
      device: input.device, cameraView: rig.view.name, cameraHeight: stage.camera.position.y - player.root.position.y,
      cameraNear: stage.camera.near, headVisible: player.joints.head.visible,
    };
  },
  /** Places the player 0.8 m from marker `i`, facing it. A setup step: collecting still needs a press. */
  standAtMarker(i: number): boolean {
    const ok = sim.standAtMarker(i);
    if (ok) { heading = sim.body.facing; recenter = true; }
    return ok;
  },
  markers: layout.markers.map((m) => ({ index: m.index, x: m.x, y: m.groundY + SCALES.markerHeight, z: m.z, inside: m.inside })),
  barnDoor: { ...layout.barn.door },
  sim, input, rig, stage,
  touchAudit: () => auditTouchLayout(measureTouchLayout('.hud')),
  perf: () => ({ drawCalls: stage.renderer.info.render.calls, triangles: stage.renderer.info.render.triangles, geometries: stage.renderer.info.memory.geometries, textures: stage.renderer.info.memory.textures }),
});

import.meta.hot?.dispose(() => {
  loop.stop();
  input.dispose();
  scenery.dispose();
  stage.dispose();
});
