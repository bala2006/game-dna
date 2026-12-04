/** Test-only stand-ins for src/sim: teleport placement and a simple grip-bounded kinematic car. */
import type { CarState, DriveInput } from '../../src/contracts';
import { CAR_DIMS, TOP_SPEED, brakingDecelLimit, createCarState, lateralGripLimit, LIVERIES } from '../../src/contracts';
import type { Track } from '../../src/track/track';
import { MAX_STEER_ANGLE } from '../../src/race/ai';

export function makeCar(id: number, isPlayer = false): CarState {
  return createCarState(id, LIVERIES[id % LIVERIES.length], isPlayer, 0, 0, 0);
}

/** Puts a car at distance s (wraps) and lateral offset lat, facing the race direction at `speed`. */
export function placeAt(car: CarState, track: Track, s: number, lat = 0, speed = 20, reverse = false): void {
  const L = track.length;
  const sw = ((s % L) + L) % L;
  const p = track.pointAt(sw);
  car.x = p.x + p.nx * lat;
  car.z = p.z + p.nz * lat;
  car.heading = Math.atan2(p.tx, p.tz) + (reverse ? Math.PI : 0);
  const dir = reverse ? -1 : 1;
  car.vx = p.tx * speed * dir;
  car.vz = p.tz * speed * dir;
  car.speed = speed;
  car.trackS = sw;
  car.trackLat = lat;
  car.trackIndex = Math.round(sw / (L / track.samples.length)) % track.samples.length;
}

export function placeOnGrid(car: CarState, track: Track, slot: number): void {
  const g = track.grid[slot];
  car.x = g.x; car.z = g.z; car.heading = g.heading;
  car.vx = 0; car.vz = 0; car.speed = 0;
  const pr = track.project(g.x, g.z);
  car.trackIndex = pr.index; car.trackS = pr.s; car.trackLat = pr.lat;
}

/**
 * Kinematic bicycle: steer -> wheel angle MAX_STEER_ANGLE, yaw rate capped so lateral accel never
 * exceeds lateralGripLimit; throttle up to 12 m/s^2 fading to 0 at TOP_SPEED; brake = brakingDecelLimit.
 * Brake at a standstill reverses slowly, like src/kit/vehicle/handling.
 */
export function kinematicStep(car: CarState, input: DriveInput, dt: number, track: Track): void {
  car.steer += (input.steer - car.steer) * Math.min(1, 12 * dt);
  car.throttle = input.throttle;
  car.brake = input.brake;
  let v = car.speed;
  let a = input.throttle * 12 * Math.max(0, 1 - (Math.max(0, v) / TOP_SPEED) ** 2) - 0.0004 * v * Math.abs(v);
  if (v > 0.05) a -= input.brake * brakingDecelLimit(v);
  else a -= input.brake * 6; // reverse
  const vNew = v + a * dt;
  v = v > 0.05 && vNew < 0 && input.brake > 0 ? 0 : Math.max(-8, vNew);
  let yaw = (v * Math.tan(car.steer * MAX_STEER_ANGLE)) / CAR_DIMS.wheelbase;
  const latMax = lateralGripLimit(Math.abs(v));
  if (Math.abs(v * yaw) > latMax) yaw = (Math.sign(yaw) * latMax) / Math.max(0.1, Math.abs(v));
  car.heading += yaw * dt;
  car.accel = (v - car.speed) / dt;
  car.speed = v;
  car.yawRate = yaw;
  car.latAccel = v * yaw;
  car.vx = Math.sin(car.heading) * v;
  car.vz = Math.cos(car.heading) * v;
  car.x += car.vx * dt;
  car.z += car.vz * dt;
  const pr = track.project(car.x, car.z, car.trackIndex);
  car.trackIndex = pr.index; car.trackS = pr.s; car.trackLat = pr.lat;
  const edge = track.halfWidth + track.kerbWidth;
  car.offTrack = Math.abs(pr.lat) > edge;
  car.surface = Math.abs(pr.lat) <= track.halfWidth ? 'road' : car.offTrack ? 'grass' : 'kerb';
  car.impact = 0;
}
