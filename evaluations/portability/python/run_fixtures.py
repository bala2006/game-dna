"""Runs the language-neutral GameDNA fixtures against the Python ports.

    python3 evaluations/portability/python/run_fixtures.py

Reads every library/gamedna/modules/<category>/<name>/fixtures.json and runs each case whose functions this
port implements. A case that needs something not ported (a three.js object, a module without a port, or a
value form the runner does not resolve) is reported as skipped. Nothing is reported as passed unless it ran.
Results are written to evaluations/portability/results/python-fixtures.json.

Case forms understood here match tests/fixture-runner.mjs: "call", "construct" with "steps", and the
legacy "scenario" forms for health and voices.
"""

import json
import math
import platform
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
sys.path.insert(0, str(HERE))

import gamedna_ports as g  # noqa: E402
import gamedna_kit as k  # noqa: E402
import gamedna_systems as sy  # noqa: E402
import gamedna_feel as fe  # noqa: E402
import gamedna_nav as nv  # noqa: E402
import gamedna_more as mo  # noqa: E402
import gamedna_world as wo  # noqa: E402
import gamedna_rooms as ro  # noqa: E402
import gamedna_inventory as iv  # noqa: E402

MODULES = REPO / "library" / "gamedna" / "modules"


class Unsupported(Exception):
    """The case needs something this port does not implement. It is skipped, not passed."""


# Ports by module id. The two files keep their own tables; the kit table wins on any shared name.
def merge_tables(*tables: dict) -> dict:
    """Combines port tables module by module, so two files can each add functions to one module."""
    out: dict = {}
    for table in tables:
        for module, fns in table.items():
            out.setdefault(module, {}).update(fns)
    return out


PORTS = merge_tables(
    {
        "kit/health": {"resolveDamage": g.resolve_damage},
        "kit/shots": {"clampPitch": g.clamp_pitch, "shotPose": g.shot_pose, "approach": g.approach,
                      "pullInForOcclusion": g.pull_in_for_occlusion},
    },
    k.PORTS,
    sy.PORTS_SYSTEMS,
    fe.PORTS_FEEL,
    nv.PORTS_NAV,
    mo.PORTS_MORE,
    wo.PORTS_WORLD,
    ro.PORTS_ROOMS,
    iv.PORTS_INVENTORY,
)

# Named functions the fixtures reference through { "$fn": name }.
FNS = {
    "success": lambda *_: "success",
    "failure": lambda *_: "failure",
    "running": lambda *_: "running",
    "zero": lambda *_: 0,
    "half": lambda *_: 0.5,
    "counter": lambda: {"n": 0},
    "resetCounter": lambda o: o.__setitem__("n", 0),
    "migrateV1": lambda d: {**d, "lives": 3},
    "isSaveV2": lambda d: isinstance(d, dict) and isinstance(d.get("lives"), (int, float)),
}

# Value forms that need an object this port does not have. Seeing one makes the case unsupported.
UNSUPPORTED_FORMS = ("$camera", "$mesh", "$object", "$view")


def module_for(fixture_module: str, case_module):
    """Maps a module reference in a fixture to a port table key. Folder references like "ai/behavior" name kit/behavior."""
    if not case_module:
        return fixture_module
    if "/" in case_module and not case_module.startswith("kit/"):
        return "kit/" + case_module.rsplit("/", 1)[1]
    return case_module


class Ctx:
    def __init__(self):
        self.self = None
        self.vars = {}
        self.nodes = {}


def build_node(v: dict, ctx: Ctx):
    """Behavior tree nodes. A node built from the same spec within a case is reused, so repeat memory persists."""
    key = json.dumps(v, sort_keys=True)
    if key in ctx.nodes:
        return ctx.nodes[key]
    kind = v["$node"]
    if kind == "action":
        node = sy.action(resolve(v["act"], ctx))
    else:
        kids = [resolve(c, ctx) for c in v.get("children", [])]
        if kind == "sequence":
            node = sy.sequence(*kids)
        elif kind == "selector":
            node = sy.selector(*kids)
        elif kind == "inverter":
            node = sy.inverter(kids[0])
        elif kind == "repeat":
            node = sy.repeat(v["times"], kids[0])
        else:
            raise Unsupported(f"$node {kind}")
    ctx.nodes[key] = node
    return node


def resolve(v, ctx: Ctx):
    if isinstance(v, list):
        return [resolve(x, ctx) for x in v]
    if not isinstance(v, dict):
        return v
    if "$rng" in v:
        return PORTS["kit/random"]["createRng"](v["$rng"])
    if "$fn" in v:
        if v["$fn"] not in FNS:
            raise Unsupported(f"$fn {v['$fn']}")
        return FNS[v["$fn"]]
    if "$grid" in v:
        spec = v["$grid"]
        grid = nv.create_grid(spec["width"], spec["height"])
        for x, y in spec.get("walls", []):
            nv.set_cost(grid, x, y, 0)
        return grid
    if "$memoryStorage" in v:
        value = v["$memoryStorage"]
        return sy.MemoryStorage(value if isinstance(value, dict) else None)
    if "$node" in v:
        return build_node(v, ctx)
    if "$self" in v:
        if ctx.self is None:
            raise Unsupported("$self outside a constructed case")
        return ctx.self
    if "$var" in v:
        if v["$var"] not in ctx.vars:
            raise Unsupported(f"unknown $var {v['$var']}")
        return ctx.vars[v["$var"]]
    for form in UNSUPPORTED_FORMS:
        if form in v:
            raise Unsupported(form)
    return {key: resolve(x, ctx) for key, x in v.items()}


def near(actual, expected, tol, where):
    if isinstance(expected, dict) and "$length" in expected:
        if not hasattr(actual, "__len__"):
            raise AssertionError(f"{where}: expected a length, got {actual!r}")
        near(len(actual), expected["$length"], tol, f"{where}.length")
        return
    if isinstance(expected, bool) or expected is None or isinstance(expected, str):
        if actual != expected:
            raise AssertionError(f"{where}: expected {expected!r}, got {actual!r}")
        return
    if isinstance(expected, (int, float)):
        if not isinstance(actual, (int, float)) or isinstance(actual, bool) or not math.isfinite(actual) or abs(actual - expected) > tol:
            raise AssertionError(f"{where}: expected {expected}, got {actual}")
        return
    if isinstance(expected, list):
        if not isinstance(actual, list) or len(actual) != len(expected):
            raise AssertionError(f"{where}: expected list {expected}, got {actual!r}")
        for i, e in enumerate(expected):
            near(actual[i], e, tol, f"{where}[{i}]")
        return
    if isinstance(expected, dict):
        for key, v in expected.items():
            if isinstance(actual, dict):
                if key not in actual:
                    raise AssertionError(f"{where}.{key}: missing")
                near(actual[key], v, tol, f"{where}.{key}")
            else:
                near(getattr(actual, key), v, tol, f"{where}.{key}")
        return
    raise AssertionError(f"{where}: unsupported expectation {expected!r}")


def lookup(module_key: str, name: str):
    fn = PORTS.get(module_key, {}).get(name)
    if fn is None:
        raise Unsupported(f"{module_key}.{name} is not ported")
    return fn


def read_attr(obj, name):
    if isinstance(obj, dict):
        return obj[name]
    return getattr(obj, name)


def write_attr(obj, name, value):
    if isinstance(obj, dict):
        obj[name] = value
    else:
        setattr(obj, name, value)


def run_call(fx_module: str, c: dict, tol: float):
    module_key = module_for(fx_module, c.get("module"))
    fn = lookup(module_key, c["call"])
    ctx = Ctx()
    result = fn(*resolve(c.get("args", []), ctx))
    near(result, c["expect"], tol, c["id"])


def run_construct(fx_module: str, c: dict, tol: float):
    spec = c["construct"]
    ctx = Ctx()
    factory = lookup(module_for(fx_module, spec.get("module")), spec["fn"])
    ctx.self = factory(*resolve(spec.get("args", []), ctx))
    for i, step in enumerate(c["steps"]):
        where = f"{c['id']}#{i}"
        if "fn" in step:
            fn = lookup(module_for(fx_module, step.get("module")), step["fn"])
            r = fn(*resolve(step.get("args", []), ctx))
        elif "method" in step:
            method = getattr(ctx.self, step["method"], None)
            if method is None:
                raise Unsupported(f"no method {step['method']}")
            r = method(*resolve(step.get("args", []), ctx))
        elif "get" in step:
            r = read_attr(ctx.self, step["get"])
        elif "set" in step:
            for key, value in resolve(step["set"], ctx).items():
                write_attr(ctx.self, key, value)
            continue
        else:
            raise AssertionError(f"{where}: a step needs fn, method, get or set")
        if "save" in step:
            ctx.vars[step["save"]] = r
        if "expect" in step:
            near(r, step["expect"], tol, where)


def run_health(c, tol):
    h = g.Health(**_health_args(c["create"]))
    for i, s in enumerate(c["steps"]):
        where = f"{c['id']}#{i}"
        if s["op"] == "damage":
            near(h.damage(s["amount"]), s["expect"], tol, where)
        elif s["op"] == "heal":
            near(h.heal(s["amount"]), s["expect"], tol, where)
        elif s["op"] == "tick":
            for _ in range(s.get("times", 1)):
                h.tick()
        elif s["op"] == "expect":
            near({"current": h.current, "alive": h.alive}, {"current": s["current"], "alive": s["alive"]}, tol, where)
        else:
            raise AssertionError(f"{where}: unknown op {s['op']}")


def _health_args(create):
    return {
        "max_hp": create["max"],
        "start": create.get("start"),
        "invulnerable_ticks": create.get("invulnerableTicks", 0),
    }


def run_voices(c, tol):
    create = c["create"]
    v = g.Voices(limit=create["limit"], per_key_limit=create.get("perKeyLimit", math.inf))
    for i, s in enumerate(c["steps"]):
        where = f"{c['id']}#{i}"
        if s["op"] == "play":
            r = v.play(s["key"], s["priority"])
            stolen = r["stolen"].key if r["stolen"] is not None else None
            near({"accepted": r["accepted"], "stolen": stolen}, s["expect"], tol, where)
        elif s["op"] == "active":
            near([x.key for x in v.active()], s["keys"], tol, where)
        else:
            raise AssertionError(f"{where}: unknown op {s['op']}")


def run_case(fx_module: str, c: dict, tol: float) -> str:
    """Returns "passed" or "skipped"; raises on a failed expectation."""
    if "call" in c:
        run_call(fx_module, c, tol)
    elif c.get("scenario") == "health":
        run_health(c, tol)
    elif c.get("scenario") == "voices":
        run_voices(c, tol)
    elif "construct" in c:
        run_construct(fx_module, c, tol)
    else:
        raise Unsupported("unknown case form")
    return "passed"


def main():
    results = {"runtime": f"python {platform.python_version()}", "modules": {}}
    total_pass = total_fail = total_skip = 0
    for fixtures in sorted(MODULES.glob("*/*/fixtures.json")):
        fx = json.loads(fixtures.read_text())
        tol = fx.get("tolerance", 0)
        passed, failed, skipped = 0, 0, 0
        failures, skips = [], []
        for c in fx["cases"]:
            try:
                run_case(fx["module"], c, tol)
                passed += 1
            except Unsupported as e:
                skipped += 1
                skips.append({"id": c["id"], "reason": str(e)})
            except (AssertionError, ValueError, KeyError, TypeError, IndexError) as e:
                failed += 1
                failures.append({"id": c["id"], "error": f"{type(e).__name__}: {e}"})
        results["modules"][fx["module"]] = {
            "passed": passed, "failed": failed, "skipped": skipped, "failures": failures, "skips": skips,
        }
        total_pass += passed
        total_fail += failed
        total_skip += skipped
        print(f"{fx['module']}: passed {passed}, failed {failed}, skipped {skipped}")
    results["totals"] = {"passed": total_pass, "failed": total_fail, "skipped": total_skip}
    out = REPO / "evaluations" / "portability" / "results"
    out.mkdir(parents=True, exist_ok=True)
    (out / "python-fixtures.json").write_text(json.dumps(results, indent=2) + "\n")
    print(f"total: passed {total_pass}, failed {total_fail}, skipped {total_skip}")
    return 1 if total_fail else 0


if __name__ == "__main__":
    sys.exit(main())
