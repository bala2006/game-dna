// Runs the language-neutral GameDNA fixtures against the C# ports in Ports.cs.
//
//   dotnet run --project evaluations/portability/csharp
//
// Reads every library/gamedna/modules/<category>/<name>/fixtures.json and runs each case whose module and
// functions are ported here. Other cases are reported as skipped with a reason. Results are written to
// evaluations/portability/results/csharp-fixtures.json. The exit code is 1 when any ported case fails.
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace GameDna.Portability;

internal sealed class NotSupported : Exception
{
    public NotSupported(string message) : base(message) { }
}

internal sealed class FnRef
{
    public FnRef(string name) { Name = name; }
    public string Name { get; }
}

internal static class Program
{
    private static readonly JsonSerializerOptions Json = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
    };

    private static readonly HashSet<string> Modules = new()
    {
        "kit/random", "kit/steering", "kit/events", "kit/pool", "kit/input",
    };

    private static int Main()
    {
        string repo = FindRepo();
        string modulesDir = Path.Combine(repo, "library", "gamedna", "modules");
        var moduleResults = new JsonObject();
        int passed = 0, failed = 0, skipped = 0;

        foreach (string file in Directory.GetFiles(modulesDir, "fixtures.json", SearchOption.AllDirectories).OrderBy(f => f, StringComparer.Ordinal))
        {
            var fx = JsonNode.Parse(File.ReadAllText(file))!.AsObject();
            string module = fx["module"]!.GetValue<string>();
            if (!Modules.Contains(module)) continue;
            double tol = fx["tolerance"] is null ? 0 : fx["tolerance"]!.GetValue<double>();
            int p = 0, f = 0, s = 0;
            var failures = new JsonArray();
            var skips = new JsonArray();
            foreach (JsonNode? caseNode in fx["cases"]!.AsArray())
            {
                var c = caseNode!.AsObject();
                string id = c["id"]!.GetValue<string>();
                try
                {
                    RunCase(module, c, tol);
                    p++;
                }
                catch (NotSupported e)
                {
                    s++;
                    skips.Add(new JsonObject { ["id"] = id, ["reason"] = e.Message });
                }
                catch (Exception e)
                {
                    f++;
                    failures.Add(new JsonObject { ["id"] = id, ["error"] = $"{e.GetType().Name}: {e.Message}" });
                }
            }
            moduleResults[module] = new JsonObject
            {
                ["passed"] = p, ["failed"] = f, ["skipped"] = s, ["failures"] = failures, ["skips"] = skips,
            };
            passed += p;
            failed += f;
            skipped += s;
            Console.WriteLine($"{module}: passed {p}, failed {f}, skipped {s}");
        }

        var results = new JsonObject
        {
            ["runtime"] = $"dotnet {Environment.Version}",
            ["modules"] = moduleResults,
            ["totals"] = new JsonObject { ["passed"] = passed, ["failed"] = failed, ["skipped"] = skipped },
        };
        string outDir = Path.Combine(repo, "evaluations", "portability", "results");
        Directory.CreateDirectory(outDir);
        File.WriteAllText(Path.Combine(outDir, "csharp-fixtures.json"), results.ToJsonString(new JsonSerializerOptions { WriteIndented = true }) + "\n");
        Console.WriteLine($"total: passed {passed}, failed {failed}, skipped {skipped}");
        return failed > 0 ? 1 : 0;
    }

    private static string FindRepo()
    {
        var dir = new DirectoryInfo(Directory.GetCurrentDirectory());
        while (dir is not null && !Directory.Exists(Path.Combine(dir.FullName, "library", "gamedna", "modules")))
            dir = dir.Parent;
        return dir?.FullName ?? throw new InvalidOperationException("repository root not found");
    }

    // --- case execution ----------------------------------------------------------------------------------

    private sealed class Ctx
    {
        public object? Self;
        public readonly Dictionary<string, object?> Vars = new();
    }

    private static void RunCase(string fxModule, JsonObject c, double tol)
    {
        var ctx = new Ctx();
        string id = c["id"]!.GetValue<string>();
        if (c.ContainsKey("call"))
        {
            string module = ModuleFor(fxModule, c["module"]);
            var args = Args(c["args"], ctx);
            object? result = CallFunction(module, c["call"]!.GetValue<string>(), args);
            Compare(Serialize(result), c["expect"], tol, id);
            return;
        }
        if (c.ContainsKey("construct"))
        {
            var spec = c["construct"]!.AsObject();
            string module = ModuleFor(fxModule, spec["module"]);
            ctx.Self = Construct(module, spec["fn"]!.GetValue<string>(), Args(spec["args"], ctx));
            int index = 0;
            foreach (JsonNode? stepNode in c["steps"]!.AsArray())
            {
                var step = stepNode!.AsObject();
                string where = $"{id}#{index++}";
                object? r;
                if (step.ContainsKey("fn"))
                {
                    string m = ModuleFor(fxModule, step["module"]);
                    r = CallFunction(m, step["fn"]!.GetValue<string>(), Args(step["args"], ctx));
                }
                else if (step.ContainsKey("method"))
                {
                    r = Invoke(ctx.Self, step["method"]!.GetValue<string>(), Args(step["args"], ctx));
                }
                else if (step.ContainsKey("get"))
                {
                    r = Property(ctx.Self, step["get"]!.GetValue<string>());
                }
                else
                {
                    throw new NotSupported("step form not ported");
                }
                if (step.ContainsKey("save")) ctx.Vars[step["save"]!.GetValue<string>()] = r;
                if (step.ContainsKey("expect")) Compare(Serialize(r), step["expect"], tol, where);
            }
            return;
        }
        throw new NotSupported("case form not ported");
    }

    private static string ModuleFor(string fixtureModule, JsonNode? caseModule)
    {
        if (caseModule is null) return fixtureModule;
        string name = caseModule.GetValue<string>();
        if (name.Contains('/') && !name.StartsWith("kit/", StringComparison.Ordinal))
            return "kit/" + name.Split('/').Last();
        return name;
    }

    private static object?[] Args(JsonNode? node, Ctx ctx)
    {
        if (node is null) return Array.Empty<object?>();
        return node.AsArray().Select(a => Arg(a, ctx)).ToArray();
    }

    private static object? Arg(JsonNode? node, Ctx ctx)
    {
        if (node is JsonObject o)
        {
            if (o.ContainsKey("$fn")) return new FnRef(o["$fn"]!.GetValue<string>());
            if (o.ContainsKey("$var"))
            {
                string name = o["$var"]!.GetValue<string>();
                if (!ctx.Vars.ContainsKey(name)) throw new NotSupported($"unknown $var {name}");
                return ctx.Vars[name];
            }
            if (o.ContainsKey("$self")) return ctx.Self ?? throw new NotSupported("$self outside a constructed case");
            if (o.ContainsKey("$rng")) return new Rng(Ports.NormalizeSeed(o["$rng"]!.GetValue<double>()) ^ 0x9E3779B9u);
            foreach (string form in new[] { "$camera", "$mesh", "$object", "$view", "$grid", "$node", "$memoryStorage" })
                if (o.ContainsKey(form)) throw new NotSupported($"{form} is not ported");
        }
        return node;
    }

    // --- functions and constructors ----------------------------------------------------------------------

    private static double Num(object? v) => v switch
    {
        JsonNode n => n.GetValue<double>(),
        double d => d,
        int i => i,
        _ => throw new InvalidCastException($"expected a number, got {v}"),
    };

    private static Vec2 ToVec2(object? v)
    {
        var o = (JsonObject)v!;
        return new Vec2(o["x"]!.GetValue<double>(), o["y"]!.GetValue<double>());
    }

    private static Agent ToAgent(object? v)
    {
        var o = (JsonObject)v!;
        return new Agent
        {
            X = o["x"]!.GetValue<double>(), Y = o["y"]!.GetValue<double>(),
            Vx = o["vx"]!.GetValue<double>(), Vy = o["vy"]!.GetValue<double>(),
        };
    }

    private static object? CallFunction(string module, string name, object?[] a)
    {
        switch (module, name)
        {
            case ("kit/random", "clamp"): return Ports.Clamp(Num(a[0]), Num(a[1]), Num(a[2]));
            case ("kit/random", "lerp"): return Ports.Lerp(Num(a[0]), Num(a[1]), Num(a[2]));
            case ("kit/random", "smoothstep"): return Ports.Smoothstep(Num(a[0]), Num(a[1]), Num(a[2]));
            case ("kit/random", "ease"): return Ports.Ease(Num(a[0]), Num(a[1]));
            case ("kit/random", "deriveSeed"): return (double)Ports.DeriveSeed(Num(a[0]), ((JsonNode)a[1]!).GetValue<string>());
            case ("kit/random", "createRng"): return new Rng(Ports.NormalizeSeed(Num(a[0])) ^ 0x9E3779B9u);

            case ("kit/steering", "seek"):
                return Steering.Seek(ToAgent(a[0]), ToVec2(a[1]), Num(a[2]), a.Length > 3 ? Num(a[3]) : 0);
            case ("kit/steering", "flee"):
                return Steering.Flee(ToAgent(a[0]), ToVec2(a[1]), Num(a[2]), a.Length > 4 ? Num(a[4]) : double.PositiveInfinity);
            case ("kit/steering", "arrive"):
                return Steering.Arrive(ToAgent(a[0]), ToVec2(a[1]), Num(a[2]), Num(a[3]));
            case ("kit/steering", "combine"):
                return Steering.Combine(
                    ((JsonArray)a[0]!).Select(p => (ToVec2(p!.AsArray()[0]), p!.AsArray()[1]!.GetValue<double>())).ToList(),
                    Num(a[1]));
            case ("kit/steering", "integrate"):
                return Steering.Integrate(ToAgent(a[0]), ToVec2(a[1]), Num(a[2]), Num(a[3]));

            case ("kit/input", "radialDeadzone"):
                return InputHelpers.RadialDeadzone(Num(a[0]), Num(a[1]), a.Length > 2 ? Num(a[2]) : 0.15);
            case ("kit/input", "keyLabel"):
                return InputHelpers.KeyLabel(((JsonNode)a[0]!).GetValue<string>());
        }
        throw new NotSupported($"{module}.{name} is not ported");
    }

    private static object Construct(string module, string name, object?[] a)
    {
        switch (module, name)
        {
            case ("kit/random", "createRng"):
                return new Rng(Ports.NormalizeSeed(Num(a[0])) ^ 0x9E3779B9u);

            case ("kit/events", "createEventQueue"):
            {
                var o = a.Length > 0 ? (JsonObject)a[0]! : new JsonObject();
                int capacity = o["capacity"] is null ? 1024 : o["capacity"]!.GetValue<int>();
                IEnumerable<string>? allowed = o["allowed"] is JsonArray arr ? arr.Select(x => x!.GetValue<string>()) : null;
                return new EventQueue(capacity, allowed);
            }

            case ("kit/pool", "createPool"):
            {
                var o = (JsonObject)a[0]!;
                var create = o["create"] as JsonObject;
                var reset = o["reset"] as JsonObject;
                if (create is null || create["$fn"]?.GetValue<string>() != "counter")
                    throw new NotSupported("pool create must be the counter function");
                Action<Dictionary<string, double>>? resetFn = null;
                if (reset is not null)
                {
                    if (reset["$fn"]?.GetValue<string>() != "resetCounter") throw new NotSupported("pool reset must be resetCounter");
                    resetFn = d => d["n"] = 0;
                }
                int initial = o["initial"] is null ? 0 : o["initial"]!.GetValue<int>();
                int max = o["max"]!.GetValue<int>();
                bool recycle = o["whenFull"]?.GetValue<string>() == "recycle-oldest";
                return new Pool<Dictionary<string, double>>(() => new Dictionary<string, double> { ["n"] = 0 }, resetFn, initial, max, recycle);
            }
        }
        throw new NotSupported($"{module}.{name} is not ported");
    }

    private static object? Invoke(object? target, string method, object?[] a)
    {
        switch (target)
        {
            case Rng rng when method == "next": return rng.Next();
            case Rng rng when method == "int": return rng.Int(Num(a[0]), Num(a[1]));
            case EventQueue q when method == "emit":
                return q.Emit(((JsonNode)a[0]!).GetValue<string>(), a.Length > 1 ? (JsonNode?)a[1] : null);
            case EventQueue q when method == "drain": return q.Drain();
            case Pool<Dictionary<string, double>> p when method == "acquire": return p.Acquire();
            case Pool<Dictionary<string, double>> p when method == "release": return p.Release((Dictionary<string, double>)a[0]!);
            case Pool<Dictionary<string, double>> p when method == "releaseAll": p.ReleaseAll(); return null;
        }
        throw new NotSupported($"method {method} is not ported");
    }

    private static object? Property(object? target, string name)
    {
        switch (target)
        {
            case EventQueue q when name == "size": return q.Size;
            case EventQueue q when name == "dropped": return q.Dropped;
            case EventQueue q when name == "rejected": return q.Rejected;
            case Pool<Dictionary<string, double>> p when name == "size": return p.Size;
            case Pool<Dictionary<string, double>> p when name == "inUse": return p.InUse;
            case Pool<Dictionary<string, double>> p when name == "max": return p.Max;
        }
        throw new NotSupported($"property {name} is not ported");
    }

    // --- comparison ------------------------------------------------------------------------------------

    private static JsonNode? Serialize(object? v) => v is null ? null : JsonSerializer.SerializeToNode(v, Json);

    /// <summary>Same rules as the TypeScript and Python runners: numbers within the tolerance, other values exact, objects by the keys named.</summary>
    private static void Compare(JsonNode? actual, JsonNode? expected, double tol, string where)
    {
        if (expected is null)
        {
            if (actual is not null) throw new MismatchException($"{where}: expected null, got {actual.ToJsonString()}");
            return;
        }
        if (expected is JsonArray ea)
        {
            if (actual is not JsonArray aa || aa.Count != ea.Count)
                throw new MismatchException($"{where}: expected {expected.ToJsonString()}, got {actual?.ToJsonString() ?? "null"}");
            for (int i = 0; i < ea.Count; i++) Compare(aa[i], ea[i], tol, $"{where}[{i}]");
            return;
        }
        if (expected is JsonObject eo)
        {
            if (eo.ContainsKey("$length"))
            {
                if (actual is not JsonArray lenArr) throw new MismatchException($"{where}: expected a length, got {actual?.ToJsonString() ?? "null"}");
                Compare(JsonValue.Create(lenArr.Count), eo["$length"], tol, $"{where}.length");
                return;
            }
            foreach (var kv in eo)
            {
                JsonNode? sub = actual is JsonObject ao ? ao[kv.Key] : null;
                if (actual is not JsonObject && actual is not null) throw new MismatchException($"{where}: expected an object, got {actual.ToJsonString()}");
                Compare(sub, kv.Value, tol, $"{where}.{kv.Key}");
            }
            return;
        }
        string text = expected.ToJsonString();
        if (text == "true" || text == "false")
        {
            if (actual is null || actual.ToJsonString() != text) throw new MismatchException($"{where}: expected {text}, got {actual?.ToJsonString() ?? "null"}");
            return;
        }
        if (text.StartsWith('"'))
        {
            string want = expected.GetValue<string>();
            string? got = actual?.GetValue<string>();
            if (got != want) throw new MismatchException($"{where}: expected {text}, got {actual?.ToJsonString() ?? "null"}");
            return;
        }
        double wantNum = expected.GetValue<double>();
        double gotNum = actual is null ? double.NaN : actual.GetValue<double>();
        if (!double.IsFinite(gotNum) || Math.Abs(gotNum - wantNum) > tol)
            throw new MismatchException($"{where}: expected {text}, got {actual?.ToJsonString() ?? "null"}");
    }
}

internal sealed class MismatchException : Exception
{
    public MismatchException(string message) : base(message) { }
}
