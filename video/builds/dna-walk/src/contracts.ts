/** Trail Walk's shared facts: units, scales, timestep, update order, actions, budgets and event names. */
import { defineContracts, stepSeconds } from './kit/contracts.js';

export const CONTRACTS = defineContracts({
  name: 'trail-walk',
  spatial: {
    unit: 'meter',
    up: '+y',
    forward: '+z',
    ground: 'xz',
    bounds: { min: [-155, -155], max: [155, 155] },
    scales: {
      playerHeight: 1.75,
      playerRadius: 0.3,
      /** Horizontal (XZ) distance from the player's center to a marker's center at which E collects it. */
      interactReach: 1.2,
      doorWidth: 0.9,
      doorHeight: 2.1,
      wallThickness: 0.25,
      trailWidth: 2.4,
      markerHeight: 1.0,
    },
    transformOwners: { player: 'movement', camera: 'presentation', markers: 'presentation' },
  },
  simulation: {
    hz: 60,
    maxStepsPerFrame: 5,
    deterministic: true,
    order: ['input', 'flow', 'movement', 'collision', 'rules'],
    owners: {
      'player.position': 'movement',
      'player.view': 'input',
      'flow.phase': 'flow',
      'markers.collected': 'rules',
      'timer.ticks': 'rules',
    },
  },
  interaction: {
    actions: {
      moveX: { kind: 'axis', devices: ['keyboard', 'gamepad', 'touch'] },
      moveY: { kind: 'axis', devices: ['keyboard', 'gamepad', 'touch'] },
      look: { kind: 'look', devices: ['mouse', 'gamepad', 'touch'] },
      jump: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      sprint: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      interact: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      camera: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      pause: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      reset: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
    },
    minTouchTargetPx: 48,
    reducedMotion: true,
  },
  performance: {
    targetFps: 60,
    targetHardware: 'integrated laptop GPU, 2021',
    simulationBudgetMs: 2,
    maxDrawCalls: 300,
    maxTriangles: 2_000_000,
    textureMemoryMB: 256,
    quality: ['high', 'low'],
  },
  events: ['start', 'jump', 'land', 'collect', 'finish', 'pause', 'resume', 'view'],
});

export const DT = stepSeconds(CONTRACTS);
export const SCALES = CONTRACTS.spatial.scales;
export const MARKER_COUNT = 8;
