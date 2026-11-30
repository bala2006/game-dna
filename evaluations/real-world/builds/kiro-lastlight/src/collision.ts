// Circle-vs-oriented-rectangle collision on the ground plane.
// Houses are the only solid obstacles: neither the player nor the zombie
// may walk through them. The player and zombie are modelled as circles of a
// fixed radius standing on the XZ plane.

import type { Bounds, House } from './types';

export interface Vec2Mut {
  x: number;
  z: number;
}

/**
 * Transform a world point into a house's local frame (house centred at the
 * origin, axes aligned with the footprint). Mirrors three.js `rotation.y`.
 */
export function worldToLocal(
  wx: number,
  wz: number,
  house: { x: number; z: number; rot: number },
): { lx: number; lz: number } {
  const dx = wx - house.x;
  const dz = wz - house.z;
  const c = Math.cos(house.rot);
  const s = Math.sin(house.rot);
  // Inverse of three.js Ry(rot): local = Ry(-rot) * world-offset.
  return { lx: c * dx - s * dz, lz: s * dx + c * dz };
}

/** Transform a local-frame point back into world coordinates. */
export function localToWorld(
  lx: number,
  lz: number,
  house: { x: number; z: number; rot: number },
): { x: number; z: number } {
  const c = Math.cos(house.rot);
  const s = Math.sin(house.rot);
  return { x: house.x + c * lx + s * lz, z: house.z - s * lx + c * lz };
}

/** Is the world point strictly inside the footprint (optionally padded)? */
export function pointInHouse(
  wx: number,
  wz: number,
  house: House,
  pad = 0,
): boolean {
  const { lx, lz } = worldToLocal(wx, wz, house);
  return Math.abs(lx) <= house.w / 2 + pad && Math.abs(lz) <= house.d / 2 + pad;
}

/**
 * Resolve a circle against a single axis-aligned box centred at the origin.
 * Returns the corrected centre and whether a correction happened.
 */
function resolveCircleBoxLocal(
  lx: number,
  lz: number,
  hw: number,
  hd: number,
  r: number,
): { lx: number; lz: number; hit: boolean } {
  const insideX = lx > -hw && lx < hw;
  const insideZ = lz > -hd && lz < hd;

  if (insideX && insideZ) {
    // Centre is within the box: push out along the least-penetration axis of
    // the box expanded by the circle radius.
    const dRight = hw + r - lx;
    const dLeft = hw + r + lx;
    const dTop = hd + r - lz;
    const dBottom = hd + r + lz;
    const m = Math.min(dRight, dLeft, dTop, dBottom);
    if (m === dRight) return { lx: hw + r, lz, hit: true };
    if (m === dLeft) return { lx: -(hw + r), lz, hit: true };
    if (m === dTop) return { lx, lz: hd + r, hit: true };
    return { lx, lz: -(hd + r), hit: true };
  }

  // Centre is outside the box on at least one axis: use the closest point.
  const qx = Math.max(-hw, Math.min(hw, lx));
  const qz = Math.max(-hd, Math.min(hd, lz));
  const dx = lx - qx;
  const dz = lz - qz;
  const d2 = dx * dx + dz * dz;
  if (d2 >= r * r) return { lx, lz, hit: false };
  const d = Math.sqrt(d2);
  if (d > 1e-9) {
    const f = r / d;
    return { lx: qx + dx * f, lz: qz + dz * f, hit: true };
  }
  // Exactly on an edge: push straight out along the nearer face.
  if (hw - Math.abs(lx) < hd - Math.abs(lz)) {
    return { lx: lx >= 0 ? hw + r : -(hw + r), lz, hit: true };
  }
  return { lx, lz: lz >= 0 ? hd + r : -(hd + r), hit: true };
}

/** Resolve a circle against one house, mutating pos if it penetrates. */
export function resolveAgainstHouse(
  pos: Vec2Mut,
  radius: number,
  house: House,
): boolean {
  const { lx, lz } = worldToLocal(pos.x, pos.z, house);
  const res = resolveCircleBoxLocal(lx, lz, house.w / 2, house.d / 2, radius);
  if (!res.hit) return false;
  const w = localToWorld(res.lx, res.lz, house);
  pos.x = w.x;
  pos.z = w.z;
  return true;
}

/**
 * Resolve a circle against every house. A few passes let the circle settle in
 * concave corners where resolving one wall pushes it into another.
 */
export function resolveAgainstHouses(
  pos: Vec2Mut,
  radius: number,
  houses: House[],
  passes = 3,
): boolean {
  let hitAny = false;
  for (let p = 0; p < passes; p++) {
    let hit = false;
    for (const house of houses) {
      if (resolveAgainstHouse(pos, radius, house)) hit = true;
    }
    hitAny = hitAny || hit;
    if (!hit) break;
  }
  return hitAny;
}

/** Keep a circle inside the rectangular village bounds. */
export function clampToBounds(pos: Vec2Mut, radius: number, b: Bounds): void {
  pos.x = Math.max(b.minX + radius, Math.min(b.maxX - radius, pos.x));
  pos.z = Math.max(b.minZ + radius, Math.min(b.maxZ - radius, pos.z));
}

/** True if a circle of `radius` at `(x, z)` overlaps any house. */
export function circleHitsAnyHouse(
  x: number,
  z: number,
  radius: number,
  houses: House[],
): boolean {
  for (const house of houses) {
    const { lx, lz } = worldToLocal(x, z, house);
    const hw = house.w / 2;
    const hd = house.d / 2;
    const qx = Math.max(-hw, Math.min(hw, lx));
    const qz = Math.max(-hd, Math.min(hd, lz));
    const dx = lx - qx;
    const dz = lz - qz;
    if (dx * dx + dz * dz < radius * radius) return true;
  }
  return false;
}
