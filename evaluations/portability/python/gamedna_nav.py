"""Python port of navigation/nav: grid creation, A* over an octile or other heuristic, and line of sight.

The search follows the TypeScript reference exactly: the same binary heap with the same tie-breaking (lower
f, then lower h, then lower index), so equal-cost routes come out in the same order in both languages.
"""

from __future__ import annotations

import math
from typing import Optional

from gamedna_kit import is_integer

SQRT2 = math.sqrt(2)
DX = [1, -1, 0, 0, 1, -1, 1, -1]
DY = [0, 0, 1, -1, 1, 1, -1, -1]


def _check_cost(c: float) -> float:
    if not (c == 0 or (c >= 1 and math.isfinite(c))):
        raise ValueError(f"cell cost {c} must be 0 (blocked) or a finite number >= 1")
    return c


def create_grid(width: int, height: int, cost=1) -> dict:
    if not (is_integer(width) and is_integer(height) and width >= 1 and height >= 1):
        raise ValueError("grid size must be positive integers")
    data = [0.0] * (width * height)
    for y in range(height):
        for x in range(width):
            data[y * width + x] = _check_cost(cost if isinstance(cost, (int, float)) else cost(x, y))
    return {"width": width, "height": height, "cost": data}


def in_bounds(g: dict, x: int, y: int) -> bool:
    return 0 <= x < g["width"] and 0 <= y < g["height"] and is_integer(x) and is_integer(y)


def is_walkable(g: dict, x: int, y: int) -> bool:
    return in_bounds(g, x, y) and g["cost"][y * g["width"] + x] > 0


def _open(g: dict, x: int, y: int) -> bool:
    return 0 <= x < g["width"] and 0 <= y < g["height"] and g["cost"][y * g["width"] + x] > 0


def set_cost(g: dict, x: int, y: int, cost: float) -> None:
    if not in_bounds(g, x, y):
        raise ValueError(f"cell {x},{y} is off the grid")
    g["cost"][y * g["width"] + x] = _check_cost(cost)


def _heuristic(name, dx: float, dy: float) -> float:
    if name == "octile":
        return dx + dy + (SQRT2 - 2) * min(dx, dy)
    if name == "manhattan":
        return dx + dy
    if name == "euclidean":
        return math.hypot(dx, dy)
    if name == "chebyshev":
        return max(dx, dy)
    raise ValueError(f"unknown heuristic {name}")


class _IndexHeap:
    def __init__(self, n: int, f: list, h: Optional[list]):
        self.items = [0] * n
        self.pos = [0] * n
        self.size = 0
        self.f = f
        self.h = h

    def _less(self, a: int, b: int) -> bool:
        fa, fb = self.f[a], self.f[b]
        if fa != fb:
            return fa < fb
        ha = self.h[a] if self.h else 0
        hb = self.h[b] if self.h else 0
        return ha < hb if ha != hb else a < b

    def _place(self, i: int, at: int) -> None:
        self.items[at] = i
        self.pos[i] = at

    def _up(self, at: int) -> None:
        i = self.items[at]
        while at > 0:
            parent = (at - 1) >> 1
            p = self.items[parent]
            if not self._less(i, p):
                break
            self._place(p, at)
            at = parent
        self._place(i, at)

    def _down(self, at: int) -> None:
        i = self.items[at]
        n = self.size
        while True:
            left = 2 * at + 1
            if left >= n:
                break
            right = left + 1
            c = right if (right < n and self._less(self.items[right], self.items[left])) else left
            ci = self.items[c]
            if not self._less(ci, i):
                break
            self._place(ci, at)
            at = c
        self._place(i, at)

    def push(self, i: int) -> None:
        self._place(i, self.size)
        self.size += 1
        self._up(self.size - 1)

    def decrease(self, i: int) -> None:
        self._up(self.pos[i])

    def pop(self) -> int:
        top = self.items[0]
        self.size -= 1
        last = self.items[self.size]
        if self.size > 0:
            self._place(last, 0)
            self._down(0)
        return top


def _corner_ok(g: dict, x: int, y: int, dx: int, dy: int, cut_corners: bool) -> bool:
    a = _open(g, x + dx, y)
    b = _open(g, x, y + dy)
    return a or b if cut_corners else a and b


def find_path(grid: dict, start: dict, goal: dict, options: Optional[dict] = None) -> Optional[dict]:
    o = options or {}
    diagonal = o.get("diagonal", True)
    cut_corners = o.get("cutCorners", False)
    max_expansions = o.get("maxExpansions", math.inf)
    heuristic = o.get("heuristic", "octile" if diagonal else "manhattan")
    if diagonal and heuristic == "manhattan":
        raise ValueError("heuristic 'manhattan' overestimates diagonal steps; use 'octile' or set diagonal: false")
    if not is_walkable(grid, start["x"], start["y"]) or not is_walkable(grid, goal["x"], goal["y"]):
        return None
    w = grid["width"]
    cost = grid["cost"]
    n = grid["width"] * grid["height"]
    seen = [False] * n
    closed = [False] * n
    g = [0.0] * n
    f = [0.0] * n
    h = [0.0] * n
    parent = [-1] * n
    heap = _IndexHeap(n, f, h)
    si = start["y"] * w + start["x"]
    gi = goal["y"] * w + goal["x"]
    dirs = 8 if diagonal else 4
    seen[si] = True
    g[si] = 0.0
    parent[si] = -1
    h[si] = _heuristic(heuristic, abs(goal["x"] - start["x"]), abs(goal["y"] - start["y"]))
    f[si] = h[si]
    heap.push(si)
    expanded = 0
    while heap.size > 0:
        cur = heap.pop()
        if cur == gi:
            cells = []
            i = gi
            while i != -1:
                cells.append({"x": i % w, "y": (i - (i % w)) // w})
                i = parent[i]
            cells.reverse()
            return {"cells": cells, "cost": g[gi], "expanded": expanded}
        closed[cur] = True
        expanded += 1
        if expanded > max_expansions:
            return None
        cx = cur % w
        cy = (cur - cx) // w
        gc = g[cur]
        for k in range(dirs):
            dx, dy = DX[k], DY[k]
            nx, ny = cx + dx, cy + dy
            if not _open(grid, nx, ny):
                continue
            ni = ny * w + nx
            if closed[ni] or (k >= 4 and not _corner_ok(grid, cx, cy, dx, dy, cut_corners)):
                continue
            ng = gc + (cost[ni] if k < 4 else cost[ni] * SQRT2)
            if not seen[ni]:
                seen[ni] = True
                g[ni] = ng
                parent[ni] = cur
                h[ni] = _heuristic(heuristic, abs(goal["x"] - nx), abs(goal["y"] - ny))
                f[ni] = ng + h[ni]
                heap.push(ni)
            elif ng < g[ni]:
                g[ni] = ng
                parent[ni] = cur
                f[ni] = ng + h[ni]
                heap.decrease(ni)
    return None


def los_clear(grid: dict, a: dict, b: dict, options: Optional[dict] = None) -> bool:
    cut_corners = (options or {}).get("cutCorners", False)
    x, y = a["x"], a["y"]
    if not is_walkable(grid, x, y):
        return False
    nx, ny = abs(b["x"] - a["x"]), abs(b["y"] - a["y"])
    sx = (b["x"] > a["x"]) - (b["x"] < a["x"])
    sy = (b["y"] > a["y"]) - (b["y"] < a["y"])
    ix = iy = 0
    while ix < nx or iy < ny:
        decision = (1 + 2 * ix) * ny - (1 + 2 * iy) * nx
        if decision == 0:
            if not _corner_ok(grid, x, y, sx, sy, cut_corners):
                return False
            x += sx
            y += sy
            ix += 1
            iy += 1
        elif decision < 0:
            x += sx
            ix += 1
        else:
            y += sy
            iy += 1
        if not _open(grid, x, y):
            return False
    return True


PORTS_NAV: dict = {
    "kit/nav": {"createGrid": create_grid, "setCost": set_cost, "findPath": find_path, "losClear": los_clear},
}
