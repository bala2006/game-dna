// Player movement at human scale: 1.75 m tall, 0.3 m radius, walks 1.6 m/s,
// runs 4.5 m/s, jumps about 0.6 m.

import { resolveCircle } from './collision';
import type { InputFrame } from './input';
import type { PhysicsWorld } from './world';

export const PLAYER = {
  radius: 0.3,
  height: 1.75,
  eye: 1.62,
  walk: 1.6,
  run: 4.5,
  jumpSpeed: 3.4,
  gravity: 9.81,
  groundAccel: 14,
  airAccel: 2.5,
} as const;

export type View = 'third' | 'first';

export interface Player {
  x: number;
  y: number; // feet
  z: number;
  vx: number;
  vy: number;
  vz: number;
  yaw: number; // forward = (sin yaw, cos yaw)
  pitch: number; // positive looks down
  onGround: boolean;
  speed: number; // measured horizontal speed, m/s
  stride: number; // walk-cycle phase for animation
}

export function createPlayer(world: PhysicsWorld, x: number, z: number, yaw: number): Player {
  return {
    x,
    y: world.groundHeight(x, z),
    z,
    vx: 0,
    vy: 0,
    vz: 0,
    yaw,
    pitch: 0.12,
    onGround: true,
    speed: 0,
    stride: 0,
  };
}

export function placePlayer(p: Player, world: PhysicsWorld, x: number, z: number, yaw: number): void {
  p.x = x;
  p.z = z;
  p.y = world.groundHeight(x, z);
  p.vx = p.vy = p.vz = 0;
  p.yaw = yaw;
  p.pitch = 0.12;
  p.onGround = true;
  p.speed = 0;
}

export function forwardOf(yaw: number): { x: number; z: number } {
  return { x: Math.sin(yaw), z: Math.cos(yaw) };
}

export function applyLook(p: Player, f: InputFrame, view: View): void {
  p.yaw -= f.lookX;
  p.yaw = Math.atan2(Math.sin(p.yaw), Math.cos(p.yaw));
  const max = view === 'first' ? 1.35 : 1.05;
  const min = view === 'first' ? -1.35 : -0.6;
  p.pitch = Math.max(min, Math.min(max, p.pitch + f.lookY));
}

export function stepPlayer(p: Player, f: InputFrame, dt: number, world: PhysicsWorld): void {
  dt = Math.min(dt, 0.1);
  const fw = forwardOf(p.yaw);
  const right = { x: -fw.z, z: fw.x };
  let mx = fw.x * f.moveY + right.x * f.moveX;
  let mz = fw.z * f.moveY + right.z * f.moveX;
  const ml = Math.hypot(mx, mz);
  if (ml > 1) {
    mx /= ml;
    mz /= ml;
  }
  const top = f.run ? PLAYER.run : PLAYER.walk;
  const tx = mx * top;
  const tz = mz * top;
  const k = Math.min(1, (p.onGround ? PLAYER.groundAccel : PLAYER.airAccel) * dt);
  p.vx += (tx - p.vx) * k;
  p.vz += (tz - p.vz) * k;

  if (f.jump && p.onGround) {
    p.vy = PLAYER.jumpSpeed;
    p.onGround = false;
  }

  const x0 = p.x;
  const z0 = p.z;
  const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
  const sdt = dt / steps;
  for (let s = 0; s < steps; s++) {
    let nx = p.x + p.vx * sdt;
    let nz = p.z + p.vz * sdt;
    const r = resolveCircle(world.colliders, nx, nz, PLAYER.radius);
    nx = Math.max(-world.limit, Math.min(world.limit, r.x));
    nz = Math.max(-world.limit, Math.min(world.limit, r.z));
    p.x = nx;
    p.z = nz;

    p.vy -= PLAYER.gravity * sdt;
    p.y += p.vy * sdt;
    const g = world.groundHeight(p.x, p.z);
    if (p.y <= g) {
      p.y = g;
      p.vy = 0;
      p.onGround = true;
    } else if (p.onGround && p.vy <= 0 && p.y - g < 0.35) {
      // Stick to the ground when walking downhill.
      p.y = g;
      p.vy = 0;
    } else {
      p.onGround = false;
    }
  }
  // Remove velocity that went into walls so we don't keep pushing.
  const ax = (p.x - x0) / dt;
  const az = (p.z - z0) / dt;
  if (Math.hypot(ax, az) < Math.hypot(p.vx, p.vz) - 0.01) {
    p.vx = ax;
    p.vz = az;
  }
  p.speed = Math.hypot(ax, az);
  if (p.onGround) p.stride += p.speed * dt * 1.25; // ~1.6 m per full walk cycle
}
