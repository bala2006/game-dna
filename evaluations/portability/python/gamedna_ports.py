"""Python ports of three GameDNA reference modules: kit/health, kit/voices and kit/shots.

These ports exist to test portability. They follow the rules in the TypeScript reference
(library/gamedna/modules/<category>/<name>/implementation.ts) and are checked against the same
language-neutral fixtures. Behavior, not syntax, is what must match.
"""

from __future__ import annotations

import math
from dataclasses import dataclass, field
from typing import Optional


def _finite_non_negative(value: float, name: str) -> None:
    if not isinstance(value, (int, float)) or math.isnan(value) or math.isinf(value) or value < 0:
        raise ValueError(f"{name} must be a finite number of at least 0")


# --- kit/health ---------------------------------------------------------------------------------


def resolve_damage(base: float, o: Optional[dict] = None) -> float:
    """Armor is subtracted first, then resistance (clamped to [0, 0.9]) scales what remains."""
    o = o or {}
    armor = o.get("armor", 0)
    resistance = o.get("resistance", 0)
    _finite_non_negative(base, "base")
    _finite_non_negative(armor, "armor")
    r = min(0.9, max(0.0, resistance))
    return max(0.0, base - armor) * (1 - r)


class Health:
    def __init__(self, max_hp: float, start: Optional[float] = None, invulnerable_ticks: float = 0):
        if not (math.isfinite(max_hp) and max_hp > 0):
            raise ValueError("max must be a finite number above 0")
        _finite_non_negative(invulnerable_ticks, "invulnerableTicks")
        self.max = max_hp
        self.current = min(max_hp, max(0.0, max_hp if start is None else start))
        self.alive = self.current > 0
        self.invulnerable_ticks = 0
        self._invulnerable_on_hit = invulnerable_ticks

    def damage(self, amount: float) -> dict:
        _finite_non_negative(amount, "amount")
        if not self.alive or self.invulnerable_ticks > 0:
            return {"applied": 0, "ignored": True, "killed": False}
        applied = min(amount, self.current)
        self.current -= applied
        if applied > 0:
            self.invulnerable_ticks = self._invulnerable_on_hit
        killed = applied > 0 and self.current == 0
        if killed:
            self.alive = False
        return {"applied": applied, "ignored": False, "killed": killed}

    def heal(self, amount: float) -> float:
        _finite_non_negative(amount, "amount")
        if not self.alive:
            return 0
        restored = min(amount, self.max - self.current)
        self.current += restored
        return restored

    def tick(self) -> None:
        if self.invulnerable_ticks > 0:
            self.invulnerable_ticks -= 1


# --- kit/voices ---------------------------------------------------------------------------------


@dataclass
class Voice:
    id: int
    key: str
    priority: float


@dataclass
class Voices:
    limit: int
    per_key_limit: float = math.inf
    _next_id: int = 1
    _voices: list = field(default_factory=list)

    def __post_init__(self) -> None:
        if not (isinstance(self.limit, int) and self.limit >= 1):
            raise ValueError("limit must be an integer of at least 1")
        if self.per_key_limit != math.inf and not (isinstance(self.per_key_limit, int) and self.per_key_limit >= 1):
            raise ValueError("perKeyLimit must be an integer of at least 1")

    @property
    def count(self) -> int:
        return len(self._voices)

    def play(self, key: str, priority: float) -> dict:
        if not math.isfinite(priority):
            raise ValueError("priority must be a finite number")
        if sum(1 for v in self._voices if v.key == key) >= self.per_key_limit:
            return {"accepted": False, "handle": None, "stolen": None}
        if len(self._voices) < self.limit:
            h = Voice(self._next_id, key, priority)
            self._next_id += 1
            self._voices.append(h)
            return {"accepted": True, "handle": h, "stolen": None}
        victim = self._voices[0]
        for v in self._voices:
            if v.priority < victim.priority:
                victim = v
        if not (priority > victim.priority):
            return {"accepted": False, "handle": None, "stolen": None}
        self._voices.remove(victim)
        h = Voice(self._next_id, key, priority)
        self._next_id += 1
        self._voices.append(h)
        return {"accepted": True, "handle": h, "stolen": victim}

    def stop(self, voice_id: int) -> bool:
        for i, v in enumerate(self._voices):
            if v.id == voice_id:
                del self._voices[i]
                return True
        return False

    def active(self) -> list:
        return sorted(self._voices, key=lambda v: v.id)


# --- kit/shots ----------------------------------------------------------------------------------


def clamp_pitch(pitch: float, lo: float, hi: float) -> float:
    if not math.isfinite(pitch):
        raise ValueError("pitch must be a finite number")
    if not (lo <= hi):
        raise ValueError("minPitch must not exceed maxPitch")
    return min(hi, max(lo, pitch))


def _ground(yaw: float) -> tuple:
    return math.sin(yaw), math.cos(yaw)


def shot_pose(kind: str, target: list, heading: float, o: dict) -> dict:
    for name, v in (("heading", heading), ("distance", o["distance"]), ("height", o["height"]), ("yaw", o["yaw"])):
        if not math.isfinite(v):
            raise ValueError(f"{name} must be a finite number")
    if o["distance"] < 0:
        raise ValueError("distance must not be negative")
    tx, ty, tz = target
    eye = [tx, ty + o["height"], tz]
    pitch = clamp_pitch(o["pitch"], o["minPitch"], o["maxPitch"])
    cp = math.cos(pitch)

    if kind == "first-person":
        gx, gz = _ground(heading + o["yaw"])
        return {"position": eye, "lookAt": [eye[0] + gx * cp, eye[1] + math.sin(pitch), eye[2] + gz * cp]}
    if kind == "top-down":
        return {"position": [tx, ty + o["distance"], tz], "lookAt": [tx, ty, tz]}

    view_yaw = heading if kind == "chase" else (o["yaw"] if kind == "orbit" else heading + o["yaw"])
    gx, gz = _ground(view_yaw)
    position = [
        tx - gx * cp * o["distance"],
        eye[1] + math.sin(pitch) * o["distance"],
        tz - gz * cp * o["distance"],
    ]
    return {"position": position, "lookAt": eye}


def approach(current: float, target: float, dt: float, tau: float) -> float:
    if not math.isfinite(dt):
        raise ValueError("dt must be a finite number")
    if dt < 0:
        raise ValueError("dt must not be negative")
    if not tau > 0:
        return target
    return current + (target - current) * (1 - math.exp(-dt / tau))


def pull_in_for_occlusion(target: list, desired: list, clear_fraction: float, margin_fraction: float = 0.05) -> list:
    if not math.isfinite(clear_fraction):
        raise ValueError("clearFraction must be a finite number")
    if not math.isfinite(margin_fraction):
        raise ValueError("marginFraction must be a finite number")
    # A clear view (1) keeps the desired position; a blocked view stops margin_fraction short.
    f = 1.0 if clear_fraction >= 1 else min(1.0, max(0.0, clear_fraction - max(0.0, margin_fraction)))
    return [target[i] + (desired[i] - target[i]) * f for i in range(3)]


PURE_FUNCTIONS = {
    "resolveDamage": resolve_damage,
    "clampPitch": clamp_pitch,
    "shotPose": shot_pose,
    "approach": approach,
    "pullInForOcclusion": pull_in_for_occlusion,
}
