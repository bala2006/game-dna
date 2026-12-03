"""Python ports of math/random (createNoise), camera/shake (createShake) and animation/character (humanoidLayout).

Noise uses only 32-bit integer arithmetic, so its values match the TypeScript reference on any language with
the same integer emulation. Shake and the humanoid layout follow the reference's formulas directly.
"""

from __future__ import annotations

import math
from typing import Optional

from gamedna_kit import clamp, derive_seed, i32, imul, lerp, smoothstep, u32


# --- math/random: value noise -----------------------------------------------------------------------------


class Noise:
    def __init__(self, seed: float = 1):
        self.seed = seed

    def hash(self, ix: int, iy: int, channel: int) -> float:
        h = i32(imul(ix, 374761393) + imul(iy, 668265263) + imul(channel + self.seed, 982451653))
        h = imul(h ^ (u32(h) >> 13), 1274126177)
        return u32(h ^ (u32(h) >> 16)) / 4294967296

    def value(self, x: float, y: float, channel: int = 0, period: int = 0) -> float:
        ix, iy = math.floor(x), math.floor(y)
        fx, fy = x - ix, y - iy

        def w(i: int) -> int:
            return ((i % period) + period) % period if period else i

        a = self.hash(w(ix), w(iy), channel)
        b = self.hash(w(ix + 1), w(iy), channel)
        c = self.hash(w(ix), w(iy + 1), channel)
        d = self.hash(w(ix + 1), w(iy + 1), channel)
        ux = fx * fx * (3 - 2 * fx)
        uy = fy * fy * (3 - 2 * fy)
        return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy


def create_noise(seed: float = 1) -> Noise:
    return Noise(seed)


# --- camera/shake -----------------------------------------------------------------------------------------


class Shake:
    """Trauma shake: trauma decays over time, and the offset is trauma^exponent times the maximum, along noise."""

    def __init__(self, options: Optional[dict] = None):
        o = options or {}
        self.max_offset = o.get("maxOffset", 1)
        self.max_angle = o.get("maxAngle", 0.05)
        self.decay = o.get("decay", 1)
        self.frequency = o.get("frequency", 18)
        self.exponent = o.get("exponent", 2)
        self.reduced_motion = o.get("reducedMotion", False)
        self._noise = create_noise(derive_seed(o.get("seed", 1), "shake"))
        self._out = {"x": 0.0, "y": 0.0, "angle": 0.0}
        self._trauma = 0.0
        self._time = 0.0

    @property
    def trauma(self) -> float:
        return self._trauma

    def add(self, amount: float) -> None:
        self._trauma = clamp(self._trauma + amount, 0, 1)

    def _wave(self, channel: int) -> float:
        return self._noise.value(self._time * self.frequency, 0, channel) * 2 - 1

    def update(self, dt: float) -> dict:
        self._time += dt
        self._trauma = max(0.0, self._trauma - self.decay * dt)
        k = 0 if self.reduced_motion else self._trauma ** self.exponent
        out = self._out
        out["x"] = 0.0 if k == 0 else k * self.max_offset * self._wave(0)
        out["y"] = 0.0 if k == 0 else k * self.max_offset * self._wave(1)
        out["angle"] = 0.0 if k == 0 else k * self.max_angle * self._wave(2)
        return out

    def reset(self) -> None:
        self._trauma = 0.0
        self._time = 0.0
        self._out.update(x=0.0, y=0.0, angle=0.0)


def create_shake(options: Optional[dict] = None) -> Shake:
    return Shake(options)


# --- animation/character: humanoid proportions ------------------------------------------------------------

BODY_RATIOS = {
    "eye": 0.936, "chin": 0.87, "shoulder": 0.818, "elbow": 0.63, "wrist": 0.485, "fingertip": 0.377,
    "hip": 0.53, "knee": 0.285, "ankle": 0.039, "shoulderWidth": 0.259, "hipWidth": 0.191, "footLength": 0.152,
}

PROPORTION_STYLES = {
    "realistic": {"heads": 7.5, "build": 1},
    "heroic": {"heads": 8, "build": 1.12},
    "stylized": {"heads": 6, "build": 1.05},
    "compact": {"heads": 4, "build": 1.15},
    "chibi": {"heads": 2.5, "build": 1.25},
}


def humanoid_layout(options: Optional[dict] = None) -> dict:
    o = options or {}
    height = o.get("height", 1.75)
    st = PROPORTION_STYLES[o.get("style", "realistic")]
    n_heads = o.get("heads", st["heads"])
    b = o.get("build", st["build"])
    H = height
    head = H / n_heads
    chin = H - head

    def below(f: float) -> float:
        return (f / BODY_RATIOS["chin"]) * chin

    y = {
        "top": H, "eye": H - head * 0.48, "chin": chin, "neck": chin + head * 0.08,
        "shoulder": below(BODY_RATIOS["shoulder"]), "elbow": below(BODY_RATIOS["elbow"]),
        "wrist": below(BODY_RATIOS["wrist"]), "fingertip": below(BODY_RATIOS["fingertip"]),
        "hip": below(BODY_RATIOS["hip"]), "knee": below(BODY_RATIOS["knee"]), "ankle": below(BODY_RATIOS["ankle"]),
    }
    shoulder_width = BODY_RATIOS["shoulderWidth"] * H * b
    hip_width = BODY_RATIOS["hipWidth"] * H * b

    def limb(k: float) -> float:
        return max(k * H * b, head * 0.14)

    return {
        "height": H, "heads": n_heads, "head": head, "y": y,
        "shoulderWidth": shoulder_width, "hipWidth": hip_width,
        "headSize": {"w": head * 0.7, "h": head, "d": head * 0.85},
        "radius": {"upperArm": limb(0.026), "forearm": limb(0.021), "thigh": limb(0.044), "shin": limb(0.031), "neck": limb(0.03)},
        "chest": {"w": shoulder_width * 0.82, "d": 0.13 * H * b},
        "shoulderX": shoulder_width / 2 - limb(0.026),
        "hipX": hip_width * 0.27,
        "footLength": max(BODY_RATIOS["footLength"] * H, head * 0.8),
        "capsule": {"radius": max(0.25, shoulder_width * 0.66), "height": H},
    }


PORTS_MORE: dict = {
    "kit/random": {"createNoise": create_noise},
    "kit/shake": {"createShake": create_shake},
    "kit/character": {"humanoidLayout": humanoid_layout},
}
