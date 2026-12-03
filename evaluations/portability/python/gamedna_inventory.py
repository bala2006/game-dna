"""Python port of inventory/inventory's core operations: add, remove, count, has, room, weight, move, split and
toJSON, following the TypeScript reference step for step.

Not ported: `load` (restoring from JSON with its problem list). No fixture reaches it, so the Python runner does
not cover it; the README says so.
"""

from __future__ import annotations

import math
from typing import Optional

from gamedna_kit import is_integer

EPS = 1e-9


def _whole(n) -> int:
    if n is None or not math.isfinite(n):
        return 0
    return max(0, math.floor(n))


class Inventory:
    def __init__(self, items: list, slot_count: int, max_weight: float):
        if not is_integer(slot_count) or slot_count < 1:
            raise ValueError("slots must be a positive integer")
        self.max_weight = max_weight
        self.defs: dict = {}
        for d in items:
            if d["id"] in self.defs:
                raise ValueError(f'item "{d["id"]}" is declared twice')
            max_stack = d.get("maxStack", 1)
            weight = d.get("weight", 0)
            if not is_integer(max_stack) or max_stack < 1:
                raise ValueError(f'item "{d["id"]}" maxStack must be a positive integer')
            if not (weight >= 0) or not math.isfinite(weight):
                raise ValueError(f'item "{d["id"]}" weight must be finite and >= 0')
            self.defs[d["id"]] = {"maxStack": max_stack, "weight": weight}
        self.slot_count = slot_count
        self.slots: list = [None] * slot_count

    def _def(self, item: str) -> dict:
        if item not in self.defs:
            raise ValueError(f'item "{item}" is not declared')
        return self.defs[item]

    def weight(self) -> float:
        w = 0
        for s in self.slots:
            if s:
                w += s["count"] * self.defs.get(s["item"], {"weight": 0})["weight"]
        return w

    def _by_space(self, item: str, max_stack: int) -> int:
        n = 0
        for s in self.slots:
            if s is None:
                n += max_stack
            elif s["item"] == item:
                n += max_stack - s["count"]
        return n

    def room(self, item: str) -> int:
        d = self._def(item)
        space = self._by_space(item, d["maxStack"])
        if d["weight"] == 0 or self.max_weight == math.inf:
            return space
        return min(space, max(0, math.floor((self.max_weight - self.weight()) / d["weight"] + EPS)))

    def count(self, item: str) -> int:
        return sum(s["count"] for s in self.slots if s and s["item"] == item)

    def has(self, item: str, n: int = 1) -> bool:
        return self.count(item) >= n

    def _valid(self, i) -> bool:
        return is_integer(i) and 0 <= i < self.slot_count

    def add(self, item: str, n: int = 1) -> int:
        d = self._def(item)
        if not is_integer(n) or n < 0:
            raise ValueError(f"add count {n} must be a whole number >= 0")
        want = n
        left = min(want, self.room(item))
        leftover = want - left
        for s in self.slots:
            if left == 0:
                break
            if s and s["item"] == item and s["count"] < d["maxStack"]:
                k = min(left, d["maxStack"] - s["count"])
                s["count"] += k
                left -= k
        for i in range(self.slot_count):
            if left <= 0:
                break
            if self.slots[i] is not None:
                continue
            k = min(left, d["maxStack"])
            self.slots[i] = {"item": item, "count": k}
            left -= k
        return leftover + left

    def remove(self, item: str, n: float = 1) -> int:
        left = math.inf if n == math.inf else _whole(n)
        removed = 0
        for i in range(self.slot_count - 1, -1, -1):
            if left <= 0:
                break
            s = self.slots[i]
            if not s or s["item"] != item:
                continue
            k = min(left, s["count"])
            s["count"] -= k
            left -= k
            removed += k
            if s["count"] == 0:
                self.slots[i] = None
        return removed

    def move(self, src: int, dst: int, n: Optional[int] = None) -> int:
        if not self._valid(src) or not self._valid(dst) or src == dst:
            return 0
        a, b = self.slots[src], self.slots[dst]
        if not a:
            return 0
        k = min(a["count"], a["count"] if n is None else _whole(n))
        if k == 0:
            return 0
        if b is None:
            if k == a["count"]:
                self.slots[dst] = a
                self.slots[src] = None
            else:
                self.slots[dst] = {"item": a["item"], "count": k}
                a["count"] -= k
            return k
        if b["item"] == a["item"]:
            moved = min(k, self._def(a["item"])["maxStack"] - b["count"])
            b["count"] += moved
            a["count"] -= moved
            if a["count"] == 0:
                self.slots[src] = None
            return moved
        if k != a["count"]:
            return 0
        self.slots[dst] = a
        self.slots[src] = b
        return k

    def split(self, src: int, n: int) -> int:
        if not self._valid(src):
            return -1
        a, k = self.slots[src], _whole(n)
        if not a or k == 0 or k >= a["count"]:
            return -1
        if None not in self.slots:
            return -1
        to = self.slots.index(None)
        self.slots[to] = {"item": a["item"], "count": k}
        a["count"] -= k
        return to

    def toJSON(self) -> dict:
        return {"slots": [None if s is None else {"item": s["item"], "count": s["count"]} for s in self.slots]}


def create_inventory(options: dict) -> Inventory:
    return Inventory(options["items"], options["slots"], options.get("maxWeight", math.inf))


PORTS_INVENTORY: dict = {
    "kit/inventory": {"createInventory": create_inventory},
}
