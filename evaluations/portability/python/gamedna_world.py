"""Python port of world/world's path tools: a bounding-volume index for nearest-point queries on a polyline, and
path frames (tangents, arc length and offsets). Traversal order and tie-breaking follow the TypeScript reference,
so the index returned for a tie is the same in both languages.
"""

from __future__ import annotations

import math
from typing import Optional

from gamedna_kit import clamp

LEAF = 8


class PathIndex:
    def __init__(self, points: list, closed: bool = True):
        n = max(0, len(points) if closed else len(points) - 1)
        self.ax = [0.0] * n
        self.az = [0.0] * n
        self.bx = [0.0] * n
        self.bz = [0.0] * n
        for i in range(n):
            a = points[i]
            b = points[(i + 1) % len(points)]
            self.ax[i], self.az[i], self.bx[i], self.bz[i] = a["x"], a["z"], b["x"], b["z"]
        self.box: list = []
        self.frm: list = []
        self.to: list = []
        self.left: list = []
        self.right: list = []
        self._build(0, n)

    def _build(self, lo: int, hi: int) -> int:
        node = len(self.frm)
        for lst in (self.frm, self.to, self.left, self.right):
            lst.append(0)
        self.box.extend([0.0, 0.0, 0.0, 0.0])
        x0, z0, x1, z1 = math.inf, math.inf, -math.inf, -math.inf
        for i in range(lo, hi):
            x0 = min(x0, self.ax[i], self.bx[i])
            x1 = max(x1, self.ax[i], self.bx[i])
            z0 = min(z0, self.az[i], self.bz[i])
            z1 = max(z1, self.az[i], self.bz[i])
        self.box[4 * node:4 * node + 4] = [x0, z0, x1, z1]
        self.frm[node] = lo
        self.to[node] = hi
        if hi - lo <= LEAF:
            self.left[node] = -1
            return node
        mid = (lo + hi) >> 1
        self.left[node] = self._build(lo, mid)
        self.right[node] = self._build(mid, hi)
        return node

    def _gap(self, node: int, x: float, z: float) -> float:
        b = self.box
        return math.hypot(
            max(b[4 * node] - x, 0, x - b[4 * node + 2]),
            max(b[4 * node + 1] - z, 0, z - b[4 * node + 3]),
        )

    def nearest(self, x: float, z: float) -> dict:
        distance, index, t = math.inf, 0, 0.0
        stack = [0]
        while stack:
            node = stack.pop()
            if self._gap(node, x, z) > distance + 1e-9:
                continue
            if self.left[node] < 0:
                for i in range(self.frm[node], self.to[node]):
                    dx = self.bx[i] - self.ax[i]
                    dz = self.bz[i] - self.az[i]
                    len2 = dx * dx + dz * dz or 1
                    u = clamp(((x - self.ax[i]) * dx + (z - self.az[i]) * dz) / len2, 0, 1)
                    d = math.hypot(self.ax[i] + dx * u - x, self.az[i] + dz * u - z)
                    if d < distance or (d == distance and i < index):
                        distance, index, t = d, i, u
            else:
                left, right = self.left[node], self.right[node]
                if self._gap(left, x, z) <= self._gap(right, x, z):
                    stack.append(right)
                    stack.append(left)
                else:
                    stack.append(left)
                    stack.append(right)
        return {"distance": distance, "index": index, "t": t}


def create_path_index(points: list, options: Optional[dict] = None) -> PathIndex:
    return PathIndex(points, (options or {}).get("closed", True))


def path_frames(points: list, options: Optional[dict] = None) -> dict:
    closed = (options or {}).get("closed", True)
    n = len(points)
    if n < 2:
        raise ValueError("pathFrames needs at least two points")

    def pt(i: int) -> dict:
        return points[(i + n) % n] if closed else points[clamp(i, 0, n - 1)]

    tangents = []
    for i in range(n):
        a, b = pt(i - 1), pt(i + 1)
        dx, dz = b["x"] - a["x"], b["z"] - a["z"]
        length = math.hypot(dx, dz) or 1
        tangents.append({"x": dx / length, "z": dz / length})
    distance = [0.0]
    for i in range(1, n):
        distance.append(distance[i - 1] + math.hypot(pt(i)["x"] - pt(i - 1)["x"], pt(i)["z"] - pt(i - 1)["z"]))
    total = distance[n - 1] + (math.hypot(pt(0)["x"] - pt(n - 1)["x"], pt(0)["z"] - pt(n - 1)["z"]) if closed else 0)

    def offset(i: int, side: float) -> dict:
        p = pt(i)
        t = tangents[(i + n) % n] if closed else tangents[clamp(i, 0, n - 1)]
        return {"x": p["x"] - t["z"] * side, "z": p["z"] + t["x"] * side}

    def at(s: float, side: float = 0) -> dict:
        d = ((s % total) + total) % total if closed else clamp(s, 0, total)
        lo, hi = 0, n - 1
        while lo < hi:
            mid = (lo + hi + 1) >> 1
            if distance[mid] <= d:
                lo = mid
            else:
                hi = mid - 1
        nxt = (lo + 1) % n if closed else min(lo + 1, n - 1)
        seg_len = (distance[lo + 1] if lo + 1 < n else total) - distance[lo] or 1
        f = clamp((d - distance[lo]) / seg_len, 0, 1)
        a, b = offset(lo, side), offset(nxt, side)
        return {"x": a["x"] + (b["x"] - a["x"]) * f, "z": a["z"] + (b["z"] - a["z"]) * f,
                "tangent": tangents[lo], "index": lo}

    return {"points": points, "tangents": tangents, "distance": distance, "total": total,
            "closed": closed, "count": n, "offset": offset, "at": at}


PORTS_WORLD: dict = {
    "kit/world": {"createPathIndex": create_path_index, "pathFrames": path_frames},
}
