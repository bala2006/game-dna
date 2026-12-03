// C# ports of GameDNA kit modules: math/random, ai/steering, core/events, core/pool and the pure input helpers.
// Each follows the TypeScript reference in library/gamedna/modules/<category>/<name>/implementation.ts. The
// random generator uses 32-bit integer arithmetic with unchecked wraparound to match Math.imul and >>> in JS.
using System;
using System.Collections.Generic;
using System.Text.RegularExpressions;
using System.Text.Json.Nodes;

namespace GameDna.Portability;

public static class Ports
{
    public static uint NormalizeSeed(double seed)
    {
        if (!double.IsFinite(seed)) return 0u;
        return unchecked((uint)(long)Math.Truncate(seed));
    }

    public static double Clamp(double v, double lo, double hi) => Math.Min(hi, Math.Max(lo, v));
    public static double Lerp(double a, double b, double t) => a + (b - a) * t;

    public static double Smoothstep(double e0, double e1, double x)
    {
        double t = Clamp((x - e0) / (e1 - e0), 0, 1);
        return t * t * (3 - 2 * t);
    }

    public static double Ease(double dt, double tau) => tau > 0 ? 1 - Math.Exp(-dt / tau) : 1;

    public static uint DeriveSeed(double seed, string label)
    {
        unchecked
        {
            int h = (int)0x811c9dc5u ^ (int)NormalizeSeed(seed);
            foreach (char c in label)
            {
                h ^= c;
                h = unchecked(h * 0x01000193);
            }
            return (uint)h;
        }
    }
}

/// <summary>Mulberry32, the same generator as createRng in the TypeScript reference.</summary>
public sealed class Rng
{
    private uint _s;

    public Rng(uint initial) { _s = initial; }

    public double Next()
    {
        unchecked
        {
            _s += 0x6D2B79F5u;
            uint t = _s;
            t = (uint)(int)(unchecked((int)(t ^ (t >> 15))) * unchecked((int)(t | 1u)));
            t ^= t + (uint)(unchecked((int)(t ^ (t >> 7))) * unchecked((int)(t | 61u)));
            return (double)(t ^ (t >> 14)) / 4294967296.0;
        }
    }

    public double Int(double min, double max)
    {
        double lo = Math.Ceiling(Math.Min(min, max));
        double hi = Math.Floor(Math.Max(min, max));
        return lo + Math.Floor(Next() * (hi - lo + 1));
    }

    public bool Bool(double probability = 0.5) => Next() < probability;
}

public sealed class Vec2
{
    public Vec2(double x, double y) { X = x; Y = y; }
    public double X { get; set; }
    public double Y { get; set; }
}

public sealed class Agent
{
    public double X { get; set; }
    public double Y { get; set; }
    public double Vx { get; set; }
    public double Vy { get; set; }
}

/// <summary>Steering forces, as in ai/steering. Each returns a new force vector.</summary>
public static class Steering
{
    public static Vec2 Seek(Agent a, Vec2 target, double maxSpeed, double nearRadius = 0)
    {
        double dx = target.X - a.X, dy = target.Y - a.Y;
        double d = Math.Max(nearRadius, Math.Sqrt(dx * dx + dy * dy));
        return d > 0 ? new Vec2(dx / d * maxSpeed - a.Vx, dy / d * maxSpeed - a.Vy) : new Vec2(-a.Vx, -a.Vy);
    }

    public static Vec2 Flee(Agent a, Vec2 threat, double maxSpeed, double panicRadius = double.PositiveInfinity)
    {
        double dx = a.X - threat.X, dy = a.Y - threat.Y, d = Math.Sqrt(dx * dx + dy * dy);
        if (d >= panicRadius) return new Vec2(0, 0);
        return d > 0 ? new Vec2(dx / d * maxSpeed - a.Vx, dy / d * maxSpeed - a.Vy) : new Vec2(maxSpeed - a.Vx, -a.Vy);
    }

    public static Vec2 Arrive(Agent a, Vec2 target, double maxSpeed, double slowRadius)
    {
        double dx = target.X - a.X, dy = target.Y - a.Y, d = Math.Sqrt(dx * dx + dy * dy);
        if (d == 0) return new Vec2(-a.Vx, -a.Vy);
        double speed = slowRadius > 0 && d < slowRadius ? maxSpeed * (d / slowRadius) : maxSpeed;
        return new Vec2(dx / d * speed - a.Vx, dy / d * speed - a.Vy);
    }

    public static Vec2 Combine(IEnumerable<(Vec2 force, double weight)> parts, double maxForce)
    {
        double x = 0, y = 0;
        foreach (var (f, w) in parts) { x += f.X * w; y += f.Y * w; }
        return Truncate(new Vec2(x, y), maxForce);
    }

    public static Agent Integrate(Agent a, Vec2 force, double maxSpeed, double dt)
    {
        a.Vx += force.X * dt;
        a.Vy += force.Y * dt;
        double speed = Math.Sqrt(a.Vx * a.Vx + a.Vy * a.Vy);
        if (speed > maxSpeed && speed > 0)
        {
            a.Vx = a.Vx / speed * maxSpeed;
            a.Vy = a.Vy / speed * maxSpeed;
        }
        a.X += a.Vx * dt;
        a.Y += a.Vy * dt;
        return a;
    }

    private static Vec2 Truncate(Vec2 v, double max)
    {
        double len = Math.Sqrt(v.X * v.X + v.Y * v.Y);
        return len > max && len > 0 ? new Vec2(v.X / len * max, v.Y / len * max) : v;
    }
}

public sealed class EventRecord
{
    public string Type { get; set; } = "";
    public JsonNode? Payload { get; set; }
    public int Tick { get; set; }
    public int Seq { get; set; }
}

/// <summary>Bounded FIFO of named events, as core/events. Past capacity events are dropped and counted.</summary>
public sealed class EventQueue
{
    private readonly int _capacity;
    private readonly HashSet<string>? _names;
    private List<EventRecord> _pending = new();
    private int _seq;

    public EventQueue(int capacity, IEnumerable<string>? allowed)
    {
        _capacity = capacity;
        _names = allowed is null ? null : new HashSet<string>(allowed);
    }

    public int Size => _pending.Count;
    public int Dropped { get; private set; }
    public int Rejected { get; private set; }
    public int Tick { get; set; }

    public bool Emit(string type, JsonNode? payload)
    {
        if (_names is not null && !_names.Contains(type)) { Rejected++; return false; }
        if (_pending.Count >= _capacity) { Dropped++; return false; }
        _pending.Add(new EventRecord { Type = type, Payload = payload, Tick = Tick, Seq = _seq++ });
        return true;
    }

    public List<EventRecord> Drain()
    {
        var batch = _pending;
        _pending = new List<EventRecord>();
        return batch;
    }
}

/// <summary>Capped object pool, as core/pool: acquire reuses released items before creating new ones.</summary>
public sealed class Pool<T> where T : class
{
    private readonly Func<T> _create;
    private readonly Action<T>? _reset;
    private readonly int _max;
    private readonly bool _recycleOldest;
    private readonly List<T> _free = new();
    private readonly List<T> _active = new();

    public Pool(Func<T> create, Action<T>? reset, int initial, int max, bool recycleOldest)
    {
        if (max < 1) throw new ArgumentException("createPool needs an integer max of at least 1");
        _create = create;
        _reset = reset;
        _max = max;
        _recycleOldest = recycleOldest;
        for (int i = 0; i < Math.Min(initial, max); i++) { _free.Add(create()); Size++; }
    }

    public int Size { get; private set; }
    public int InUse => _active.Count;
    public int Max => _max;

    public T? Acquire()
    {
        T? item = null;
        if (_free.Count > 0) { item = _free[^1]; _free.RemoveAt(_free.Count - 1); }
        if (item is null && Size < _max) { item = _create(); Size++; }
        if (item is null)
        {
            if (!_recycleOldest || _active.Count == 0) return null;
            item = _active[0];
            _active.RemoveAt(0);
            _reset?.Invoke(item);
        }
        _active.Add(item);
        return item;
    }

    public bool Release(T item)
    {
        int i = _active.FindIndex(x => ReferenceEquals(x, item));
        if (i < 0) return false;
        _active.RemoveAt(i);
        _reset?.Invoke(item);
        _free.Add(item);
        return true;
    }

    public void ReleaseAll()
    {
        foreach (var item in _active) { _reset?.Invoke(item); _free.Add(item); }
        _active.Clear();
    }
}

/// <summary>Pure input helpers from input/input.</summary>
public static class InputHelpers
{
    private static readonly Dictionary<string, string> KeyNames = new()
    {
        ["ArrowUp"] = "\u2191", ["ArrowDown"] = "\u2193", ["ArrowLeft"] = "\u2190", ["ArrowRight"] = "\u2192",
        ["Space"] = "Space", ["Escape"] = "Esc", ["ShiftLeft"] = "Shift", ["ShiftRight"] = "Shift",
        ["ControlLeft"] = "Ctrl", ["ControlRight"] = "Ctrl", ["Enter"] = "Enter", ["Tab"] = "Tab",
    };

    private static readonly Regex KeyPrefix = new("^Key|^Digit");

    public static double[] RadialDeadzone(double x, double y, double deadzone = 0.15)
    {
        double m = Math.Sqrt(x * x + y * y);
        if (m <= deadzone) return new double[] { 0, 0 };
        double k = Math.Min(1, (m - deadzone) / (1 - deadzone)) / m;
        return new[] { x * k, y * k };
    }

    public static string KeyLabel(string code)
    {
        if (KeyNames.TryGetValue(code, out var name)) return name;
        return KeyPrefix.Replace(code, "", 1);
    }
}
