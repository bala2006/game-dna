/**
 * Ridgeline Racer's Game Contracts: the facts that cross module boundaries (units, axes, timestep,
 * update order, owners, actions, budgets, event names). Only this file declares them; tests check the
 * code against it. Prose rules live in `.gamedna/contract.md`.
 */
import { defineContracts, stepSeconds, ticksFor } from './kit/contracts.js';

export const CONTRACTS = defineContracts({
  name: 'ridgeline-racer',
  spatial: {
    unit: 'meter',
    up: '+y',
    forward: '+z',
    ground: 'xz',
    scales: {
      // The Kit's coupe preset (tests check these against CAR_PRESETS.coupe).
      carLength: 4.5,
      carWidth: 1.9,
      roadWidth: 13,
      runOff: 6,
      driverHeight: 1.75,
    },
    transformOwners: { car: 'vehicle', camera: 'presentation', scenery: 'presentation' },
  },
  simulation: {
    hz: 60,
    maxStepsPerFrame: 5,
    deterministic: true,
    order: ['input', 'vehicle', 'barriers', 'race'],
    owners: {
      'car.motion': 'vehicle',
      'car.contact': 'barriers',
      'race.phase': 'race',
      'race.laps': 'race',
      'race.checkpoints': 'race',
    },
  },
  interaction: {
    actions: {
      steer: { kind: 'axis', devices: ['keyboard', 'mouse', 'gamepad', 'touch'] },
      throttle: { kind: 'axis', devices: ['keyboard', 'mouse', 'gamepad', 'touch'] },
      brake: { kind: 'axis', devices: ['keyboard', 'mouse', 'gamepad', 'touch'] },
      drift: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      camera: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      reset: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      pause: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      newTrack: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      look: { kind: 'look', devices: ['mouse', 'gamepad', 'touch'] },
    },
    minTouchTargetPx: 48,
    reducedMotion: true,
  },
  performance: {
    targetFps: 60,
    targetHardware: 'integrated laptop GPU, 2020',
    simulationBudgetMs: 2,
    maxDrawCalls: 400,
    maxTriangles: 2_000_000,
    textureMemoryMB: 256,
    quality: ['high', 'low'],
  },
  events: ['countdown', 'go', 'checkpoint', 'lap', 'finish', 'hit', 'reset', 'notice'],
});

/** Fixed timestep in seconds (1/60). */
export const DT = stepSeconds(CONTRACTS);
/** Laps per race. */
export const LAPS = 3;
/** Countdown before the start: 3 s in ticks (180). */
export const COUNTDOWN_TICKS = ticksFor(CONTRACTS, 3000);

export type GameEvent = (typeof CONTRACTS.events)[number];
