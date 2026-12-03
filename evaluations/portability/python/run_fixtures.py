"""Runs the language-neutral GameDNA fixtures against the Python ports.

    python3 evaluations/portability/python/run_fixtures.py

Reads every library/gamedna/modules/<category>/<name>/fixtures.json, runs the cases the ports implement,
and reports any case the ports do not implement as skipped. Nothing is reported as passed unless it ran.
Results are written to evaluations/portability/results/python-fixtures.json.
"""

import json
import math
import os
import platform
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
sys.path.insert(0, str(HERE))

import gamedna_ports as g  # noqa: E402

MODULES = REPO / "library" / "gamedna" / "modules"


def near(actual, expected, tol, where):
    if isinstance(expected, bool) or expected is None or isinstance(expected, str):
        if actual != expected:
            raise AssertionError(f"{where}: expected {expected!r}, got {actual!r}")
        return
    if isinstance(expected, (int, float)):
        if not isinstance(actual, (int, float)) or not math.isfinite(actual) or abs(actual - expected) > tol:
            raise AssertionError(f"{where}: expected {expected}, got {actual}")
        return
    if isinstance(expected, list):
        if not isinstance(actual, list) or len(actual) != len(expected):
            raise AssertionError(f"{where}: expected list {expected}, got {actual}")
        for i, e in enumerate(expected):
            near(actual[i], e, tol, f"{where}[{i}]")
        return
    if isinstance(expected, dict):
        for k, v in expected.items():
            near(actual.get(k) if isinstance(actual, dict) else getattr(actual, k), v, tol, f"{where}.{k}")
        return
    raise AssertionError(f"{where}: unsupported expectation {expected!r}")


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


def run_pure(c, tol):
    fn = g.PURE_FUNCTIONS.get(c["call"])
    if fn is None:
        return None
    result = fn(*c["args"])
    near(result, c["expect"], tol, c["id"])
    return True


def main():
    results = {"runtime": f"python {platform.python_version()}", "modules": {}}
    total_pass = total_fail = total_skip = 0
    for fixtures in sorted(MODULES.glob("*/*/fixtures.json")):
        fx = json.loads(fixtures.read_text())
        tol = fx.get("tolerance", 0)
        passed, failed, skipped, failures = 0, 0, 0, []
        for c in fx["cases"]:
            try:
                if "call" in c:
                    ran = run_pure(c, tol)
                    if ran is None:
                        skipped += 1
                        continue
                elif c.get("scenario") == "health":
                    run_health(c, tol)
                elif c.get("scenario") == "voices":
                    run_voices(c, tol)
                else:
                    skipped += 1
                    continue
                passed += 1
            except (AssertionError, ValueError, KeyError) as e:
                failed += 1
                failures.append({"id": c["id"], "error": str(e)})
        results["modules"][fx["module"]] = {"passed": passed, "failed": failed, "skipped": skipped, "failures": failures}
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
