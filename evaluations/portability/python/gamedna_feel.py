"""Python ports of kit/budget (frameBudgetMs), kit/collision (AABB and ray tests) and kit/feedback (easings,
hit stop, flashes and tweens), checked against the same fixtures as the TypeScript reference.
"""

from __future__ import annotations

import math
from typing import Callable, Optional

from gamedna_kit import clamp

SNAP = 1e-9


# --- core/budget ------------------------------------------------------------------------------------------


def frame_budget_ms(perf: dict) -> float:
    return 1000 / perf["targetFps"]


# --- physics/collision ------------------------------------------------------------------------------------


def aabb_overlap(a: dict, b: dict) -> bool:
    return a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"] and a["y"] < b["y"] + b["h"] and a["y"] + a["h"] > b["y"]


def ray_vs_aabb(ox: float, oy: float, dx: float, dy: float, b: dict, max_dist: float = math.inf) -> float:
    length = math.hypot(dx, dy)
    if length == 0:
        return 0 if (b["x"] <= ox <= b["x"] + b["w"] and b["y"] <= oy <= b["y"] + b["h"]) else -1
    ux, uy = dx / length, dy / length
    lo, hi = 0.0, max_dist
    if ux == 0:
        if ox < b["x"] or ox > b["x"] + b["w"]:
            return -1
    else:
        t1, t2 = (b["x"] - ox) / ux, (b["x"] + b["w"] - ox) / ux
        lo = max(lo, min(t1, t2))
        hi = min(hi, max(t1, t2))
    if uy == 0:
        if oy < b["y"] or oy > b["y"] + b["h"]:
            return -1
    else:
        t1, t2 = (b["y"] - oy) / uy, (b["y"] + b["h"] - oy) / uy
        lo = max(lo, min(t1, t2))
        hi = min(hi, max(t1, t2))
    return lo if lo <= hi else -1


# --- feedback: easings -------------------------------------------------------------------------------------


def linear(t: float) -> float:
    return t


def quad_out(t: float) -> float:
    return t * (2 - t)


def cubic_out(t: float) -> float:
    return 1 - (1 - t) ** 3


def back_out(t: float) -> float:
    s = 1.70158
    u = t - 1
    return 1 + u * u * ((s + 1) * u + s)


def elastic_out(t: float) -> float:
    if t <= 0:
        return 0
    if t >= 1:
        return 1
    return 2 ** (-10 * t) * math.sin((10 * t - 0.75) * ((2 * math.pi) / 3)) + 1


def flash_level(remaining: float, duration: float, easing: Callable[[float], float] = quad_out) -> float:
    if not (remaining > 0 and duration > 0):
        return 0
    return clamp(1 - easing(1 - min(1, remaining / duration)), 0, 1)


class HitStop:
    """Freezes simulation ticks for a short time. Requests do not add up, and runs are capped."""

    def __init__(self, cap: int = 12):
        self.cap = cap
        self.left = 0
        self.run = 0

    def request(self, ticks: float) -> None:
        t = max(0, math.floor(ticks)) if math.isfinite(ticks) else 0
        self.left = max(0, min(max(self.left, t), self.cap - self.run))

    def consume(self) -> bool:
        if self.left > 0:
            self.left -= 1
            self.run += 1
            return True
        self.run = 0
        return False

    @property
    def remaining(self) -> int:
        return self.left

    @property
    def active(self) -> bool:
        return self.left > 0

    def clear(self) -> None:
        self.left = 0
        self.run = 0


def create_hit_stop(options: Optional[dict] = None) -> HitStop:
    cap = (options or {}).get("cap", 12) if isinstance(options, dict) else 12
    return HitStop(cap)


class Flash:
    def __init__(self, easing: Callable[[float], float] = quad_out):
        self.easing = easing
        self.left = 0.0
        self.length = 0.0

    def trigger(self, duration: float) -> None:
        if duration > self.left:
            self.left = duration
            self.length = duration

    def update(self, dt: float) -> None:
        self.left = 0 if self.left - dt <= SNAP * self.length else self.left - dt

    @property
    def intensity(self) -> float:
        return flash_level(self.left, self.length, self.easing)

    @property
    def active(self) -> bool:
        return self.left > 0

    def clear(self) -> None:
        self.left = 0


def create_flash(easing_name: Optional[str] = None) -> Flash:
    return Flash(EASING_BY_NAME.get(easing_name, quad_out) if easing_name else quad_out)


class Tween:
    """Moves one number from its value to a goal over a duration, with an easing curve."""

    def __init__(self, value: float = 0):
        self._from = self.goal = self.now = value
        self.duration = 0.0
        self.elapsed = 0.0
        self.easing = cubic_out

    def to(self, target: float, duration: float, easing: Callable[[float], float] = cubic_out) -> "Tween":
        self._from = self.now
        self.goal = target
        self.duration = duration if duration > 0 else 0
        self.elapsed = 0.0
        self.easing = easing
        if self.duration == 0:
            self.now = target
        return self

    def update(self, dt: float) -> float:
        if self.elapsed < self.duration:
            e = self.elapsed + max(0, dt)
            self.elapsed = self.duration if self.duration - e <= SNAP * self.duration else e
            t = self.elapsed / self.duration
            self.now = self.goal if t >= 1 else self._from + (self.goal - self._from) * self.easing(t)
        return self.now

    @property
    def value(self) -> float:
        return self.now

    @property
    def target(self) -> float:
        return self.goal

    @property
    def done(self) -> bool:
        return self.elapsed >= self.duration

    def set(self, value: float) -> None:
        self._from = self.goal = self.now = value
        self.duration = self.elapsed = 0.0


def create_tween(value: float = 0) -> Tween:
    return Tween(value)


EASING_BY_NAME = {"linear": linear, "quadOut": quad_out, "cubicOut": cubic_out, "backOut": back_out, "elasticOut": elastic_out}

PORTS_FEEL: dict = {
    "kit/budget": {"frameBudgetMs": frame_budget_ms},
    "kit/collision": {"aabbOverlap": aabb_overlap, "rayVsAabb": ray_vs_aabb},
    "kit/feedback": {
        "linear": linear, "quadOut": quad_out, "cubicOut": cubic_out, "backOut": back_out,
        "elasticOut": elastic_out, "flashLevel": flash_level,
        "HitStop": create_hit_stop, "Flash": create_flash, "Tween": create_tween,
    },
}
