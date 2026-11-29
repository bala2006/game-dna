// 2D (XZ plane) colliders. Every collider is treated as infinitely tall: the
// player cannot jump over buildings, trees or the car.
//
// Rotation convention matches three.js `object.rotation.y = rot`:
//   world = (lx*cos + lz*sin, -lx*sin + lz*cos)

export interface BoxCollider {
  kind: 'box';
  x: number;
  z: number;
  hx: number; // half extent along local x
  hz: number; // half extent along local z
  rot: number;
  tag: string;
}

export interface CircleCollider {
  kind: 'circle';
  x: number;
  z: number;
  r: number;
  tag: string;
}

export type Collider = BoxCollider | CircleCollider;

export function toWorld(lx: number, lz: number, rot: number): { x: number; z: number } {
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  return { x: lx * c + lz * s, z: -lx * s + lz * c };
}

export function toLocal(wx: number, wz: number, rot: number): { x: number; z: number } {
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  return { x: wx * c - wz * s, z: wx * s + wz * c };
}

function boundRadius(c: Collider): number {
  return c.kind === 'circle' ? c.r : Math.hypot(c.hx, c.hz);
}

/** Signed-ish distance from a point to a collider surface (negative inside a box is clamped to <= 0). */
export function distanceTo(c: Collider, x: number, z: number): number {
  if (c.kind === 'circle') return Math.hypot(x - c.x, z - c.z) - c.r;
  const l = toLocal(x - c.x, z - c.z, c.rot);
  const dx = Math.abs(l.x) - c.hx;
  const dz = Math.abs(l.z) - c.hz;
  const ox = Math.max(dx, 0);
  const oz = Math.max(dz, 0);
  return Math.hypot(ox, oz) + Math.min(Math.max(dx, dz), 0);
}

/** Push a circle of radius r out of a single collider. Returns the corrected position or null if no overlap. */
function pushOut(c: Collider, x: number, z: number, r: number): { x: number; z: number } | null {
  if (c.kind === 'circle') {
    const dx = x - c.x;
    const dz = z - c.z;
    const d = Math.hypot(dx, dz);
    const min = c.r + r;
    if (d >= min) return null;
    if (d < 1e-9) return { x: c.x + min, z };
    const k = min / d;
    return { x: c.x + dx * k, z: c.z + dz * k };
  }
  const l = toLocal(x - c.x, z - c.z, c.rot);
  const cx = Math.max(-c.hx, Math.min(c.hx, l.x));
  const cz = Math.max(-c.hz, Math.min(c.hz, l.z));
  let dx = l.x - cx;
  let dz = l.z - cz;
  const d2 = dx * dx + dz * dz;
  if (d2 >= r * r) return null;
  let nx: number;
  let nz: number;
  if (d2 > 1e-12) {
    const d = Math.sqrt(d2);
    nx = cx + (dx / d) * r;
    nz = cz + (dz / d) * r;
  } else {
    // Centre is inside the box: leave along the axis of least penetration.
    const px = c.hx - Math.abs(l.x);
    const pz = c.hz - Math.abs(l.z);
    if (px < pz) {
      nx = Math.sign(l.x || 1) * (c.hx + r);
      nz = l.z;
    } else {
      nx = l.x;
      nz = Math.sign(l.z || 1) * (c.hz + r);
    }
  }
  dx = nx;
  dz = nz;
  const w = toWorld(dx, dz, c.rot);
  return { x: c.x + w.x, z: c.z + w.z };
}

/** Resolve a circle against all colliders (a few relaxation passes). */
export function resolveCircle(
  colliders: readonly Collider[],
  x: number,
  z: number,
  r: number,
): { x: number; z: number; hit: boolean } {
  let hit = false;
  for (let pass = 0; pass < 4; pass++) {
    let moved = false;
    for (const c of colliders) {
      const br = boundRadius(c) + r;
      const ddx = x - c.x;
      const ddz = z - c.z;
      if (ddx * ddx + ddz * ddz > br * br) continue;
      const p = pushOut(c, x, z, r);
      if (p) {
        x = p.x;
        z = p.z;
        moved = true;
        hit = true;
      }
    }
    if (!moved) break;
  }
  return { x, z, hit };
}

/** True if a circle of radius r at (x, z) overlaps any collider. */
export function circleBlocked(colliders: readonly Collider[], x: number, z: number, r: number): boolean {
  for (const c of colliders) {
    if (distanceTo(c, x, z) < r) return true;
  }
  return false;
}

/**
 * How far along the segment (ax,az)->(bx,bz) a circle of radius r can travel
 * before touching a collider. Returns a fraction in [0, 1]. Used for the
 * third-person camera so it does not go through walls.
 */
export function clearFraction(
  colliders: readonly Collider[],
  ax: number,
  az: number,
  bx: number,
  bz: number,
  r: number,
): number {
  const len = Math.hypot(bx - ax, bz - az);
  if (len < 1e-6) return 1;
  const steps = Math.max(2, Math.ceil(len / 0.05));
  const near = colliders.filter((c) => {
    const br = boundRadius(c) + r + len;
    return Math.hypot(c.x - ax, c.z - az) < br;
  });
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    if (circleBlocked(near, ax + (bx - ax) * t, az + (bz - az) * t, r)) return (i - 1) / steps;
  }
  return 1;
}
