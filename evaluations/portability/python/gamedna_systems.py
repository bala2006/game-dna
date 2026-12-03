"""Python ports of stateful GameDNA kit modules: core/loop, core/budget, ai/fsm, ai/behavior, persistence/save.

Each class follows the TypeScript reference in library/gamedna/modules/<category>/<name>/implementation.ts.
Method names keep the reference's camelCase where the fixtures call them, so one fixture reads the same in
both languages. Behavior must match; names are the only difference.
"""

from __future__ import annotations

import json
import math
import re
from bisect import bisect_left
from typing import Any, Callable, Optional

from gamedna_kit import i32, imul, is_integer

EPS_MS = 1e-9


# --- core/loop --------------------------------------------------------------------------------------------


class FixedStepClock:
    """Turns elapsed milliseconds into a bounded number of fixed simulation ticks."""

    def __init__(self, hz: float = 60, max_steps_per_frame: int = 5):
        self.hz = hz
        self.max_steps = max_steps_per_frame
        self.acc = 0.0

    def advance(self, delta_ms: float) -> int:
        self.acc += min(delta_ms, 250)
        step_ms = 1000 / self.hz
        steps = 0
        while self.acc + EPS_MS >= step_ms and steps < self.max_steps:
            self.acc = max(0.0, self.acc - step_ms)
            steps += 1
        if steps == self.max_steps:
            self.acc = 0.0
        return steps

    @property
    def alpha(self) -> float:
        return min(0.999, (self.acc * self.hz) / 1000)

    def reset(self) -> None:
        self.acc = 0.0


def create_fixed_step_clock(hz: float = 60, max_steps_per_frame: int = 5) -> FixedStepClock:
    return FixedStepClock(hz, max_steps_per_frame)


# --- core/budget ------------------------------------------------------------------------------------------


class FrameSampler:
    """A ring of the last `capacity` samples, kept sorted for nearest-rank quantiles."""

    def __init__(self, capacity: int):
        if not is_integer(capacity) or capacity < 1:
            raise ValueError("createFrameSampler needs an integer capacity of at least 1")
        self.capacity = capacity
        self.ring = [0.0] * capacity
        self.sorted: list = []
        self.count = 0
        self.head = 0
        self.sum = 0.0

    def push(self, ms: float) -> None:
        if not math.isfinite(ms):
            return
        if self.count == self.capacity:
            old = self.ring[self.head]
            i = bisect_left(self.sorted, old)
            del self.sorted[i]
            self.count -= 1
            self.sum -= old
        self.ring[self.head] = ms
        self.head = (self.head + 1) % self.capacity
        j = bisect_left(self.sorted, ms)
        self.sorted.insert(j, ms)
        self.count += 1
        self.sum += ms
        if self.head == 0:
            self.sum = 0.0
            for k in range(self.count):
                self.sum += self.ring[k]

    def quantile(self, q: float) -> float:
        if self.count == 0:
            return 0
        return self.sorted[min(self.count, max(1, math.ceil(q * self.count))) - 1]

    def mean(self) -> float:
        return 0 if self.count == 0 else self.sum / self.count

    def stats(self) -> dict:
        return {
            "count": self.count, "mean": self.mean(), "p50": self.quantile(0.5), "p95": self.quantile(0.95),
            "p99": self.quantile(0.99), "min": self.quantile(0), "max": self.quantile(1),
        }

    def reset(self) -> None:
        self.count = 0
        self.head = 0
        self.sum = 0.0
        self.sorted = []
        self.ring = [0.0] * self.capacity


def create_frame_sampler(capacity: int) -> FrameSampler:
    return FrameSampler(capacity)


# --- ai/fsm -----------------------------------------------------------------------------------------------


class StateMachine:
    """A table-driven state machine. Hooks may send events; those are queued until the transition ends."""

    def __init__(self, options: dict):
        self.initial = options["initial"]
        self.transitions = options["transitions"]
        self.on_enter: Optional[Callable] = options.get("onEnter")
        self.on_exit: Optional[Callable] = options.get("onExit")
        self.state = self.initial
        self.previous = None
        self.timeInState = 0
        self.rejected = 0
        self._busy = False
        self._queued: list = []

    def _target(self, event: str):
        row = self.transitions.get(self.state)
        if row is not None and event in row:
            return row[event]
        return None

    def can(self, event: str) -> bool:
        return self._target(event) is not None

    def _apply(self, event: str) -> bool:
        to = self._target(event)
        if to is None:
            self.rejected += 1
            return False
        frm = self.state
        if self.on_exit:
            self.on_exit(frm, to, event)
        self.previous = frm
        self.state = to
        self.timeInState = 0
        if self.on_enter:
            self.on_enter(to, frm, event)
        return True

    def send(self, event: str) -> bool:
        if self._busy:
            self._queued.append(event)
            return False
        self._busy = True
        try:
            moved = self._apply(event)
            i = 0
            while i < len(self._queued):
                if i >= 1024:
                    raise RuntimeError("state machine hooks sent more than 1024 chained events")
                self._apply(self._queued[i])
                i += 1
            return moved
        finally:
            self._busy = False
            self._queued.clear()

    def tick(self) -> None:
        self.timeInState += 1

    def reset(self, to: Any = None, time_in_state: float = 0) -> None:
        self.state = self.initial if to is None else to
        self.previous = None
        self.timeInState = max(0, int(time_in_state)) if math.isfinite(time_in_state) else 0


def create_state_machine(options: dict) -> StateMachine:
    return StateMachine(options)


# --- ai/behavior ------------------------------------------------------------------------------------------


class BtRun:
    def __init__(self, blackboard: Any):
        self.blackboard = blackboard
        self.tick = 0
        self.time = 0.0
        self.memory: dict = {}


def create_bt_run(blackboard: Any) -> BtRun:
    return BtRun(blackboard)


class BtNode:
    """A behavior tree node. Memory lives in the run and is keyed by node identity."""

    def __init__(self, kind: str, children: list, run_fn: Callable, halt_fn: Optional[Callable] = None):
        self.kind = kind
        self.children = children
        self._run = run_fn
        self._halt = halt_fn

    def run(self, r: BtRun) -> str:
        return self._run(r, self)

    def halt(self, r: BtRun) -> None:
        if self._halt is not None:
            self._halt(r, self)
            return
        r.memory.pop(self, None)
        for c in self.children:
            c.halt(r)


def tick_tree(root: BtNode, run: BtRun, dt: float = 1) -> str:
    run.time += dt
    status = root.run(run)
    run.tick += 1
    return status


def _composite(kind: str, children: list, stop_on: str) -> BtNode:
    done = "success" if stop_on == "failure" else "failure"

    def run_fn(r: BtRun, self_node: BtNode) -> str:
        for i in range(r.memory.get(self_node, 0), len(children)):
            s = children[i].run(r)
            if s == "running":
                r.memory[self_node] = i
                return s
            if s == stop_on:
                r.memory.pop(self_node, None)
                return s
        r.memory.pop(self_node, None)
        return done

    return BtNode(kind, children, run_fn)


def sequence(*children: BtNode) -> BtNode:
    return _composite("sequence", list(children), "failure")


def selector(*children: BtNode) -> BtNode:
    return _composite("selector", list(children), "success")


def inverter(child: BtNode) -> BtNode:
    def run_fn(r: BtRun, _self: BtNode) -> str:
        s = child.run(r)
        if s == "running":
            return s
        return "failure" if s == "success" else "success"

    return BtNode("inverter", [child], run_fn)


def repeat(times: int, child: BtNode) -> BtNode:
    def run_fn(r: BtRun, self_node: BtNode) -> str:
        s = child.run(r)
        if s == "running":
            return s
        if s == "failure":
            r.memory.pop(self_node, None)
            return s
        n = r.memory.get(self_node, 0) + 1
        if n >= times:
            r.memory.pop(self_node, None)
            return "success"
        r.memory[self_node] = n
        return "running"

    return BtNode("repeat", [child], run_fn)


def action(act: Callable) -> BtNode:
    return BtNode("action", [], lambda r, _self: act(r.blackboard, r))


# --- persistence/save -------------------------------------------------------------------------------------


class MemoryStorage:
    """In-memory slot storage. `items` may be pre-filled with saved text, as the fixtures do."""

    def __init__(self, items: Optional[dict] = None):
        self.items = dict(items or {})

    def getItem(self, key: str) -> Optional[str]:
        return self.items.get(key)

    def setItem(self, key: str, value: str) -> None:
        self.items[key] = str(value)

    def removeItem(self, key: str) -> None:
        self.items.pop(key, None)


def fnv1a(text: str) -> int:
    """32-bit FNV-1a over UTF-16 code units, as the reference hashes them."""
    h = 0x811C9DC5
    data = text.encode("utf-16-le")
    for i in range(0, len(data), 2):
        unit = data[i] | (data[i + 1] << 8)
        h = i32(h ^ unit)
        h = imul(h, 0x01000193)
    return h & 0xFFFFFFFF


PATTERN = re.compile(r"^gds:(\d+):([0-9a-f]{8}):")


class SaveSystem:
    def __init__(self, options: dict):
        self.key = options["key"]
        self.version = options["version"]
        if not is_integer(self.version) or self.version < 1:
            raise ValueError("save version must be a positive integer")
        self.migrations = {int(k): v for k, v in (options.get("migrations") or {}).items()}
        self.storage = options.get("storage") or MemoryStorage()
        self.validate = options.get("validate")

    def encode(self, data: Any) -> str:
        text = json.dumps(data, separators=(",", ":"), ensure_ascii=False)
        return f"gds:{self.version}:{fnv1a(f'{self.version}:{text}'):08x}:{text}"

    def decode(self, text: str) -> dict:
        m = PATTERN.match(text)
        if not m:
            return {"ok": False, "problem": "malformed", "version": None}
        frm = int(m.group(1))
        body = text[len(m.group(0)):]
        if fnv1a(f"{frm}:{body}") != int(m.group(2), 16):
            return {"ok": False, "problem": "checksum", "version": frm}
        if frm > self.version:
            return {"ok": False, "problem": "future-version", "version": frm}
        if frm < 1:
            return {"ok": False, "problem": "malformed", "version": frm}
        try:
            data = json.loads(body)
        except ValueError:
            return {"ok": False, "problem": "malformed", "version": frm}
        for v in range(frm, self.version):
            step = self.migrations.get(v)
            if step is None:
                return {"ok": False, "problem": "missing-migration", "version": frm,
                        "detail": f"no migration from version {v}"}
            try:
                data = step(data)
            except Exception as e:  # a migration that throws fails the load, as in the reference
                return {"ok": False, "problem": "migration-failed", "version": frm, "detail": f"version {v}: {e}"}
            if data is None:
                return {"ok": False, "problem": "migration-failed", "version": frm,
                        "detail": f"version {v}: migration returned undefined"}
        if self.validate and not self.validate(data):
            return {"ok": False, "problem": "invalid", "version": frm}
        return {"ok": True, "data": data, "version": self.version, "migratedFrom": None if frm == self.version else frm}

    def read(self) -> dict:
        text = self.storage.getItem(self.key)
        if text is None:
            return {"ok": False, "problem": "missing", "version": None}
        return self.decode(text)

    def save(self, data: Any) -> bool:
        try:
            self.storage.setItem(self.key, self.encode(data))
            return True
        except Exception:
            return False

    def clear(self) -> None:
        self.storage.removeItem(self.key)


def create_save_system(options: dict) -> SaveSystem:
    return SaveSystem(options)


PORTS_SYSTEMS: dict = {
    "kit/loop": {"FixedStepClock": create_fixed_step_clock},
    "kit/budget": {"createFrameSampler": create_frame_sampler},
    "kit/fsm": {"createStateMachine": create_state_machine},
    "kit/behavior": {"createBtRun": create_bt_run, "tickTree": tick_tree, "sequence": sequence,
                     "selector": selector, "inverter": inverter, "repeat": repeat, "action": action},
    "kit/save": {"createSaveSystem": create_save_system},
}
