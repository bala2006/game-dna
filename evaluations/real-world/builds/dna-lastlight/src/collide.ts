/** Circle bodies against the village's solid boxes and circles, on the XZ plane. Pure. */
import { circleVsCircle, pushCircleOutOfBox, type PointXZ, type Vec2 } from './kit/collision.js';
import type { Layout } from './layout.js';

const scratch: PointXZ = { x: 0, z: 0 };
const scratch2: Vec2 = { x: 0, y: 0 };

/**
 * Moves the circle centre `p` (radius `r`) out of every house, the car, the well, tree trunks and
 * lantern posts, and keeps it inside the fence. Two passes settle corners where two shapes meet.
 */
export function resolveCircle(layout: Layout, p: PointXZ, r: number): void {
  for (let pass = 0; pass < 2; pass++) {
    let moved = false;
    for (const b of layout.boxes) {
      if (Math.abs(p.x - b.x) > b.hx + b.hz + r || Math.abs(p.z - b.z) > b.hx + b.hz + r) continue;
      if (pushCircleOutOfBox(p.x, p.z, r, b, scratch)) { p.x = scratch.x; p.z = scratch.z; moved = true; }
    }
    for (const c of layout.circles) {
      if (Math.abs(p.x - c.x) > c.r + r || Math.abs(p.z - c.z) > c.r + r) continue;
      if (circleVsCircle(p.x, p.z, r, c.x, c.z, c.r, scratch2)) { p.x = scratch2.x; p.z = scratch2.y; moved = true; }
    }
    const lim = layout.half - r;
    if (p.x > lim) { p.x = lim; moved = true; } else if (p.x < -lim) { p.x = -lim; moved = true; }
    if (p.z > lim) { p.z = lim; moved = true; } else if (p.z < -lim) { p.z = -lim; moved = true; }
    if (!moved) break;
  }
}
