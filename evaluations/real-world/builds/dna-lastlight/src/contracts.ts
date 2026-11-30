import { defineContracts, stepSeconds } from './kit/contracts.js';

/** Facts shared across Last Light's systems. Validated and frozen at import. */
export const CONTRACTS = defineContracts({
  name: 'last-light',
  spatial: {
    unit: 'meter',
    up: '+y',
    forward: '+z',
    ground: 'xz',
    bounds: { min: [-42, -42], max: [42, 42] },
    scales: {
      playerHeight: 1.75,
      playerRadius: 0.3,
      zombieHeight: 1.75,
      zombieRadius: 0.3,
      doorHeight: 2.1,
      storeyHeight: 3,
      navCell: 0.5,
    },
    transformOwners: { player: 'movement', zombie: 'ai', camera: 'presentation' },
  },
  simulation: {
    hz: 60,
    maxStepsPerFrame: 5,
    deterministic: true,
    order: ['input', 'movement', 'interaction', 'ai', 'rules'],
    owners: {
      'player.position': 'movement',
      'lanterns.lit': 'interaction',
      'zombie.position': 'ai',
      phase: 'rules',
    },
  },
  interaction: {
    actions: {
      moveX: { kind: 'axis', devices: ['keyboard', 'gamepad', 'touch'] },
      moveY: { kind: 'axis', devices: ['keyboard', 'gamepad', 'touch'] },
      look: { kind: 'look', devices: ['mouse', 'gamepad', 'touch'] },
      jump: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      interact: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      restart: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      pause: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
    },
    minTouchTargetPx: 48,
    reducedMotion: true,
  },
  performance: {
    targetFps: 60,
    targetHardware: 'mid-range phone, 2022',
    simulationBudgetMs: 2,
    maxDrawCalls: 150,
    maxTriangles: 500_000,
    textureMemoryMB: 128,
    quality: ['high', 'low'],
  },
  events: ['jump', 'land', 'lanternLit', 'zombieAlert', 'zombieLost', 'caught', 'won', 'restart'],
});

/** Fixed simulation step in seconds. */
export const DT = stepSeconds(CONTRACTS);

export type GameEventName = (typeof CONTRACTS.events)[number];
