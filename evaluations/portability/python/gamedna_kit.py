"""Python ports of GameDNA kit modules, checked against the language-neutral fixtures.

Each function follows the TypeScript reference in library/gamedna/modules/<category>/<name>/implementation.ts.
Behavior, not syntax, must match. Objects are plain dicts with the same field names as the TypeScript objects,
so fixture steps read the same way in both languages. Modules that need three.js, the DOM or a noise
function that is not ported are not here; the runner reports their cases as skipped.

32-bit integer arithmetic follows JavaScript: Math.imul and the >>> operator are emulated with masks.
"""

from __future__ import annotations

import math
import re
from typing import Any, Callable, Optional

M32 = 0xFFFFFFFF


def u32(x: int) -> int:
    return x & M32


def i32(x: int) -> int:
    x &= M32
    return x - (1 << 32) if x & 0x80000000 else x


def imul(a: int, b: int) -> int:
    return i32(a * b)


def js_round(x: float) -> int:
    # JavaScript Math.round: halves round toward +Infinity.
    return math.floor(x + 0.5)


def js_num(x: Any) -> str:
    # JavaScript number-to-string for the values fixtures print in messages.
    if isinstance(x, float) and x.is_integer():
        return str(int(x))
    return str(x)


def is_integer(x: Any) -> bool:
    return isinstance(x, (int, float)) and not isinstance(x, bool) and math.isfinite(x) and float(x).is_integer()


def sign(x: float) -> int:
    return (x > 0) - (x < 0)


# --- math/random ------------------------------------------------------------------------------------------


def normalize_seed(seed: float) -> int:
    if not math.isfinite(seed):
        return 0
    return int(seed) & M32


class Rng:
    """Mulberry32 as in the reference. `state` is the internal 32-bit state."""

    def __init__(self, initial: int):
        self.s = i32(initial)

    def next(self) -> float:
        self.s = u32(self.s + 0x6D2B79F5)
        t = self.s
        t = imul(t ^ (u32(t) >> 15), t | 1)
        t = i32(t ^ i32(t + imul(t ^ (u32(t) >> 7), t | 61)))
        return u32(t ^ (u32(t) >> 14)) / 4294967296

    def int(self, lo: float, hi: float) -> int:
        a = math.ceil(min(lo, hi))
        b = math.floor(max(lo, hi))
        return a + math.floor(self.next() * (b - a + 1))

    def range(self, lo: float, hi: float) -> float:
        return lo + self.next() * (hi - lo)

    def pick(self, items: list) -> Any:
        if not items:
            raise ValueError("pick() needs at least one item")
        return items[math.floor(self.next() * len(items))]

    def bool(self, probability: float = 0.5) -> bool:
        return self.next() < probability

    def state(self) -> int:
        return self.s


def create_rng(seed: float) -> Rng:
    return Rng(normalize_seed(seed) ^ 0x9E3779B9)


def derive_seed(seed: float, label: str) -> int:
    h = i32(0x811C9DC5 ^ normalize_seed(seed))
    for ch in label:
        h = i32(h ^ ord(ch))
        h = imul(h, 0x01000193)
    return u32(h)


def clamp(v: float, lo: float, hi: float) -> float:
    return min(hi, max(lo, v))


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def smoothstep(e0: float, e1: float, x: float) -> float:
    t = clamp((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def ease(dt: float, tau: float) -> float:
    return 1 - math.exp(-dt / tau) if tau > 0 else 1


# --- core/contracts ---------------------------------------------------------------------------------------

AXES = {"+x", "-x", "+y", "-y", "+z", "-z"}


def _positive(n: Any) -> bool:
    return isinstance(n, (int, float)) and not isinstance(n, bool) and math.isfinite(n) and n > 0


def validate_contracts(c: dict) -> list:
    """Every problem with the contracts, in the reference's order. Never raises for a well-formed object."""
    p: list = []
    if not c.get("name") or not isinstance(c.get("name"), str):
        p.append("name must be a non-empty string")
    s = c["spatial"]
    if s.get("unit") not in ("meter", "pixel", "tile"):
        p.append(f'spatial.unit "{s.get("unit")}" must be meter, pixel or tile')
    if s.get("up") not in AXES:
        p.append(f'spatial.up "{s.get("up")}" is not an axis')
    if s.get("forward") is not None and s["forward"] not in AXES:
        p.append(f'spatial.forward "{s["forward"]}" is not an axis')
    if s.get("forward") is not None and s["forward"][1:] == s["up"][1:]:
        p.append("spatial.forward must not lie on the up axis")
    if s.get("ground") == "xz" and s["up"][1:] != "y":
        p.append('spatial.ground "xz" needs up on the y axis')
    if s.get("unit") == "tile" and not _positive(s.get("tileSizePx")):
        p.append("spatial.tileSizePx is required and positive when unit is tile")
    if s.get("pixelsPerMeter") is not None and not _positive(s["pixelsPerMeter"]):
        p.append("spatial.pixelsPerMeter must be positive")
    for k, v in (s.get("scales") or {}).items():
        if not _positive(v):
            p.append(f"spatial.scales.{k} must be a positive size")
    if s.get("bounds"):
        mn, mx = s["bounds"]["min"], s["bounds"]["max"]
        if len(mn) != len(mx):
            p.append("spatial.bounds min and max must have the same length")
        for i, m in enumerate(mn):
            limit = mx[i] if i < len(mx) else -math.inf
            if not (m < limit):
                p.append(f"spatial.bounds min[{i}] must be below max[{i}]")
    sim = c["simulation"]
    if not is_integer(sim.get("hz")) or sim["hz"] < 10 or sim["hz"] > 1000:
        p.append(f"simulation.hz {js_num(sim.get('hz'))} must be an integer from 10 to 1000")
    msf = sim.get("maxStepsPerFrame")
    if msf is not None and (not is_integer(msf) or msf < 1):
        p.append("simulation.maxStepsPerFrame must be a positive integer")
    order = sim.get("order", [])
    if len(order) == 0:
        p.append("simulation.order must name at least one system")
    if len(set(order)) != len(order):
        p.append("simulation.order has duplicate systems")
    for field, owner in (sim.get("owners") or {}).items():
        if owner not in order:
            p.append(f'simulation.owners.{field} names "{owner}", which is not in simulation.order')
    for entity, owner in (s.get("transformOwners") or {}).items():
        if owner not in order and owner != "presentation":
            p.append(f'spatial.transformOwners.{entity} names "{owner}", which is neither a simulation system nor "presentation"')
    i = c.get("interaction")
    if i:
        for name, a in i["actions"].items():
            if not re.fullmatch(r"[a-z][A-Za-z0-9]*", name):
                p.append(f'interaction action "{name}" must be lowerCamelCase')
            if len(a["devices"]) == 0:
                p.append(f'interaction action "{name}" has no device')
        if i.get("minTouchTargetPx") is not None and i["minTouchTargetPx"] < 24:
            p.append("interaction.minTouchTargetPx below 24 px is not reliably tappable")
    perf = c.get("performance")
    if perf:
        fps = perf.get("targetFps")
        if not _positive(fps) or fps > 240:
            p.append("performance.targetFps must be in (0, 240]")
        budget = perf.get("simulationBudgetMs")
        if not _positive(budget):
            p.append("performance.simulationBudgetMs must be positive")
        elif _positive(fps) and budget >= 1000 / fps:
            p.append("performance.simulationBudgetMs must leave frame time for rendering")
        if not perf.get("targetHardware"):
            p.append("performance.targetHardware must describe the slowest supported device")
        for k in ("maxDrawCalls", "maxTriangles", "textureMemoryMB"):
            if perf.get(k) is not None and not _positive(perf[k]):
                p.append(f"performance.{k} must be positive")
    if c.get("events") is not None:
        ev = c["events"]
        if len(set(ev)) != len(ev):
            p.append("events has duplicate names")
        for e in ev:
            if not re.fullmatch(r"[a-z][A-Za-z0-9.:-]*", e):
                p.append(f'event "{e}" must start with a lowercase letter')
    return p


def ticks_for(c: dict, ms: float) -> int:
    if ms <= 0:
        return 0
    return max(1, js_round(ms / 1000 * c["simulation"]["hz"]))


def step_seconds(c: dict) -> float:
    return 1 / c["simulation"]["hz"]


def check_budget(perf: dict, sample: dict) -> dict:
    overruns: list = []
    frame_budget = 1000 / perf["targetFps"]
    if sample.get("frameMs") is not None and sample["frameMs"] > frame_budget:
        overruns.append(f"frame {sample['frameMs']:.2f} ms > {frame_budget:.2f} ms")
    if sample.get("simulationMs") is not None and sample["simulationMs"] > perf["simulationBudgetMs"]:
        overruns.append(f"simulation {sample['simulationMs']:.2f} ms > {js_num(perf['simulationBudgetMs'])} ms")
    if sample.get("drawCalls") is not None and perf.get("maxDrawCalls") is not None and sample["drawCalls"] > perf["maxDrawCalls"]:
        overruns.append(f"draw calls {js_num(sample['drawCalls'])} > {js_num(perf['maxDrawCalls'])}")
    if sample.get("triangles") is not None and perf.get("maxTriangles") is not None and sample["triangles"] > perf["maxTriangles"]:
        overruns.append(f"triangles {js_num(sample['triangles'])} > {js_num(perf['maxTriangles'])}")
    if sample.get("textureMemoryMB") is not None and perf.get("textureMemoryMB") is not None and sample["textureMemoryMB"] > perf["textureMemoryMB"]:
        overruns.append(f"texture memory {js_num(sample['textureMemoryMB'])} MB > {js_num(perf['textureMemoryMB'])} MB")
    return {"ok": not overruns, "overruns": overruns}


# --- core/events ------------------------------------------------------------------------------------------


class EventQueue:
    def __init__(self, capacity: int = 1024, allowed: Optional[list] = None):
        self.capacity = capacity
        self.names = set(allowed) if allowed is not None else None
        self.pending: list = []
        self.seq = 0
        self.dropped = 0
        self.rejected = 0
        self.tick = 0

    @property
    def size(self) -> int:
        return len(self.pending)

    def emit(self, kind: str, payload: Any) -> bool:
        if self.names is not None and kind not in self.names:
            self.rejected += 1
            return False
        if len(self.pending) >= self.capacity:
            self.dropped += 1
            return False
        self.pending.append({"type": kind, "payload": payload, "tick": self.tick, "seq": self.seq})
        self.seq += 1
        return True

    def drain(self) -> list:
        batch = self.pending
        self.pending = []
        return batch


def create_event_queue(options: Optional[dict] = None) -> EventQueue:
    o = options or {}
    return EventQueue(capacity=o.get("capacity", 1024), allowed=o.get("allowed"))


# --- core/pool --------------------------------------------------------------------------------------------


class Pool:
    def __init__(self, create: Callable[[], Any], reset: Optional[Callable[[Any], None]], initial: int, max_items: int, when_full: str):
        if not is_integer(max_items) or max_items < 1:
            raise ValueError("createPool needs an integer max of at least 1")
        self._create = create
        self._reset = reset
        self._when_full = when_full
        self.free: list = []
        self.active: list = []
        self.size = 0
        self.max = max_items
        while self.size < min(initial, max_items):
            self.free.append(create())
            self.size += 1

    @property
    def in_use(self) -> int:
        return len(self.active)

    @property
    def inUse(self) -> int:
        return len(self.active)

    def acquire(self) -> Any:
        item = self.free.pop() if self.free else None
        if item is None and self.size < self.max:
            item = self._create()
            self.size += 1
        if item is None:
            if self._when_full == "null" or not self.active:
                return None
            item = self.active.pop(0)
            if self._reset:
                self._reset(item)
        self.active.append(item)
        return item

    def release(self, item: Any) -> bool:
        idx = next((i for i, x in enumerate(self.active) if x is item), -1)
        if idx < 0:
            return False
        self.active.pop(idx)
        if self._reset:
            self._reset(item)
        self.free.append(item)
        return True

    def release_all(self) -> None:
        for item in self.active:
            if self._reset:
                self._reset(item)
            self.free.append(item)
        self.active.clear()

    # Names used by the fixtures, which follow the TypeScript reference.
    releaseAll = release_all


def create_pool(options: dict) -> Pool:
    return Pool(
        options["create"],
        options.get("reset"),
        options.get("initial", 0),
        options["max"],
        options.get("whenFull", "null"),
    )


# --- ai/steering ------------------------------------------------------------------------------------------


def vec2(x: float = 0, y: float = 0) -> dict:
    return {"x": x, "y": y}


def _set(out: dict, x: float, y: float) -> dict:
    out["x"] = x
    out["y"] = y
    return out


def truncate(v: dict, max_len: float) -> dict:
    length = math.hypot(v["x"], v["y"])
    if length > max_len and length > 0:
        return _set(v, v["x"] / length * max_len, v["y"] / length * max_len)
    return v


def seek(a: dict, target: dict, max_speed: float, out: Optional[dict] = None, near_radius: float = 0) -> dict:
    out = out if out is not None else vec2()
    dx, dy = target["x"] - a["x"], target["y"] - a["y"]
    d = max(near_radius, math.hypot(dx, dy))
    if d > 0:
        return _set(out, dx / d * max_speed - a["vx"], dy / d * max_speed - a["vy"])
    return _set(out, -a["vx"], -a["vy"])


def flee(a: dict, threat: dict, max_speed: float, out: Optional[dict] = None, panic_radius: float = math.inf) -> dict:
    out = out if out is not None else vec2()
    dx, dy = a["x"] - threat["x"], a["y"] - threat["y"]
    d = math.hypot(dx, dy)
    if d >= panic_radius:
        return _set(out, 0, 0)
    if d > 0:
        return _set(out, dx / d * max_speed - a["vx"], dy / d * max_speed - a["vy"])
    return _set(out, max_speed - a["vx"], -a["vy"])


def arrive(a: dict, target: dict, max_speed: float, slow_radius: float, out: Optional[dict] = None) -> dict:
    out = out if out is not None else vec2()
    dx, dy = target["x"] - a["x"], target["y"] - a["y"]
    d = math.hypot(dx, dy)
    if d == 0:
        return _set(out, -a["vx"], -a["vy"])
    speed = max_speed * (d / slow_radius) if slow_radius > 0 and d < slow_radius else max_speed
    return _set(out, dx / d * speed - a["vx"], dy / d * speed - a["vy"])


def combine(parts: list, max_force: float, out: Optional[dict] = None) -> dict:
    out = out if out is not None else vec2()
    x = y = 0.0
    for f, w in parts:
        x += f["x"] * w
        y += f["y"] * w
    return truncate(_set(out, x, y), max_force)


def integrate(a: dict, force: dict, max_speed: float, dt: float) -> dict:
    a["vx"] += force["x"] * dt
    a["vy"] += force["y"] * dt
    speed = math.hypot(a["vx"], a["vy"])
    if speed > max_speed and speed > 0:
        a["vx"] = a["vx"] / speed * max_speed
        a["vy"] = a["vy"] / speed * max_speed
    a["x"] += a["vx"] * dt
    a["y"] += a["vy"] * dt
    return a


# --- input/input (pure helpers) ---------------------------------------------------------------------------


def radial_deadzone(x: float, y: float, deadzone: float = 0.15) -> list:
    m = math.hypot(x, y)
    if m <= deadzone:
        return [0, 0]
    k = min(1, (m - deadzone) / (1 - deadzone)) / m
    return [x * k, y * k]


KEY_NAMES = {
    "ArrowUp": "\u2191", "ArrowDown": "\u2193", "ArrowLeft": "\u2190", "ArrowRight": "\u2192", "Space": "Space", "Escape": "Esc",
    "ShiftLeft": "Shift", "ShiftRight": "Shift", "ControlLeft": "Ctrl", "ControlRight": "Ctrl", "Enter": "Enter", "Tab": "Tab",
}


def key_label(code: str) -> str:
    if code in KEY_NAMES:
        return KEY_NAMES[code]
    return re.sub(r"^Key|^Digit", "", code, count=1)


# --- camera poses (thin layers over camera/shots) ---------------------------------------------------------

FIRST_PERSON_DEFAULTS = {"height": 1.6, "distance": 0, "yaw": 0, "pitch": 0, "minPitch": -1.4, "maxPitch": 1.4}
CHASE_DEFAULTS = {"distance": 6.2, "height": 1.9, "yaw": 0, "pitch": 0, "minPitch": -0.35, "maxPitch": 0.5}
TOP_DOWN_DEFAULTS = {"distance": 18, "height": 0, "yaw": 0, "pitch": 0, "minPitch": 0, "maxPitch": 0}
ORBIT_DEFAULTS = {"distance": 5, "height": 1.5, "yaw": 0, "pitch": 0, "minPitch": -0.2, "maxPitch": 1.2}


def _shot(kind: str, target: list, heading: float, defaults: dict, options: Optional[dict]) -> dict:
    # Imported here so this file does not depend on the shots port at import time.
    from gamedna_ports import shot_pose

    return shot_pose(kind, target, heading, {**defaults, **(options or {})})


def first_person_pose(target: list, heading: float, options: Optional[dict] = None) -> dict:
    return _shot("first-person", target, heading, FIRST_PERSON_DEFAULTS, options)


def chase_pose(target: list, heading: float, options: Optional[dict] = None) -> dict:
    return _shot("chase", target, heading, CHASE_DEFAULTS, options)


def top_down_pose(target: list, heading: float, options: Optional[dict] = None) -> dict:
    return _shot("top-down", target, heading, TOP_DOWN_DEFAULTS, options)


def orbit_pose(target: list, heading: float, options: Optional[dict] = None) -> dict:
    return _shot("orbit", target, heading, ORBIT_DEFAULTS, options)


# --- vehicle/handling -------------------------------------------------------------------------------------


def create_vehicle_state(x: float = 0, z: float = 0, heading: float = 0) -> dict:
    return {"x": x, "z": z, "heading": heading, "vx": 0, "vz": 0, "speed": 0, "steer": 0}


def create_vehicle_step() -> dict:
    return {"accel": 0, "slip": 0, "yawRate": 0, "latAccel": 0}


def step_vehicle(s: dict, inp: dict, t: dict, dt: float, out: dict, limit: Optional[float] = None) -> dict:
    limit = t["top"] if limit is None else limit
    vf_prev = s["vx"] * math.sin(s["heading"]) + s["vz"] * math.cos(s["heading"])
    s["steer"] += (inp["steer"] - s["steer"]) * min(1, t["steerRate"] * dt)
    sp = abs(vf_prev)
    yaw_rate = (
        s["steer"] * t["yaw"] * min(1, sp / t["yawSpeed"]) * (1 - t["yawFade"] * min(1, sp / t["top"]))
        * (t["driftYaw"] if inp["drift"] else 1) * (-1 if vf_prev < 0 else 1)
    )
    s["heading"] += yaw_rate * dt
    fx, fz = math.sin(s["heading"]), math.cos(s["heading"])
    vf = s["vx"] * fx + s["vz"] * fz
    lx = s["vx"] - fx * vf
    lz = s["vz"] - fz * vf
    vf += inp["throttle"] * t["accel"] * dt * (t["reverseThrottle"] if vf < 0 else 1) * (1 - t["accelFade"] * min(1, max(0, vf) / t["top"]))
    vf -= inp["brake"] * (t["brake"] if vf > 0 else t["reverseAccel"]) * dt
    if inp["throttle"] < t["pedalDeadzone"] and inp["brake"] < t["pedalDeadzone"]:
        vf -= sign(vf) * min(abs(vf), t["coast"] * dt)
    if vf > limit:
        vf -= (vf - limit) * t["overspeedBleed"] * dt
    vf = clamp(vf, -t["reverseTop"], t["top"])
    keep_base = t["driftKeep"] if inp["drift"] else t["gripKeep"] + t["gripGain"] * min(1, abs(vf) / t["top"])
    keep = keep_base ** (dt * 60)
    lx *= keep
    lz *= keep
    s["vx"] = fx * vf + lx
    s["vz"] = fz * vf + lz
    s["x"] += s["vx"] * dt
    s["z"] += s["vz"] * dt
    s["speed"] = vf
    out["accel"] = (vf - vf_prev) / dt
    out["slip"] = math.hypot(lx, lz)
    out["yawRate"] = yaw_rate
    out["latAccel"] = vf * yaw_rate
    return out


# --- character/controller (platformer, tile-free steps) ---------------------------------------------------


def approach(v: float, target: float, delta: float) -> float:
    return min(v + delta, target) if v < target else max(v - delta, target)


def create_platformer_body(x: float, y: float, w: float, h: float) -> dict:
    return {
        "x": x, "y": y, "w": w, "h": h, "vx": 0, "vy": 0, "gravitySign": 1, "grounded": True, "jumps": 0,
        "coyote": 0, "buffer": 0, "wasGrounded": True, "launched": False,
    }


def create_platformer_step() -> dict:
    return {"jumped": False, "coyote": False, "airJump": False, "cut": False, "landed": False}


def platformer_control(b: dict, inp: dict, p: dict, dt: float, out: dict) -> dict:
    out.update(jumped=False, coyote=False, airJump=False, cut=False, landed=False)
    b["wasGrounded"] = b["grounded"]
    b["launched"] = False
    g = b["gravitySign"]
    control = 1 if b["grounded"] else p["airControl"]
    move = inp["move"]
    if move != 0:
        turning = b["vx"] != 0 and sign(b["vx"]) != sign(move)
        rate = max(p["acceleration"], p["deceleration"]) if turning else p["acceleration"]
        b["vx"] = approach(b["vx"], move * p["maxSpeed"], rate * control * dt)
    else:
        b["vx"] = approach(b["vx"], 0, p["deceleration"] * control * dt)
    if inp["jumpPressed"]:
        b["buffer"] = p["bufferTicks"]
    if b["buffer"] > 0 and (b["grounded"] or b["coyote"] > 0):
        out["jumped"] = True
        out["coyote"] = not b["grounded"]
        out["airJump"] = b["jumps"] >= 1
        b["vy"] = -g * p["jumpVelocity"]
        b["jumps"] += 1
        b["buffer"] = 0
        b["coyote"] = 0
        b["grounded"] = False
        b["launched"] = True
    if inp["jumpReleased"] and b["vy"] * g < 0:
        b["vy"] *= p["jumpCut"]
        out["cut"] = True
    return out


def platformer_gravity(b: dict, p: dict, dt: float) -> None:
    gs = b["gravitySign"]
    g = p["fallGravity"] if p.get("fallGravity") is not None and b["vy"] * gs > 0 else p["gravity"]
    b["vy"] += gs * g * dt
    if b["vy"] * gs > p["maxFallSpeed"]:
        b["vy"] = gs * p["maxFallSpeed"]


def platformer_settle(b: dict, on_ground: bool, p: dict) -> bool:
    b["grounded"] = on_ground
    touchdown = False
    if on_ground:
        b["jumps"] = 0
        b["coyote"] = 0
        touchdown = not b["wasGrounded"]
    elif b["wasGrounded"] and not b["launched"]:
        b["coyote"] = p["coyoteTicks"]
    elif b["coyote"] > 0:
        b["coyote"] -= 1
    if b["buffer"] > 0:
        b["buffer"] -= 1
    return touchdown


# --- registry ---------------------------------------------------------------------------------------------

# The functions and constructors this file ports, keyed by the module id a fixture file names.
PORTS: dict = {
    "kit/random": {"createRng": create_rng, "deriveSeed": derive_seed, "clamp": clamp, "lerp": lerp,
                   "smoothstep": smoothstep, "ease": ease},
    "kit/contracts": {"validateContracts": validate_contracts, "ticksFor": ticks_for,
                      "stepSeconds": step_seconds, "checkBudget": check_budget},
    "kit/events": {"createEventQueue": create_event_queue},
    "kit/pool": {"createPool": create_pool},
    "kit/steering": {"seek": seek, "flee": flee, "arrive": arrive, "combine": combine, "integrate": integrate},
    "kit/input": {"radialDeadzone": radial_deadzone, "keyLabel": key_label},
    "kit/first-person": {"firstPersonPose": first_person_pose},
    "kit/chase": {"chasePose": chase_pose},
    "kit/top-down": {"topDownPose": top_down_pose},
    "kit/orbit": {"orbitPose": orbit_pose},
    "kit/handling": {"createVehicleState": create_vehicle_state, "createVehicleStep": create_vehicle_step,
                     "stepVehicle": step_vehicle},
    "kit/controller": {"createPlatformerBody": create_platformer_body, "createPlatformerStep": create_platformer_step,
                       "platformerControl": platformer_control, "platformerGravity": platformer_gravity,
                       "platformerSettle": platformer_settle},
}
