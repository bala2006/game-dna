// Grid A* navigation so the zombie hunts the player through the streets
// instead of walking into walls. The grid marks any cell whose centre sits
// inside a house (padded by the zombie radius) as blocked.

import type { Bounds, House, Vec2 } from './types';
import { worldToLocal } from './collision';

const SQRT2 = Math.SQRT2;

export class NavGrid {
  readonly cell: number;
  readonly cols: number;
  readonly rows: number;
  readonly minX: number;
  readonly minZ: number;
  private readonly blocked: Uint8Array;

  constructor(bounds: Bounds, houses: House[], pad: number, cell = 1) {
    this.cell = cell;
    this.minX = bounds.minX;
    this.minZ = bounds.minZ;
    this.cols = Math.max(1, Math.ceil((bounds.maxX - bounds.minX) / cell));
    this.rows = Math.max(1, Math.ceil((bounds.maxZ - bounds.minZ) / cell));
    this.blocked = new Uint8Array(this.cols * this.rows);
    for (let j = 0; j < this.rows; j++) {
      for (let i = 0; i < this.cols; i++) {
        const { x, z } = this.cellCenter(i, j);
        this.blocked[j * this.cols + i] = this.testBlocked(x, z, houses, pad)
          ? 1
          : 0;
      }
    }
  }

  private testBlocked(x: number, z: number, houses: House[], pad: number): boolean {
    for (const h of houses) {
      const { lx, lz } = worldToLocal(x, z, h);
      if (Math.abs(lx) <= h.w / 2 + pad && Math.abs(lz) <= h.d / 2 + pad) {
        return true;
      }
    }
    return false;
  }

  cellCenter(i: number, j: number): Vec2 {
    return {
      x: this.minX + (i + 0.5) * this.cell,
      z: this.minZ + (j + 0.5) * this.cell,
    };
  }

  toCell(x: number, z: number): { i: number; j: number } {
    const i = Math.floor((x - this.minX) / this.cell);
    const j = Math.floor((z - this.minZ) / this.cell);
    return {
      i: Math.max(0, Math.min(this.cols - 1, i)),
      j: Math.max(0, Math.min(this.rows - 1, j)),
    };
  }

  inRange(i: number, j: number): boolean {
    return i >= 0 && i < this.cols && j >= 0 && j < this.rows;
  }

  isBlocked(i: number, j: number): boolean {
    if (!this.inRange(i, j)) return true;
    return this.blocked[j * this.cols + i] === 1;
  }

  /** Find the nearest free cell to (i, j) by expanding rings (BFS by radius). */
  nearestFree(i: number, j: number): { i: number; j: number } | null {
    if (!this.isBlocked(i, j)) return { i, j };
    const maxR = Math.max(this.cols, this.rows);
    for (let r = 1; r <= maxR; r++) {
      for (let dj = -r; dj <= r; dj++) {
        for (let di = -r; di <= r; di++) {
          if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
          const ni = i + di;
          const nj = j + dj;
          if (this.inRange(ni, nj) && !this.isBlocked(ni, nj)) {
            return { i: ni, j: nj };
          }
        }
      }
    }
    return null;
  }
}

interface HeapNode {
  idx: number;
  f: number;
  order: number;
}

/** Tiny binary min-heap keyed on f, tie-broken by insertion order. */
class MinHeap {
  private data: HeapNode[] = [];

  get size(): number {
    return this.data.length;
  }

  push(node: HeapNode): void {
    const d = this.data;
    d.push(node);
    let i = d.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.less(d[i], d[p])) {
        [d[i], d[p]] = [d[p], d[i]];
        i = p;
      } else break;
    }
  }

  pop(): HeapNode | undefined {
    const d = this.data;
    if (d.length === 0) return undefined;
    const top = d[0];
    const last = d.pop() as HeapNode;
    if (d.length > 0) {
      d[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let s = i;
        if (l < d.length && this.less(d[l], d[s])) s = l;
        if (r < d.length && this.less(d[r], d[s])) s = r;
        if (s === i) break;
        [d[i], d[s]] = [d[s], d[i]];
        i = s;
      }
    }
    return top;
  }

  private less(a: HeapNode, b: HeapNode): boolean {
    if (a.f !== b.f) return a.f < b.f;
    return a.order < b.order;
  }
}

const NEIGHBORS: Array<[number, number, number]> = [
  [1, 0, 1],
  [-1, 0, 1],
  [0, 1, 1],
  [0, -1, 1],
  [1, 1, SQRT2],
  [1, -1, SQRT2],
  [-1, 1, SQRT2],
  [-1, -1, SQRT2],
];

function octile(ai: number, aj: number, bi: number, bj: number): number {
  const dx = Math.abs(ai - bi);
  const dy = Math.abs(aj - bj);
  return dx + dy + (SQRT2 - 2) * Math.min(dx, dy);
}

/**
 * A* from a world start to a world goal. Returns waypoint centres (excluding
 * the start cell) or null if unreachable. Start/goal snap to the nearest free
 * cell so a point grazing a wall still produces a path.
 */
export function findPath(
  grid: NavGrid,
  sx: number,
  sz: number,
  gx: number,
  gz: number,
): Vec2[] | null {
  const startCell = grid.nearestFree(...cellTuple(grid, sx, sz));
  const goalCell = grid.nearestFree(...cellTuple(grid, gx, gz));
  if (!startCell || !goalCell) return null;

  const { cols } = grid;
  const startIdx = startCell.j * cols + startCell.i;
  const goalIdx = goalCell.j * cols + goalCell.i;
  if (startIdx === goalIdx) return [grid.cellCenter(goalCell.i, goalCell.j)];

  const gScore = new Map<number, number>();
  const cameFrom = new Map<number, number>();
  const open = new MinHeap();
  let order = 0;
  gScore.set(startIdx, 0);
  open.push({
    idx: startIdx,
    f: octile(startCell.i, startCell.j, goalCell.i, goalCell.j),
    order: order++,
  });

  while (open.size > 0) {
    const cur = open.pop() as HeapNode;
    if (cur.idx === goalIdx) {
      return reconstruct(grid, cameFrom, goalIdx);
    }
    const ci = cur.idx % cols;
    const cj = Math.floor(cur.idx / cols);
    const curG = gScore.get(cur.idx) ?? Infinity;

    for (const [di, dj, cost] of NEIGHBORS) {
      const ni = ci + di;
      const nj = cj + dj;
      if (grid.isBlocked(ni, nj)) continue;
      // No diagonal corner cutting through two blocked orthogonal cells.
      if (di !== 0 && dj !== 0) {
        if (grid.isBlocked(ci + di, cj) || grid.isBlocked(ci, cj + dj)) continue;
      }
      const nIdx = nj * cols + ni;
      const tentative = curG + cost;
      if (tentative < (gScore.get(nIdx) ?? Infinity)) {
        cameFrom.set(nIdx, cur.idx);
        gScore.set(nIdx, tentative);
        open.push({
          idx: nIdx,
          f: tentative + octile(ni, nj, goalCell.i, goalCell.j),
          order: order++,
        });
      }
    }
  }
  return null;
}

function cellTuple(grid: NavGrid, x: number, z: number): [number, number] {
  const c = grid.toCell(x, z);
  return [c.i, c.j];
}

function reconstruct(
  grid: NavGrid,
  cameFrom: Map<number, number>,
  goalIdx: number,
): Vec2[] {
  const { cols } = grid;
  const path: Vec2[] = [];
  let cur: number | undefined = goalIdx;
  while (cur !== undefined) {
    const i = cur % cols;
    const j = Math.floor(cur / cols);
    path.push(grid.cellCenter(i, j));
    cur = cameFrom.get(cur);
  }
  path.reverse();
  // Drop the start cell; callers steer toward the next waypoint.
  path.shift();
  return path;
}
