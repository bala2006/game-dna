import { afterEach, describe, expect, it, vi } from 'vitest';
import { LIVERIES, TOP_SPEED, createCarState, type CarState, type RaceEvent } from '../../src/contracts';
import { createAudio } from '../../src/audio/audio';
import { LOOPS, ONE_SHOTS } from '../../src/audio/manifest';
import { createRng } from '../../src/kit/math/random/implementation';
import {
  MIX, assignSlots, closingSpeed, dbToGain, distanceGain, dopplerFactor, engineParams, fillCrackle, fillNoise,
  gainToDb, gridBedPeak, limiterOutputDb, panFromBearing, pickNearest, relativeBearing, rpmToFrequency,
  shiftDirection, squealAmount, surfaceRumble, windAmount, worstCaseLimiterInputPeak,
} from '../../src/audio/mix';
import { FakeAudioContext } from './fakeAudio';

const car = (id: number, x = 0, z = 0, heading = 0, isPlayer = id === 0): CarState =>
  createCarState(id, LIVERIES[id % LIVERIES.length]!, isPlayer, x, z, heading);

const ALL_EVENTS: RaceEvent[] = [
  { type: 'light', count: 1 },
  { type: 'go' },
  { type: 'checkpoint', carId: 0, index: 1, split: 12 },
  { type: 'lap', carId: 0, lap: 1, lapTime: 80, best: true, personalBest: true },
  { type: 'finish', carId: 0, position: 1, time: 240 },
  { type: 'hit', carId: 0, power: 0.8 },
  { type: 'wrongWay', carId: 0 },
];

afterEach(() => {
  vi.unstubAllGlobals();
  FakeAudioContext.instances.length = 0;
});

describe('createAudio without an AudioContext (node)', () => {
  it('every method is a no-op and nothing throws', () => {
    expect((globalThis as { AudioContext?: unknown }).AudioContext).toBeUndefined();
    const audio = createAudio();
    const player = car(0);
    const cars = [player, car(1, 5, 5), car(2, -5, 10)];
    expect(() => {
      audio.unlock();
      audio.unlock();
      for (let i = 0; i < 10; i++) { player.gear = 1 + (i % 3); audio.update(player, cars, 1 / 60, i % 2 === 0); }
      for (const e of ALL_EVENTS) audio.event(e, 0);
      audio.setMuted(true);
    }).not.toThrow();
    expect(audio.muted).toBe(true);
    expect(audio.debug().state).toBe('none');
    expect(audio.debug().activeVoices).toBe(0);
    audio.setMuted(false);
    expect(audio.muted).toBe(false);
    expect(() => { audio.dispose(); audio.dispose(); audio.unlock(); audio.update(player, cars, 1 / 60, false); }).not.toThrow();
  });
});

describe('mix helpers', () => {
  it('rpm -> firing frequency: V6 gives rpm / 20', () => {
    expect(rpmToFrequency(12000)).toBeCloseTo(600);
    expect(rpmToFrequency(4500)).toBeCloseTo(225);
    expect(rpmToFrequency(12500)).toBeCloseTo(625);
    expect(rpmToFrequency(6000, 4)).toBeCloseTo(200);
    expect(rpmToFrequency(-100)).toBe(0);
    expect(rpmToFrequency(Number.NaN)).toBe(0);
  });

  it('distance attenuation: inverse beyond 6 m, silent at 150 m, never increasing', () => {
    expect(distanceGain(0)).toBe(1);
    expect(distanceGain(6)).toBe(1);
    expect(distanceGain(12)).toBeCloseTo(0.5);
    expect(distanceGain(60)).toBeCloseTo(0.1);
    expect(distanceGain(150)).toBe(0);
    expect(distanceGain(400)).toBe(0);
    expect(distanceGain(149)).toBeLessThan(0.002);
    let prev = Infinity;
    for (let d = 0; d <= 160; d += 0.5) { const g = distanceGain(d); expect(g).toBeLessThanOrEqual(prev); prev = g; }
  });

  it('pan from bearing: +X is LEFT at heading 0, pan is negative for the left speaker, capped at 0.7', () => {
    const left = relativeBearing(0, 0, 0, 10, 0);
    expect(left).toBeCloseTo(Math.PI / 2);
    expect(panFromBearing(left)).toBeCloseTo(-0.7);
    expect(panFromBearing(relativeBearing(0, 0, 0, -10, 0))).toBeCloseTo(0.7);
    expect(panFromBearing(relativeBearing(0, 0, 0, 0, 20))).toBeCloseTo(0);
    expect(panFromBearing(relativeBearing(0, 0, 0, 0, -20))).toBeCloseTo(0);
    // Facing +X (heading PI/2): a car at +X is ahead, a car at -Z is on the left.
    expect(relativeBearing(0, 0, Math.PI / 2, 10, 0)).toBeCloseTo(0);
    expect(panFromBearing(relativeBearing(0, 0, Math.PI / 2, 0, -10))).toBeCloseTo(-0.7);
    expect(panFromBearing(relativeBearing(0, 0, Math.PI / 2, 0, 10))).toBeCloseTo(0.7);
    for (let b = -Math.PI; b <= Math.PI; b += 0.1) expect(Math.abs(panFromBearing(b))).toBeLessThanOrEqual(0.7 + 1e-9);
  });

  it('doppler: approaching raises pitch, receding lowers it, stationary is 1', () => {
    const listener = { x: 0, z: 0, vx: 0, vz: 0 };
    const approaching = { x: 0, z: 50, vx: 0, vz: -60 };
    const receding = { x: 0, z: 50, vx: 0, vz: 60 };
    expect(closingSpeed(listener, approaching)).toBeCloseTo(60);
    expect(closingSpeed(listener, receding)).toBeCloseTo(-60);
    expect(dopplerFactor(closingSpeed(listener, approaching))).toBeCloseTo(343 / 283);
    expect(dopplerFactor(closingSpeed(listener, receding))).toBeLessThan(1);
    expect(dopplerFactor(0)).toBe(1);
    expect(dopplerFactor(1000)).toBeLessThanOrEqual(1.4);
    // Same velocity (running nose to tail): no shift.
    expect(closingSpeed({ x: 0, z: 0, vx: 0, vz: 80 }, { x: 0, z: 10, vx: 0, vz: 80 })).toBeCloseTo(0);
  });

  it('engine params follow throttle and rpm; idle at standstill', () => {
    const idle = engineParams(4500, 0, 0);
    const full = engineParams(12500, 1, 80);
    expect(idle.idle).toBeCloseTo(1);
    expect(full.idle).toBe(0);
    expect(full.gain).toBeGreaterThan(idle.gain);
    expect(full.gain).toBeLessThanOrEqual(MIX.loopMax.engine);
    expect(full.cutoff).toBeGreaterThan(idle.cutoff);
    expect(full.scream).toBeGreaterThan(0.9);
    expect(engineParams(11000, 0, 60).burble).toBeGreaterThan(0.9);
    expect(engineParams(11000, 1, 60).burble).toBe(0);
  });

  it('gear shifts are detected; neutral and reverse never count', () => {
    expect(shiftDirection(3, 4)).toBe(1);
    expect(shiftDirection(4, 3)).toBe(-1);
    expect(shiftDirection(4, 4)).toBe(0);
    expect(shiftDirection(0, 1)).toBe(0);
    expect(shiftDirection(1, 0)).toBe(0);
    expect(shiftDirection(-1, 1)).toBe(0);
  });

  it('squeal from slip above 3 and lock-up; wind rises with speed squared; surface rumble', () => {
    expect(squealAmount(2, 0, 50)).toBe(0);
    expect(squealAmount(9, 0, 50)).toBe(1);
    expect(squealAmount(6, 0, 50)).toBeGreaterThan(0.3);
    expect(squealAmount(0, 1, 60)).toBeCloseTo(0.6);
    expect(squealAmount(10, 1, 0)).toBe(0);
    expect(windAmount(TOP_SPEED)).toBeCloseTo(1);
    expect(windAmount(TOP_SPEED / 2)).toBeCloseTo(0.25);
    expect(surfaceRumble('road', 50)).toEqual({ kerb: 0, grass: 0 });
    expect(surfaceRumble('kerb', 50).kerb).toBe(1);
    expect(surfaceRumble('grass', 50).grass).toBe(1);
  });

  it('picks the 3 nearest opponents within the cutoff and keeps slots stable', () => {
    const player = car(0);
    const cars = [player, car(1, 0, 40), car(2, 0, 5), car(3, 0, 20), car(4, 0, 300), car(5, 0, 10)];
    const out = [-1, -1, -1];
    expect(pickNearest(player, cars, 3, 150, out)).toBe(3);
    expect(out).toEqual([2, 5, 3]);
    const slots = [-1, -1, -1];
    expect(assignSlots(slots, out, 3)).toBe(0b111);
    expect(slots).toEqual([2, 5, 3]);
    // Car 3 drops out, car 1 comes in: only the slot that held car 3 changes.
    expect(assignSlots(slots, [5, 1, 2], 3)).toBe(0b100);
    expect(slots).toEqual([2, 5, 1]);
    expect(assignSlots(slots, [], 0)).toBe(0b111);
    expect(slots).toEqual([-1, -1, -1]);
  });

  it('seeded generators are deterministic and stay in [-1, 1]', () => {
    const a = fillNoise(new Float32Array(512), createRng(7));
    const b = fillNoise(new Float32Array(512), createRng(7));
    expect(Array.from(a)).toEqual(Array.from(b));
    const c = fillCrackle(new Float32Array(8000), createRng(3), 8000, 40, 0.003);
    expect(Math.max(...Array.from(c).map(Math.abs))).toBeLessThanOrEqual(1);
    expect(c.some((v) => v !== 0)).toBe(true);
  });

  it('gain budget: the limiter keeps the worst case under 0 dBFS', () => {
    const inDb = gainToDb(worstCaseLimiterInputPeak());
    expect(limiterOutputDb(inDb)).toBeLessThan(0);
  });

  it('priority-3 start cues sit well above the ducked grid bed', () => {
    for (const key of ['light', 'go'] as const) {
      const cue = MIX.oneShot[key] * MIX.bus.cue;
      const duck = dbToGain(MIX.duck[key].db);
      expect(gainToDb(cue / (gridBedPeak(false) * duck))).toBeGreaterThanOrEqual(10);
      expect(gainToDb(cue / (gridBedPeak(true) * duck))).toBeGreaterThanOrEqual(6);
    }
  });

  it('manifest lists every one-shot with a priority and voice limit', () => {
    for (const def of Object.values(ONE_SHOTS)) {
      expect([1, 2, 3]).toContain(def.priority);
      expect(def.perKeyLimit).toBeGreaterThanOrEqual(1);
      expect(def.perKeyLimit).toBeLessThanOrEqual(MIX.oneShotLimit);
    }
    expect(LOOPS.opponent.voices).toBe(MIX.opponentVoices);
    // Priority 1-2 keys together can never fill the limiter, so a priority-3 cue always finds a free voice.
    const lowVoices = Object.values(ONE_SHOTS).filter((d) => d.priority < 3).reduce((n, d) => n + d.perKeyLimit, 0);
    expect(lowVoices).toBeLessThan(MIX.oneShotLimit);
  });
});

describe('createAudio with a Web Audio context (fake)', () => {
  const setup = () => {
    vi.stubGlobal('AudioContext', FakeAudioContext);
    const audio = createAudio();
    audio.unlock();
    const ctx = FakeAudioContext.instances[0]!;
    return { audio, ctx };
  };

  it('unlock creates one context, resumes it, and is idempotent', () => {
    const { audio, ctx } = setup();
    expect(FakeAudioContext.instances).toHaveLength(1);
    expect(ctx.state).toBe('running');
    audio.unlock();
    audio.unlock();
    expect(FakeAudioContext.instances).toHaveLength(1);
    expect(audio.debug().state).toBe('running');
    ctx.state = 'suspended';
    audio.unlock();
    expect(ctx.state).toBe('running');
    audio.dispose();
    expect(ctx.state).toBe('closed');
  });

  it('update() creates no audio nodes per frame', () => {
    const { audio, ctx } = setup();
    const player = car(0);
    const cars = [player, car(1, 3, 8), car(2, -4, 30), car(3, 0, 60), car(4, 2, 500)];
    audio.update(player, cars, 1 / 60, false);
    const before = ctx.created;
    for (let i = 0; i < 600; i++) {
      ctx.currentTime += 1 / 60;
      player.rpm = 4500 + (i * 13) % 8000;
      player.throttle = (i % 100) / 100;
      player.speed = (i % 90);
      player.slip = (i % 12);
      player.surface = (['road', 'kerb', 'grass'] as const)[i % 3]!;
      for (const c of cars) { c.z += 0.3; c.rpm = player.rpm; }
      audio.update(player, cars, 1 / 60, false);
    }
    expect(ctx.created).toBe(before);
  });

  it('pause fades the world bus to 0; mute fades master to 0 and back', () => {
    const { audio, ctx } = setup();
    const player = car(0);
    audio.update(player, [player], 1 / 60, true);
    expect(ctx.world().gain.value).toBe(0);
    audio.update(player, [player], 1 / 60, false);
    expect(ctx.world().gain.value).toBeCloseTo(MIX.bus.world);
    audio.setMuted(true);
    expect(audio.muted).toBe(true);
    expect(ctx.master().gain.value).toBe(0);
    audio.setMuted(false);
    expect(ctx.master().gain.value).toBeCloseTo(MIX.master);
  });

  it('opponent voices pan left/right from bearing and go silent past the cutoff', () => {
    const { audio, ctx } = setup();
    const player = car(0);
    const leftCar = car(1, 10, 0);
    const farCar = car(2, 0, 400);
    audio.update(player, [player, leftCar, farCar], 1 / 60, false);
    expect(ctx.panners).toHaveLength(MIX.opponentVoices);
    expect(ctx.panners[0]!.pan.value).toBeCloseTo(-0.7);
    // Only one car is inside 150 m, so the other voices are silent.
    const voiceGains = ctx.gains.filter((g) => ctx.panners.some((p) => g.outputs.includes(p)));
    expect(voiceGains).toHaveLength(MIX.opponentVoices);
    expect(voiceGains[0]!.gain.value).toBeGreaterThan(0);
    expect(voiceGains[1]!.gain.value).toBe(0);
    expect(voiceGains[2]!.gain.value).toBe(0);
  });

  it('voice limit holds under a flood, and a start light still gets a voice', () => {
    const { audio, ctx } = setup();
    const player = car(0);
    for (let i = 0; i < 40; i++) {
      ctx.currentTime += 0.05;
      audio.event({ type: 'hit', carId: 0, power: 1 }, 0);
      audio.event({ type: 'lap', carId: 0, lap: i, lapTime: 80, best: false, personalBest: false }, 0);
      player.rpm = 11500;
      player.gear = 1 + (i % 2);
      audio.update(player, [player], 1 / 60, false);
      expect(audio.debug().activeVoices).toBeLessThanOrEqual(MIX.oneShotLimit);
    }
    const keys = audio.debug().activeKeys;
    expect(keys.filter((k) => k === 'hit').length).toBeLessThanOrEqual(ONE_SHOTS.hit.perKeyLimit);
    expect(keys.filter((k) => k === 'shift').length).toBeLessThanOrEqual(ONE_SHOTS.shift.perKeyLimit);
    ctx.currentTime += 0.05;
    audio.event({ type: 'light', count: 1 }, 0);
    expect(audio.debug().activeKeys).toContain('light');
    expect(audio.debug().activeVoices).toBeLessThanOrEqual(MIX.oneShotLimit);
  });

  it('lower-priority sounds never steal priority-3 cues', () => {
    const { audio, ctx } = setup();
    for (let i = 0; i < 10; i++) { ctx.currentTime += 0.05; audio.event({ type: 'light', count: (i % 5) + 1 }, 0); audio.event({ type: 'go' }, 0); }
    const before = audio.debug().activeKeys.filter((k) => k === 'light' || k === 'go').length;
    expect(before).toBe(ONE_SHOTS.light.perKeyLimit + ONE_SHOTS.go.perKeyLimit);
    for (let i = 0; i < 20; i++) {
      ctx.currentTime += 0.05;
      audio.event({ type: 'hit', carId: 0, power: 1 }, 0);
      audio.event({ type: 'lap', carId: 0, lap: i, lapTime: 80, best: false, personalBest: false }, 0);
    }
    expect(audio.debug().activeKeys.filter((k) => k === 'light' || k === 'go').length).toBe(before);
  });

  it('AI hits, laps and finishes make no sound', () => {
    const { audio, ctx } = setup();
    ctx.currentTime = 1;
    audio.event({ type: 'hit', carId: 3, power: 1 }, 0);
    audio.event({ type: 'lap', carId: 3, lap: 1, lapTime: 80, best: true, personalBest: true }, 0);
    audio.event({ type: 'finish', carId: 3, position: 1, time: 200 }, 0);
    audio.event({ type: 'checkpoint', carId: 0, index: 2, split: 30 }, 0);
    audio.event({ type: 'wrongWay', carId: 0 }, 0);
    expect(audio.debug().activeVoices).toBe(0);
    audio.event({ type: 'finish', carId: 0, position: 2, time: 210 }, 0);
    expect(audio.debug().activeKeys).toEqual(['finish']);
  });
});
