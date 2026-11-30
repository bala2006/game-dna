/**
 * Apex Sprint game contracts: the facts that cross subsystem boundaries. Prose rules, the look and
 * the integration table are in `.gamedna/contract.md`. Only the director changes this file.
 */
import { defineContracts, stepSeconds, ticksFor } from './kit/contracts.js';

export const CONTRACTS = defineContracts({
  name: 'apex-sprint',
  spatial: {
    unit: 'meter',
    up: '+y',
    forward: '+z',
    ground: 'xz',
    scales: {
      carLength: 4.5,
      carWidth: 1.9,
      roadWidth: 13,
      curbWidth: 1.2,
      /** Distance from the centerline to each guardrail. */
      barrierOffset: 12.5,
      /** Terrain stays at road level this far from the centerline. */
      flatBand: 22,
      driverHeight: 1.75,
    },
    transformOwners: { car: 'vehicle', camera: 'presentation' },
  },
  simulation: {
    hz: 60,
    // A tick costs about 0.015 ms, so 15 catch-up ticks stay far inside the 2 ms budget and keep the
    // race in real time down to 4 fps (CPU-rendered headless browsers, weak phones). Below that it slows.
    maxStepsPerFrame: 15,
    deterministic: true,
    order: ['input', 'vehicle', 'barriers', 'race'],
    owners: {
      'car.motion': 'vehicle',
      'car.contact': 'barriers',
      'race.phase': 'race',
      'race.progress': 'race',
      'race.times': 'race',
    },
  },
  interaction: {
    actions: {
      steer: { kind: 'axis', devices: ['keyboard', 'gamepad', 'touch'] },
      throttle: { kind: 'axis', devices: ['keyboard', 'gamepad', 'touch'] },
      brake: { kind: 'axis', devices: ['keyboard', 'gamepad', 'touch'] },
      drift: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      camera: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      restart: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      newTrack: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      pause: { kind: 'button', devices: ['keyboard', 'gamepad', 'touch'] },
      confirm: { kind: 'button', devices: ['keyboard', 'gamepad'] },
      mute: { kind: 'button', devices: ['keyboard'] },
      look: { kind: 'look', devices: ['mouse', 'gamepad'] },
    },
    minTouchTargetPx: 48,
    reducedMotion: true,
  },
  performance: {
    targetFps: 60,
    targetHardware: 'mid-range phone (2022) at quality low; integrated laptop GPU at quality high',
    simulationBudgetMs: 2,
    maxDrawCalls: 300,
    maxTriangles: 2_000_000,
    textureMemoryMB: 128,
    quality: ['high', 'low'],
  },
  events: ['countdown', 'go', 'checkpoint', 'lap', 'finish', 'hit'],
});

/** Seconds per simulation tick. */
export const DT = stepSeconds(CONTRACTS);
/** Ticks for a duration in milliseconds at the contract rate. */
export const ticks = (ms: number): number => ticksFor(CONTRACTS, ms);
/** Milliseconds for a whole number of ticks. */
export const ticksToMs = (n: number): number => (n * 1000) / CONTRACTS.simulation.hz;

export type GameEventName = (typeof CONTRACTS.events)[number];
