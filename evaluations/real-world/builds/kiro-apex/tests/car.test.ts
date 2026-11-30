import { describe, expect, it } from 'vitest';
import { CAR, createCar, forwardSpeed, speedKmh, stepCar, type CarState, type DriveInput, type Surface } from '../src/core/car';

const DT = 1 / 120;
const ROAD: Surface = { onRoad: true, grade: 0, alignment: 1 };
const GRASS: Surface = { onRoad: false, grade: 0, alignment: 1 };

function drive(car: CarState, input: DriveInput, seconds: number, surface = ROAD, allowReverse = true) {
  const steps = Math.round(seconds / DT);
  for (let i = 0; i < steps; i++) stepCar(car, input, DT, surface, allowReverse);
}

const fresh = () => createCar(0, 0, 0, 0, 0);

describe('car physics', () => {
  it('accelerates from rest to 100 km/h in a sporty 2.5 to 5 seconds', () => {
    const car = fresh();
    let t = 0;
    while (speedKmh(car) < 100 && t < 20) {
      stepCar(car, { steer: 0, throttle: 1, brake: 0 }, DT, ROAD);
      t += DT;
    }
    expect(t).toBeGreaterThan(2.5);
    expect(t).toBeLessThan(5);
  });

  it('drives along its heading: forward is (cos h, sin h)', () => {
    const car = createCar(0, 0, 0, Math.PI / 2, 0);
    drive(car, { steer: 0, throttle: 1, brake: 0 }, 2);
    expect(Math.abs(car.x)).toBeLessThan(1e-6);
    expect(car.z).toBeGreaterThan(10);
  });

  it('has a capped top speed, lower on grass', () => {
    const road = fresh();
    drive(road, { steer: 0, throttle: 1, brake: 0 }, 60);
    const top = speedKmh(road);
    expect(top).toBeGreaterThan(200);
    expect(top).toBeLessThanOrEqual(CAR.maxSpeed * 3.6);
    const grass = fresh();
    drive(grass, { steer: 0, throttle: 1, brake: 0 }, 60, GRASS);
    expect(speedKmh(grass)).toBeLessThan(top * 0.5);
  });

  it('brakes to a stop without rolling straight into reverse', () => {
    const car = fresh();
    drive(car, { steer: 0, throttle: 1, brake: 0 }, 10);
    const x0 = car.x;
    let t = 0;
    while (forwardSpeed(car) > 0 && t < 10) {
      stepCar(car, { steer: 0, throttle: 0, brake: 1 }, DT, ROAD);
      t += DT;
    }
    expect(forwardSpeed(car)).toBe(0);
    expect(car.x - x0).toBeLessThan(150);
    expect(t).toBeLessThan(5);
  });

  it('reverses when brake is held at standstill, but not after the finish', () => {
    const car = fresh();
    drive(car, { steer: 0, throttle: 0, brake: 1 }, 6);
    expect(forwardSpeed(car)).toBeLessThan(-5);
    expect(forwardSpeed(car)).toBeGreaterThanOrEqual(-CAR.maxReverse);
    const finished = fresh();
    drive(finished, { steer: 0, throttle: 0, brake: 1 }, 3, ROAD, false);
    expect(forwardSpeed(finished)).toBe(0);
  });

  it('coasts to a stop without input', () => {
    const car = fresh();
    drive(car, { steer: 0, throttle: 1, brake: 0 }, 3);
    drive(car, { steer: 0, throttle: 0, brake: 0 }, 60);
    expect(speedKmh(car)).toBe(0);
  });

  it('steers right with positive input, left with negative, and not at standstill', () => {
    const right = fresh();
    drive(right, { steer: 0, throttle: 1, brake: 0 }, 2);
    drive(right, { steer: 1, throttle: 1, brake: 0 }, 0.5);
    expect(right.heading).toBeGreaterThan(0.05);
    const left = fresh();
    drive(left, { steer: 0, throttle: 1, brake: 0 }, 2);
    drive(left, { steer: -1, throttle: 1, brake: 0 }, 0.5);
    expect(left.heading).toBeLessThan(-0.05);
    const parked = fresh();
    drive(parked, { steer: 1, throttle: 0, brake: 0 }, 1);
    expect(parked.heading).toBe(0);
  });

  it('limits cornering to the tyre grip', () => {
    const car = fresh();
    drive(car, { steer: 0, throttle: 1, brake: 0 }, 6);
    for (let i = 0; i < 240; i++) {
      stepCar(car, { steer: 1, throttle: 1, brake: 0 }, DT, ROAD);
      const lateralAccel = Math.abs(car.yawRate * forwardSpeed(car));
      expect(lateralAccel).toBeLessThanOrEqual(CAR.gripRoad * 1.1 + 1e-6);
    }
  });

  it('slows down uphill and speeds up downhill', () => {
    const up = fresh();
    const down = fresh();
    drive(up, { steer: 0, throttle: 1, brake: 0 }, 8, { onRoad: true, grade: 0.07, alignment: 1 });
    drive(down, { steer: 0, throttle: 1, brake: 0 }, 8, { onRoad: true, grade: -0.07, alignment: 1 });
    expect(speedKmh(up)).toBeLessThan(speedKmh(down));
  });

  it('is deterministic', () => {
    const a = fresh();
    const b = fresh();
    const script = (i: number): DriveInput => ({ steer: Math.sin(i / 50), throttle: i % 300 < 200 ? 1 : 0, brake: i % 300 >= 250 ? 1 : 0 });
    for (let i = 0; i < 3000; i++) {
      stepCar(a, script(i), DT, ROAD);
      stepCar(b, script(i), DT, ROAD);
    }
    expect(a).toEqual(b);
  });
});
