import { describe, expect, it } from 'vitest';
import { CAR_DIMS, DT, LIVERIES, TOP_SPEED, brakingDecelLimit, createCarState, lateralGripLimit, type CarState, type DriveInput } from '../../src/contracts';
import { createTrack, type Track } from '../../src/track/track';
import { CAR_TUNING, resetCarToTrack, resolveBarrier, resolveCarContacts, stepCar } from '../../src/sim/physics';
import { createRng } from '../../src/kit/math/random/implementation';
import { createStraightTrack } from './straightTrack';

const KMH100 = 100 / 3.6;
const KMH300 = 300 / 3.6;
const RATES = [30, 60, 144];

function carAt(x: number, z: number, heading: number, id = 0): CarState {
  return createCarState(id, LIVERIES[id % LIVERIES.length], id === 0, x, z, heading);
}

function setSpeed(car: CarState, v: number): void {
  car.vx = Math.sin(car.heading) * v;
  car.vz = Math.cos(car.heading) * v;
  car.speed = v;
}

/** Seconds of full throttle from rest at grid[0] of the real circuit until 100 km/h. */
function zeroTo100(hz: number): number {
  const track = createTrack();
  const g = track.grid[0];
  const car = carAt(g.x, g.z, g.heading);
  const dt = 1 / hz;
  const input: DriveInput = { steer: 0, throttle: 1, brake: 0 };
  for (let i = 1; i < hz * 10; i++) {
    stepCar(car, input, dt, track);
    if (car.speed >= KMH100) return i * dt;
  }
  return Infinity;
}

/** Meters from 300 km/h to a stop with full brake on a straight. */
function brakingDistance(hz: number): number {
  const track = createStraightTrack();
  const car = carAt(0, 20, 0);
  setSpeed(car, KMH300);
  const dt = 1 / hz;
  const input: DriveInput = { steer: 0, throttle: 0, brake: 1 };
  for (let i = 0; i < hz * 20; i++) {
    stepCar(car, input, dt, track);
    if (car.speed <= CAR_TUNING.reverseEngageSpeed) return car.z - 20;
  }
  return Infinity;
}

function topSpeedAfter(seconds: number, hz: number): number {
  const track = createStraightTrack();
  const car = carAt(0, 20, 0);
  const dt = 1 / hz;
  const input: DriveInput = { steer: 0, throttle: 1, brake: 0 };
  for (let i = 0; i < Math.round(seconds * hz); i++) stepCar(car, input, dt, track);
  return car.speed;
}

describe('longitudinal performance', () => {
  it('0-100 km/h in 2.4-3.0 s from grid[0], at 30, 60 and 144 Hz', () => {
    const times = RATES.map(zeroTo100);
    for (const t of times) {
      expect(t).toBeGreaterThanOrEqual(2.4);
      expect(t).toBeLessThanOrEqual(3.0);
    }
    expect(Math.max(...times) - Math.min(...times)).toBeLessThan(0.08);
  });

  it('top speed after 25 s full throttle is 85-95 m/s and near TOP_SPEED', () => {
    for (const hz of RATES) {
      const v = topSpeedAfter(25, hz);
      expect(v).toBeGreaterThan(85);
      expect(v).toBeLessThan(95);
      expect(Math.abs(v - TOP_SPEED)).toBeLessThan(3);
    }
  });

  it('8-speed box: rpm stays in 4500..12500, shifts near 12000, reaches 8th', () => {
    const track = createStraightTrack();
    const car = carAt(0, 20, 0);
    let lastGear = car.gear;
    const shiftRpm: number[] = [];
    let prevRpm = car.rpm;
    for (let i = 0; i < 60 * 25; i++) {
      stepCar(car, { steer: 0, throttle: 1, brake: 0 }, DT, track);
      expect(car.rpm).toBeGreaterThanOrEqual(4500);
      expect(car.rpm).toBeLessThanOrEqual(12500);
      if (car.gear > lastGear) shiftRpm.push(prevRpm);
      lastGear = car.gear;
      prevRpm = car.rpm;
    }
    expect(car.gear).toBe(8);
    expect(shiftRpm.length).toBe(7);
    for (const r of shiftRpm) {
      expect(r).toBeGreaterThan(11500);
      expect(r).toBeLessThanOrEqual(12500);
    }
  });

  it('brakes 300 km/h to 0 in 100-170 m, within 10% of the AI plan, at every rate', () => {
    // AI plan: integrate brakingDecelLimit(v) analytically-ish with a fine step.
    let v = KMH300, plan = 0;
    const h = 1e-4;
    while (v > 0) { plan += v * h; v -= brakingDecelLimit(v) * h; }
    for (const hz of RATES) {
      const d = brakingDistance(hz);
      expect(d).toBeGreaterThanOrEqual(100);
      expect(d).toBeLessThanOrEqual(170);
      expect(Math.abs(d - plan) / plan).toBeLessThan(0.1);
    }
  });

  it('reverses slowly only once stopped with brake held', () => {
    const track = createStraightTrack();
    const car = carAt(0, 200, 0);
    let minSpeed = 0;
    for (let i = 0; i < 60 * 8; i++) {
      stepCar(car, { steer: 0, throttle: 0, brake: 1 }, DT, track);
      minSpeed = Math.min(minSpeed, car.speed);
    }
    expect(car.speed).toBeLessThan(-6);
    expect(minSpeed).toBeGreaterThanOrEqual(-CAR_TUNING.reverseTop - 1e-9);
    expect(car.gear).toBe(0);
  });
});

describe('cornering and steering', () => {
  const openTrack = (): Track => createStraightTrack(6000, 1e5, 1, 1e6);

  function corner(hz: number, steer: number, target = 40) {
    const track = openTrack();
    const car = carAt(0, 1000, 0);
    setSpeed(car, target);
    const dt = 1 / hz;
    let maxLat = 0, sumLat = 0, n = 0, maxSpeed = 0, minSpeed = Infinity;
    for (let i = 0; i < Math.round(8 * hz); i++) {
      const throttle = Math.max(0, Math.min(1, 0.6 + (target - car.speed) * 0.8));
      stepCar(car, { steer, throttle, brake: 0 }, dt, track);
      maxLat = Math.max(maxLat, Math.abs(car.latAccel));
      if (i * dt > 3) {
        sumLat += Math.abs(car.latAccel); n++;
        maxSpeed = Math.max(maxSpeed, car.speed);
        minSpeed = Math.min(minSpeed, car.speed);
      }
    }
    return { maxLat, meanLat: sumLat / n, maxSpeed, minSpeed, car };
  }

  it('steady 40 m/s full-lock corner: lateral accel saturates near, never above, lateralGripLimit*1.1', () => {
    for (const hz of RATES) {
      const r = corner(hz, 1);
      expect(r.minSpeed).toBeGreaterThan(38);
      expect(r.maxSpeed).toBeLessThan(42);
      expect(r.maxLat).toBeLessThanOrEqual(lateralGripLimit(42) * 1.1);
      expect(r.maxLat).toBeLessThanOrEqual(lateralGripLimit(40) * 1.1);
      expect(r.meanLat).toBeGreaterThan(lateralGripLimit(40) * 0.9);
      // Turning left with positive steer.
      expect(r.car.latAccel).toBeGreaterThan(0);
      // Over-steering shows as understeer slip.
      expect(r.car.slip).toBeGreaterThan(0.5);
    }
  });

  it('full lock at 80 m/s stays within the grip limit (keyboard steering is controllable)', () => {
    const r = corner(60, 1, 80);
    expect(r.maxLat).toBeLessThanOrEqual(lateralGripLimit(80) * 1.1);
    expect(r.meanLat).toBeGreaterThan(lateralGripLimit(80) * 0.85);
    // Wheel angle share is reduced at speed.
    expect(Math.abs(r.car.steer)).toBeLessThan(0.2);
  });

  it('full lock at standstill does not change heading; reverse steers the other way', () => {
    const track = createStraightTrack();
    const car = carAt(0, 200, 0);
    for (let i = 0; i < 60; i++) stepCar(car, { steer: 1, throttle: 0, brake: 0 }, DT, track);
    expect(car.heading).toBe(0);
    for (let i = 0; i < 180; i++) stepCar(car, { steer: 1, throttle: 0, brake: 1 }, DT, track);
    expect(car.speed).toBeLessThan(0);
    expect(car.heading).toBeLessThan(0);
  });
});

describe('surfaces', () => {
  it('grass caps speed near 38 m/s and is flagged offTrack; kerb is a small loss', () => {
    const track = createStraightTrack();
    const grass = carAt(12, 20, 0);
    const kerb = carAt(7.6, 20, 0);
    const road = carAt(0, 20, 0);
    for (let i = 0; i < 60 * 20; i++) {
      for (const c of [grass, kerb, road]) stepCar(c, { steer: 0, throttle: 1, brake: 0 }, DT, track);
    }
    expect(grass.surface).toBe('grass');
    expect(grass.offTrack).toBe(true);
    expect(grass.speed).toBeLessThan(40);
    expect(grass.speed).toBeGreaterThan(34);
    expect(kerb.surface).toBe('kerb');
    expect(kerb.offTrack).toBe(false);
    expect(kerb.speed).toBeLessThan(road.speed);
    expect(kerb.speed).toBeGreaterThan(road.speed - 8);
    expect(road.surface).toBe('road');
  });

  it('running onto grass at 80 m/s slows the car toward the grass limit without stopping it', () => {
    const track = createStraightTrack();
    const car = carAt(12, 20, 0);
    setSpeed(car, 80);
    for (let i = 0; i < 60; i++) stepCar(car, { steer: 0, throttle: 1, brake: 0 }, DT, track);
    expect(car.speed).toBeLessThan(70);
    expect(car.speed).toBeGreaterThan(45);
  });
});

describe('barriers', () => {
  function barrierRun(track: Track, index: number, angle: number, v: number) {
    const sm = track.at(index);
    const car = carAt(sm.x, sm.z, sm.heading + angle);
    car.trackIndex = index;
    setSpeed(car, v);
    stepCar(car, { steer: 0, throttle: 0, brake: 0 }, DT, track);
    const s0 = car.trackS;
    const maxLat = track.barrierOffset - CAR_DIMS.width / 2;
    let maxImpact = 0, worstLat = 0, worstExtraS = -Infinity, sMax = s0;
    for (let i = 0; i < 60 * 3; i++) {
      const t = track.at(car.trackIndex);
      const vAlong = car.vx * t.tx + car.vz * t.tz;
      const sPrev = car.trackS;
      stepCar(car, { steer: 0, throttle: 0, brake: 0 }, DT, track);
      worstLat = Math.max(worstLat, Math.abs(car.trackLat));
      sMax = Math.max(sMax, car.trackS);
      if (car.impact > 0) {
        let ds = car.trackS - sPrev;
        if (ds > track.length / 2) ds -= track.length;
        if (ds < -track.length / 2) ds += track.length;
        worstExtraS = Math.max(worstExtraS, ds - Math.max(0, vAlong) * DT);
      }
      maxImpact = Math.max(maxImpact, car.impact);
    }
    return { car, s0, sMax, maxImpact, worstLat, worstExtraS, maxLat };
  }

  it('head-on hit at 50 m/s: stays inside, impact > 0, trackS does not increase', () => {
    const track = createTrack();
    for (const side of [1, -1]) {
      const r = barrierRun(track, 30, (side * Math.PI) / 2, 50);
      expect(r.worstLat).toBeLessThanOrEqual(r.maxLat + 1e-6);
      expect(r.maxImpact).toBeGreaterThan(40);
      expect(r.sMax - r.s0).toBeLessThan(0.05);
      // Bounced back, scrubbed.
      expect(Math.hypot(r.car.vx, r.car.vz)).toBeLessThan(15);
    }
  });

  it('30 degree hits at 50 m/s on a straight: inside, the hit adds no distance along the track', () => {
    const track = createStraightTrack();
    for (const side of [1, -1]) {
      const r = barrierRun(track, 100, (side * Math.PI) / 6, 50);
      expect(r.worstLat).toBeLessThanOrEqual(r.maxLat + 1e-6);
      expect(r.maxImpact).toBeGreaterThan(0);
      expect(r.worstExtraS).toBeLessThan(1e-6);
    }
  });

  it('30 degree hits at 50 m/s around the whole circuit stay inside with impact', () => {
    const track = createTrack();
    const n = track.samples.length;
    for (let k = 0; k < 24; k++) {
      const index = Math.round((k * n) / 24);
      for (const side of [1, -1]) {
        const r = barrierRun(track, index, (side * Math.PI) / 6, 50);
        expect(r.worstLat).toBeLessThanOrEqual(r.maxLat + 1e-6);
        expect(r.maxImpact).toBeGreaterThan(0);
      }
    }
  });

  it('property: barrier resolution never moves the car forward along the track and always ends inside', () => {
    const track = createTrack();
    const rng = createRng(77);
    const maxLat = track.barrierOffset - CAR_DIMS.width / 2;
    for (let k = 0; k < 2000; k++) {
      const index = rng.int(0, track.samples.length - 1);
      const sm = track.at(index);
      const side = rng.bool() ? 1 : -1;
      const lat = side * (maxLat + rng.range(0.01, 1.8));
      const car = carAt(sm.x + sm.nx * lat, sm.z + sm.nz * lat, rng.range(-Math.PI, Math.PI));
      const into = rng.range(0, 60), along = rng.range(-20, 90);
      car.vx = sm.tx * along + sm.nx * side * into;
      car.vz = sm.tz * along + sm.nz * side * into;
      const p = track.project(car.x, car.z, index);
      car.trackIndex = p.index; car.trackS = p.s; car.trackLat = p.lat;
      const s0 = car.trackS;
      const impact = resolveBarrier(car, track);
      expect(Math.abs(car.trackLat)).toBeLessThanOrEqual(maxLat + 1e-6);
      let ds = car.trackS - s0;
      if (ds > track.length / 2) ds -= track.length;
      if (ds < -track.length / 2) ds += track.length;
      expect(ds).toBeLessThan(0.05);
      if (into > 0.5) expect(impact).toBeGreaterThan(0);
    }
  });

  it('no tunneling at 110 m/s straight into a barrier', () => {
    const track = createStraightTrack();
    const car = carAt(0, 200, Math.PI / 2);
    setSpeed(car, 110);
    for (let i = 0; i < 60; i++) {
      stepCar(car, { steer: 0, throttle: 1, brake: 0 }, DT, track);
      expect(Math.abs(car.trackLat)).toBeLessThanOrEqual(track.barrierOffset - CAR_DIMS.width / 2 + 1e-9);
    }
  });
});

describe('car-to-car contacts', () => {
  it('separates overlapping cars, conserves momentum, sets impact on both', () => {
    const a = carAt(0, 0, 0, 0);
    const b = carAt(0, 3.5, 0, 1); // a's front circle overlaps b's rear circle
    setSpeed(a, 30);
    setSpeed(b, 20);
    const p0 = a.vz + b.vz;
    resolveCarContacts([a, b]);
    expect(a.vz + b.vz).toBeCloseTo(p0, 9);
    expect(a.vz).toBeLessThan(30);
    expect(b.vz).toBeGreaterThan(20);
    // closing speed 10 -> separating at e * 10
    expect(b.vz - a.vz).toBeCloseTo(CAR_TUNING.contactRestitution * 10, 6);
    expect(a.impact).toBeCloseTo(10, 6);
    expect(b.impact).toBeCloseTo(10, 6);
    const gap = b.z - CAR_TUNING.contactOffset - (a.z + CAR_TUNING.contactOffset);
    expect(gap).toBeGreaterThanOrEqual(2 * CAR_DIMS.collisionRadius - 1e-9);
  });

  it('side-by-side overlap pushes cars apart laterally', () => {
    const a = carAt(1, 0, 0, 0);
    const b = carAt(-0.5, 0.2, 0, 1);
    resolveCarContacts([a, b]);
    expect(a.x).toBeGreaterThan(1);
    expect(b.x).toBeLessThan(-0.5);
    expect(a.impact).toBe(0); // no closing speed
  });

  it('cars far apart are untouched', () => {
    const a = carAt(0, 0, 0, 0), b = carAt(0, 10, 0, 1);
    setSpeed(a, 50);
    resolveCarContacts([a, b]);
    expect(a.z).toBe(0);
    expect(a.vz).toBe(50);
  });
});

describe('reset and determinism', () => {
  it('resetCarToTrack places the car on the centerline at rest', () => {
    const track = createTrack();
    const car = carAt(100, 100, 2);
    setSpeed(car, 40);
    car.trackIndex = 123;
    resetCarToTrack(car, track);
    const sm = track.at(123);
    expect(car.x).toBe(sm.x);
    expect(car.z).toBe(sm.z);
    expect(car.heading).toBe(sm.heading);
    expect(car.vx).toBe(0);
    expect(car.vz).toBe(0);
    expect(car.speed).toBe(0);
    expect(car.trackS).toBe(sm.s);
  });

  function scripted(): CarState[] {
    const track = createTrack();
    const rng = createRng(1234);
    const cars = [0, 1, 2, 3].map((id) => {
      const g = track.grid[id];
      return carAt(g.x, g.z, g.heading, id);
    });
    const inputs: DriveInput[] = cars.map(() => ({ steer: 0, throttle: 0, brake: 0 }));
    for (let tick = 0; tick < 60 * 30; tick++) {
      if (tick % 20 === 0) {
        for (const inp of inputs) {
          inp.steer = rng.range(-1, 1);
          inp.throttle = rng.bool(0.8) ? 1 : 0;
          inp.brake = rng.bool(0.15) ? 1 : 0;
        }
      }
      cars.forEach((c, i) => stepCar(c, inputs[i], DT, track));
      resolveCarContacts(cars);
    }
    return cars;
  }

  it('same inputs twice -> identical state', () => {
    const a = scripted();
    const b = scripted();
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
    for (const c of a) {
      for (const v of [c.x, c.z, c.vx, c.vz, c.heading, c.speed, c.rpm]) expect(Number.isFinite(v)).toBe(true);
    }
  });
});

describe('measurements (logged for the result report)', () => {
  it('logs acceptance numbers', () => {
    const lines = RATES.map((hz) => `${hz} Hz: 0-100 ${zeroTo100(hz).toFixed(3)} s, top@25s ${topSpeedAfter(25, hz).toFixed(2)} m/s, 300-0 ${brakingDistance(hz).toFixed(1)} m`);
    const track = createStraightTrack(6000, 1e5, 1, 1e6);
    for (const v of [40, 80]) {
      const car = carAt(0, 1000, 0); setSpeed(car, v); let mx = 0;
      for (let i = 0; i < 480; i++) { stepCar(car, { steer: 1, throttle: Math.max(0, Math.min(1, 0.6 + (v - car.speed) * 0.8)), brake: 0 }, DT, track); mx = Math.max(mx, car.latAccel); }
      lines.push(`corner ${v} m/s full lock: max latAccel ${mx.toFixed(2)} vs limit ${lateralGripLimit(v).toFixed(2)}, slip ${car.slip.toFixed(2)}, speed ${car.speed.toFixed(1)}`);
    }
    console.log(lines.join('\n'));
    expect(lines.length).toBe(5);
  });
});
