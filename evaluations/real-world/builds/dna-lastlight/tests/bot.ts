import { findPath, smoothPath } from '../src/kit/nav.js';
import { cellCenter, cellOf, nearestOpen } from '../src/layout.js';
import type { Sim, SimInput } from '../src/sim.js';
import { TUNING } from '../src/tuning.js';

/**
 * A scripted player that walks the shortest route to the nearest unlit lantern and lights it.
 * It never looks back at the zombie, so it shows what a careless player gets.
 */
export function lanternBot(sim: Sim): () => SimInput {
  let route: { x: number; z: number }[] = [], target = -1, age = 0;
  return () => {
    const l = sim.layout, p = sim.player;
    const near = sim.nearestUnlit();
    if (near >= 0) return { moveX: 0, moveY: 0, jump: false, use: sim.rootTicks === 0, cameraYaw: p.facing };
    let best = -1, bestD = Infinity;
    l.lanterns.forEach((q, i) => {
      if (sim.lit[i]) return;
      const d = Math.hypot(q.x - p.x, q.z - p.z);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best < 0) return { moveX: 0, moveY: 0, jump: false, use: false, cameraYaw: 0 };
    if (best !== target || route.length === 0 || ++age > 90) {
      target = best;
      age = 0;
      const q = l.lanterns[best]!;
      const a = nearestOpen(l.nav, cellOf(l.half, p.x, p.z)), b = nearestOpen(l.nav, cellOf(l.half, q.x, q.z), 6);
      const found = a && b ? findPath(l.nav, a, b) : null;
      route = found ? smoothPath(l.nav, found.cells).map((c) => cellCenter(l.half, c)) : [];
      route.push({ x: q.x, z: q.z });
    }
    while (route.length > 1 && Math.hypot(route[0]!.x - p.x, route[0]!.z - p.z) < 0.7) route.shift();
    const w = route[0]!;
    const close = Math.hypot(w.x - p.x, w.z - p.z) < TUNING.use.range * 0.6 && route.length === 1;
    return { moveX: 0, moveY: close ? 0 : 1, jump: false, use: false, cameraYaw: Math.atan2(w.x - p.x, w.z - p.z) };
  };
}
