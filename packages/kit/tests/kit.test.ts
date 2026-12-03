import fc from 'fast-check';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import * as core from '@gamedna/core/prng';
import { FixedStepClock as StarterClock } from '@gamedna/starter';
import { VIEW_PRESETS, createCameraRig } from '../../../library/gamedna/modules/camera/camera/implementation.js';
import { BODY_RATIOS, PROPORTION_STYLES, advanceGait, gaitPose, gaitStride, humanoidLayout, type ProportionStyle } from '../../../library/gamedna/modules/animation/character/implementation.js';
import { animateHumanoid, applyPose, buildHumanoid } from '../../../library/gamedna/modules/animation/character/rig.js';
import { BINDINGS, TOUCH_LAYOUTS, auditTouchLayout, createRawState, promptLabel, radialDeadzone, resolveFrame, resolveLook, touchLayoutRects } from '../../../library/gamedna/modules/input/input/implementation.js';
import { FixedStepClock } from '../../../library/gamedna/modules/core/loop/implementation.js';
import { createNoise, createRng, deriveSeed } from '../../../library/gamedna/modules/math/random/implementation.js';
import { CAR_PRESETS, buildCar, carLayout, measureCar, type CarPreset } from '../../../library/gamedna/modules/vehicle/vehicle/implementation.js';
import { createHeightField, createPathIndex, heightfieldGeometry, pathFrames, ribbonGeometry, scatter, type GroundPoint } from '../../../library/gamedna/modules/world/world/implementation.js';

describe('random', () => {
  it('imports only other modules and three, so a flattened copy can ship it verbatim', () => {
    const modules = path.join(import.meta.dirname, '../../../library/gamedna/modules');
    const files = readdirSync(modules, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'));
    expect(files.length).toBe(35); // 32 implementations plus 3 adapter files
    for (const rel of files) {
      const file = path.join(modules, rel);
      for (const m of readFileSync(file, 'utf8').matchAll(/(?:from|import)\s*'([^']+)'/g)) {
        const spec = m[1] ?? '';
        const ok = spec === 'three' || spec.startsWith('three/addons/') || (spec.startsWith('.') && path.resolve(path.dirname(file), spec).startsWith(modules));
        expect(ok, `${rel} imports ${spec}`).toBe(true);
      }
    }
  });

  it('is the one PRNG GameDNA uses: core and starter re-export it', () => {
    expect(core.createRng).toBe(createRng);
    expect(core.deriveSeed).toBe(deriveSeed);
    expect(StarterClock).toBe(FixedStepClock);
  });

  it('repeats a stream for a seed and stays in range', () => {
    fc.assert(fc.property(fc.integer(), (seed) => {
      const a = createRng(seed), b = createRng(seed);
      for (let i = 0; i < 20; i++) {
        const v = a.next();
        expect(v).toBe(b.next());
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThan(1);
      }
    }));
  });

  it('gives tileable noise in [0, 1)', () => {
    const n = createNoise(5);
    fc.assert(fc.property(fc.double({ min: -500, max: 500, noNaN: true }), fc.double({ min: -500, max: 500, noNaN: true }), (x, y) => {
      const v = n.fbm(x, y, 3, 4);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
      expect(n.value(x, y, 1, 16)).toBeCloseTo(n.value(x + 16, y + 16, 1, 16), 9);
    }));
  });
});

describe('loop', () => {
  it('reports how far into the next tick it is', () => {
    const c = new FixedStepClock(60, 5);
    expect(c.advance(25)).toBe(1);
    expect(c.alpha).toBeCloseTo((25 - 1000 / 60) / (1000 / 60), 6);
    fc.assert(fc.property(fc.double({ min: 0, max: 1000, noNaN: true }), (ms) => {
      const k = new FixedStepClock(60, 5);
      k.advance(ms);
      expect(k.alpha).toBeGreaterThanOrEqual(0);
      expect(k.alpha).toBeLessThan(1);
    }));
  });
});

describe('input', () => {
  it('counts a key tapped and released between two samples', () => {
    const raw = createRawState();
    raw.taps.add('KeyC');
    expect(resolveFrame(BINDINGS.driving, raw).held.has('camera')).toBe(true);
  });

  it('combines keys, pad and touch into one axis, clamped', () => {
    const raw = createRawState();
    raw.keys.add('KeyD');
    raw.pad = { axes: [0.8, 0, 0, 0], buttons: Array.from({ length: 17 }, () => 0) };
    expect(resolveFrame(BINDINGS.driving, raw).axes.steer).toBe(1);
    raw.keys.clear();
    raw.pad = null;
    raw.touch.stick.y = 0.5;
    expect(resolveFrame(BINDINGS.onFoot, raw).axes.moveY).toBeCloseTo(0.5, 9);
  });

  it('applies a radial deadzone and rescales to the full range', () => {
    expect(radialDeadzone(0.1, 0.05)).toEqual([0, 0]);
    const [x] = radialDeadzone(1, 0);
    expect(x).toBeCloseTo(1, 9);
  });

  it('turns look input into radians, with invert-Y', () => {
    const raw = createRawState();
    raw.look.x = 100;
    raw.look.y = 50;
    const look = resolveLook({ look: { mouse: 0.002, invertY: true } }, raw, 1 / 60);
    expect(look.x).toBeCloseTo(0.2, 9);
    expect(look.y).toBeCloseTo(-0.1, 9);
  });

  it('labels prompts per device', () => {
    expect(promptLabel(BINDINGS.driving, 'throttle', 'keyboard')).toBe('W');
    expect(promptLabel(BINDINGS.driving, 'throttle', 'gamepad')).toBe('RT');
    expect(promptLabel(BINDINGS.onFoot, 'jump', 'touch', { jump: 'JUMP' })).toBe('JUMP');
  });

  it.each(Object.keys(BINDINGS) as (keyof typeof BINDINGS)[])('%s bindings reach every touch control they name', (name) => {
    const ids = new Set<string>([...TOUCH_LAYOUTS[name].buttons.map((b) => b.id), 'stickX', 'stickY']);
    const named = [...Object.values(BINDINGS[name].axes), ...Object.values(BINDINGS[name].buttons)].map((b) => b.touch).filter((t): t is string => !!t);
    for (const t of named) expect(ids, `${name} binds missing touch control ${t}`).toContain(t);
  });

  it.each(Object.keys(TOUCH_LAYOUTS) as (keyof typeof TOUCH_LAYOUTS)[])('%s touch layout fits phones in landscape', (name) => {
    for (const [w, h] of [[667, 375], [844, 390], [932, 430]] as const) {
      expect(auditTouchLayout({ controls: touchLayoutRects(TOUCH_LAYOUTS[name], { w, h }), viewport: { w, h } }), `${w}x${h}`).toEqual([]);
    }
  });

  it('reports small, crowded, off-screen and HUD-covering controls', () => {
    const issues = auditTouchLayout({
      viewport: { w: 844, h: 390 },
      controls: [{ id: 'a', x: 10, y: 10, w: 40, h: 60 }, { id: 'b', x: 55, y: 10, w: 60, h: 60 }, { id: 'c', x: 820, y: 300, w: 60, h: 60 }],
      avoid: [{ id: '#hud', x: 0, y: 0, w: 120, h: 30 }],
    }).join('\n');
    expect(issues).toMatch(/a is 40x60/);
    expect(issues).toMatch(/a and b are 5 px apart/);
    expect(issues).toMatch(/c leaves the screen/);
    expect(issues).toMatch(/b covers #hud/);
  });
});

describe('vehicle', () => {
  it.each(Object.keys(CAR_PRESETS) as CarPreset[])('%s layout places axles, wheels and track from the spec', (preset) => {
    const spec = CAR_PRESETS[preset], lay = carLayout(spec);
    expect(lay.frontAxle - lay.rearAxle).toBeCloseTo(spec.wheelbase, 6);
    expect(lay.half - lay.frontAxle).toBeCloseTo(spec.frontOverhang, 6);
    expect(spec.wheelbase / spec.length).toBeGreaterThan(0.55);
    for (const w of lay.wheels) expect(w.y).toBeCloseTo(spec.wheelDiameter / 2, 6);
    expect(lay.track).toBeCloseTo(spec.width - spec.tireWidth - 0.04, 6);
  });

  it.each(Object.keys(CAR_PRESETS) as CarPreset[])('%s body measures within 2%% of its spec, wherever the car stands', (preset) => {
    const view = buildCar({ preset });
    view.root.position.set(40, 0, -12);
    view.root.rotation.y = 0.7;
    const size = measureCar(view), spec = CAR_PRESETS[preset];
    for (const k of ['length', 'width', 'height'] as const) expect(Math.abs(size[k] / spec[k] - 1), k).toBeLessThan(0.02);
  });

  it('puts the cockpit eye inside the cabin, under the roof', () => {
    const lay = carLayout(CAR_PRESETS.sedan);
    expect(lay.eye.y).toBeGreaterThan(lay.belt);
    expect(lay.eye.y).toBeLessThan((lay.roof(lay.eye.z) ?? 0) - 0.05);
    expect(lay.eye.z).toBeGreaterThan(lay.cabinRearZ);
  });
});

describe('character', () => {
  it('puts realistic landmarks within 1% of the measured shares', () => {
    const lay = humanoidLayout({ height: 1.8, style: 'realistic' });
    for (const k of ['eye', 'shoulder', 'elbow', 'hip', 'knee'] as const) expect(Math.abs(lay.y[k] / 1.8 / BODY_RATIOS[k] - 1), k).toBeLessThan(0.01);
  });

  it.each(Object.keys(PROPORTION_STYLES) as ProportionStyle[])('%s style keeps the head count and joint order', (style) => {
    const lay = humanoidLayout({ height: 1.75, style });
    expect(1.75 / lay.head).toBeCloseTo(PROPORTION_STYLES[style].heads, 6);
    const order = [lay.y.top, lay.y.eye, lay.y.chin, lay.y.shoulder, lay.y.elbow, lay.y.hip, lay.y.knee, lay.y.ankle, 0];
    for (let i = 1; i < order.length; i++) expect(order[i]).toBeLessThan(order[i - 1] ?? 0);
  });

  it('strides about 1.5 m walking and 3-3.8 m running at 1.75 m tall', () => {
    const lay = humanoidLayout({ height: 1.75 });
    expect(gaitStride(lay, 1.4)).toBeGreaterThan(1.35);
    expect(gaitStride(lay, 1.4)).toBeLessThan(1.65);
    expect(gaitStride(lay, 5)).toBeGreaterThan(3);
    expect(gaitStride(lay, 5)).toBeLessThan(3.8);
  });

  it('exposes the eye mount at the layout eye height', () => {
    const rig = buildHumanoid(humanoidLayout({ height: 1.7 }));
    expect(rig.mounts.eye.y).toBeCloseTo(rig.layout.y.eye, 9);
  });

  it.each([[1.0, 0.15], [1.4, 0.15], [2.0, 0.15], [5.0, 0.04]])('plants each foot at %s m/s: heel, then toe, slide under 2 cm', (speed, minContact) => {
    const rig = buildHumanoid(humanoidLayout({ height: 1.75 })), dt = 1 / 240, lay = rig.layout;
    const heelAt = new THREE.Vector3(), toeAt = new THREE.Vector3();
    let phase = 0, z = 0, worst = 0, lowest = Infinity;
    const contact: Record<string, number> = { heelL: 0, toeL: 0, heelR: 0, toeR: 0 };
    const start: Record<string, number | null> = { heelL: null, toeL: null, heelR: null, toeR: null };
    for (let i = 0; i < 2400; i++) {
      z += speed * dt;
      rig.root.position.set(0, 0, z);
      phase = animateHumanoid(rig, phase, speed, dt);
      rig.root.updateMatrixWorld(true);
      for (const s of ['L', 'R'] as const) {
        const ankle = rig.joints[`ankle${s}`];
        ankle.localToWorld(heelAt.set(0, -lay.y.ankle, -lay.footLength * 0.2));
        ankle.localToWorld(toeAt.set(0, -lay.y.ankle, lay.footLength * 0.8));
        for (const [name, p] of [[`heel${s}`, heelAt], [`toe${s}`, toeAt]] as const) {
          if (i < 480) continue;
          lowest = Math.min(lowest, p.y);
          if (p.y < 0.004) { contact[name] = (contact[name] ?? 0) + 1; start[name] ??= p.z; worst = Math.max(worst, Math.abs(p.z - (start[name] ?? p.z))); } else start[name] = null;
        }
      }
    }
    expect(lowest).toBeGreaterThan(-0.005);
    for (const [name, frames] of Object.entries(contact)) expect(frames / 1920, ` touches the ground`).toBeGreaterThan(minContact);
    expect(worst).toBeLessThan(0.02);
  });

  it('plants both feet on a slope when given the ground height, and keeps the flat default', () => {
    const lay = humanoidLayout({ height: 1.75 }), speed = 1.4, dt = 1 / 240, k = 0.12;
    const ground = (forward: number) => k * forward;
    expect(gaitPose(lay, 0.3, speed, 1)).toEqual(gaitPose(lay, 0.3, speed, 1, () => 0));
    const rig = buildHumanoid(lay), heel = new THREE.Vector3(), toe = new THREE.Vector3();
    let phase = 0, lowest = Infinity, touching = 0, footFrames = 0;
    for (let i = 0; i < 1200; i++) {
      phase = advanceGait(phase, lay, speed, dt);
      applyPose(rig, gaitPose(lay, phase, speed, i * dt, ground));
      rig.root.updateMatrixWorld(true);
      if (i < 240) continue;
      for (const s of ['L', 'R'] as const) {
        const ankle = rig.joints[`ankle${s}`];
        ankle.localToWorld(heel.set(0, -lay.y.ankle, -lay.footLength * 0.2));
        ankle.localToWorld(toe.set(0, -lay.y.ankle, lay.footLength * 0.8));
        const gap = Math.min(heel.y - ground(heel.z), toe.y - ground(toe.z));
        lowest = Math.min(lowest, gap);
        if (gap < 0.004) touching++;
        footFrames++;
      }
    }
    expect(lowest).toBeGreaterThan(-0.005);
    expect(touching / footFrames).toBeGreaterThan(0.15);
  });
});
describe('camera', () => {
  const target = () => {
    const object = new THREE.Object3D();
    object.position.set(10, 0, 5);
    return { object, mounts: { eye: { x: 0.3, y: 1.1, z: 0.2 } }, speed: 0, topSpeed: 50 };
  };

  it('puts the chase view behind and above the target, and recenters after look input', () => {
    const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000), rig = createCameraRig(camera, { views: [VIEW_PRESETS.chase] }), t = target();
    for (let i = 0; i < 120; i++) rig.update(1 / 60, t);
    expect(camera.position.z).toBeLessThan(5 - 5);
    expect(camera.position.y).toBeGreaterThan(1.5);
    rig.update(1 / 60, t, { x: 0.8, y: 0 });
    expect(Math.abs(camera.position.x - 10)).toBeGreaterThan(2);
    for (let i = 0; i < 300; i++) rig.update(1 / 60, t);
    expect(Math.abs(camera.position.x - 10)).toBeLessThan(0.1);
  });

  it('cuts to a mount view at the mount and sets the near plane per view', () => {
    const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000), t = target();
    const rig = createCameraRig(camera, { views: [VIEW_PRESETS.chase, VIEW_PRESETS.cockpit] });
    expect(camera.near).toBe(0.25);
    rig.next();
    rig.update(1 / 60, t);
    expect(rig.view.name).toBe('Cockpit');
    expect(camera.near).toBe(0.05);
    expect(camera.position.distanceTo(new THREE.Vector3(10.3, 1.1, 5.2))).toBeLessThan(1e-6);
    rig.next();
    expect(camera.near).toBe(0.25);
  });

  it('returns an absolute yaw in first person that follows look input', () => {
    const camera = new THREE.PerspectiveCamera(72, 16 / 9, 0.1, 1000), rig = createCameraRig(camera, { views: [VIEW_PRESETS.firstPerson] });
    const t = target(), a = rig.update(1 / 60, t).heading, b = rig.update(1 / 60, t, { x: 0.5, y: 0 }).heading;
    expect(b - a).toBeCloseTo(-0.5, 9);
  });
});

describe('world', () => {
  const square: GroundPoint[] = [];
  for (let i = 0; i < 400; i++) {
    const t = (i % 100) / 100, side = Math.floor(i / 100);
    square.push([{ x: -50 + 100 * t, z: -50 }, { x: 50, z: -50 + 100 * t }, { x: 50 - 100 * t, z: 50 }, { x: -50, z: 50 - 100 * t }][side] as GroundPoint);
  }

  it('measures distance to a path and places points along and beside it', () => {
    expect(createPathIndex(square).nearest(0, -40).distance).toBeCloseTo(10, 6);
    expect(createPathIndex([], { closed: false }).nearest(0, 0).distance).toBe(Infinity);
    expect(createPathIndex([], { closed: true }).nearest(0, 0).distance).toBe(Infinity);
    const frames = pathFrames(square);
    expect(frames.total).toBeCloseTo(400, 6);
    const left = frames.offset(50, 5);
    expect(left.x).toBeCloseTo(0, 6);
    expect(Math.abs(left.z + 50)).toBeCloseTo(5, 6);
    const mid = frames.at(150);
    expect(mid.x).toBeCloseTo(50, 6);
    expect(mid.z).toBeCloseTo(0, 6);
    expect(frames.at(550).x).toBeCloseTo(frames.at(150).x, 6);
  });

  it('nearest matches a brute-force scan at every distance, and is fast over a terrain grid', () => {
    const loop: GroundPoint[] = [];
    for (let i = 0; i < 900; i++) {
      const a = (i / 900) * Math.PI * 2;
      loop.push({ x: Math.cos(a) * 203 * (1 + 0.1 * Math.sin(3 * a)), z: Math.sin(a) * 150 * (1 + 0.15 * Math.cos(2 * a)) });
    }
    const index = createPathIndex(loop, { closed: true, cell: 24 });
    const brute = (x: number, z: number) => {
      let best = { distance: Infinity, index: 0, t: 0 };
      for (let i = 0; i < loop.length; i++) {
        const a = loop[i] as GroundPoint, b = loop[(i + 1) % loop.length] as GroundPoint;
        const dx = b.x - a.x, dz = b.z - a.z, len2 = dx * dx + dz * dz || 1;
        const t = Math.min(1, Math.max(0, ((x - a.x) * dx + (z - a.z) * dz) / len2));
        const d = Math.hypot(a.x + dx * t - x, a.z + dz * t - z);
        if (d < best.distance) best = { distance: d, index: i, t };
      }
      return best;
    };
    const rng = createRng(31);
    for (let i = 0; i < 1500; i++) {
      const x = rng.range(-1300, 1300), z = rng.range(-1300, 1300);
      expect(index.nearest(x, z)).toEqual(brute(x, z));
    }
    for (const p of loop.slice(0, 40)) expect(index.nearest(p.x + 0.3, p.z - 0.2)).toEqual(brute(p.x + 0.3, p.z - 0.2));

    const started = performance.now();
    for (let i = 0; i <= 220; i++) for (let j = 0; j <= 220; j++) index.nearest(-1300 + (i * 2600) / 220, -1300 + (j * 2600) / 220);
    expect(performance.now() - started).toBeLessThan(1000);
  });

  it('keeps the ground flat along the path and hilly away from it', () => {
    const height = createHeightField({ noise: createNoise(3), path: createPathIndex(square), flatWidth: 8, blend: 40, hills: { amplitude: 30, scale: 120 }, floor: -100 });
    for (const [x, z] of [[0, -50], [50, 10], [-20, 54], [-55, 0]] as const) expect(height(x, z)).toBeCloseTo(0, 9);
    const far = [0, 1, 2, 3, 4].map((i) => Math.abs(height(200 + i * 37, 260 - i * 41)));
    expect(Math.max(...far)).toBeGreaterThan(1);
  });

  it('scatters points no closer than the spacing and only where accepted', () => {
    const pts = scatter({ rng: createRng(7), count: 300, bounds: [0, 0, 100, 100], spacing: 4, accept: (x) => x > 20 });
    expect(pts.length).toBeGreaterThan(150);
    for (const [i, a] of pts.entries()) {
      expect(a.x).toBeGreaterThan(20);
      for (const b of pts.slice(i + 1)) expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThanOrEqual(4);
    }
  });

  it('takes an octave count for the hill fractal, defaulting to 5', () => {
    const noise = createNoise(9), hills = { amplitude: 30, scale: 120 };
    const dflt = createHeightField({ noise, hills, floor: -100 });
    const five = createHeightField({ noise, hills, floor: -100, octaves: 5 });
    const one = createHeightField({ noise, hills, floor: -100, octaves: 1 });
    let differs = false;
    for (let i = 0; i < 60; i++) {
      const x = i * 13.7 - 300, z = i * 7.1 - 200;
      expect(five(x, z)).toBe(dflt(x, z));
      expect(one(x, z)).toBeCloseTo((noise.fbm(x / 120, z / 120, 21, 1) - 0.45) * 60, 9);
      if (one(x, z) !== dflt(x, z)) differs = true;
    }
    expect(differs).toBe(true);
  });

  it('places a heightfield chunk by offset, and neighbouring chunks agree on their shared edge', () => {
    const height = createHeightField({ noise: createNoise(4), hills: { amplitude: 30, scale: 90 }, floor: -100 });
    const left = heightfieldGeometry({ size: 100, segments: 20, height });
    const right = heightfieldGeometry({ size: 100, segments: 20, height, offset: { x: 100, z: 0 } });
    const whole = heightfieldGeometry({ size: 200, segments: 40, height });
    const vertexMap = (g: THREE.BufferGeometry) => {
      const p = g.getAttribute('position'), n = g.getAttribute('normal'), m = new Map<string, { y: number; n: THREE.Vector3 }>();
      for (let i = 0; i < p.count; i++) m.set(`${p.getX(i).toFixed(6)},${p.getZ(i).toFixed(6)}`, { y: p.getY(i), n: new THREE.Vector3(n.getX(i), n.getY(i), n.getZ(i)) });
      return m;
    };
    const L = vertexMap(left), R = vertexMap(right), W = vertexMap(whole);
    const lx = [...L.keys()].map((k) => Number(k.split(',')[0]));
    expect(Math.min(...lx)).toBeCloseTo(-50, 6);
    expect(Math.max(...lx)).toBeCloseTo(50, 6);
    const plain = new THREE.PlaneGeometry(100, 100, 20, 20).rotateX(-Math.PI / 2), pp = plain.getAttribute('position');
    for (let i = 0; i < pp.count; i++) pp.setY(i, height(pp.getX(i), pp.getZ(i)));
    plain.computeVertexNormals();
    const P = vertexMap(plain);
    for (const [key, v] of L) {
      if (!key.startsWith('50.000000,') && !key.endsWith(',50.000000') && !key.endsWith(',-50.000000') && !key.startsWith('-50.000000,')) {
        expect(v.n.distanceTo(P.get(key)!.n), `interior ${key}`).toBeLessThan(1e-6);
      }
    }
    const edge = [...L.keys()].filter((k) => k.startsWith('50.000000,'));
    expect(edge).toHaveLength(21);
    for (const key of edge) {
      const a = L.get(key)!, b = R.get(key)!, c = W.get(key)!;
      expect(b.y, `height ${key}`).toBeCloseTo(a.y, 9);
      expect(b.n.distanceTo(a.n), `normal ${key}`).toBeLessThan(1e-6);
      expect(a.n.distanceTo(c.n), `whole-mesh normal ${key}`).toBeLessThan(1e-6);
    }
    const xs = [...R.keys()].map((k) => Number(k.split(',')[0]));
    expect(Math.min(...xs)).toBeCloseTo(50, 6);
    expect(Math.max(...xs)).toBeCloseTo(150, 6);
  });

  it('reports how many points a crowded area could not place', () => {
    let missing = -1;
    const pts = scatter({ rng: createRng(3), count: 2000, bounds: [0, 0, 20, 20], spacing: 4, onShortfall: (m) => { missing = m; } });
    expect(pts.length).toBeLessThan(2000);
    expect(missing).toBe(2000 - pts.length);
    let called = false;
    const easy = scatter({ rng: createRng(3), count: 10, bounds: [0, 0, 100, 100], spacing: 4, onShortfall: () => { called = true; } });
    expect(easy).toHaveLength(10);
    expect(called).toBe(false);
  });

  it('builds a ribbon with one quad per kept segment', () => {
    const frames = pathFrames(square), g = ribbonGeometry(frames, { from: -2, to: 2, skip: (i) => i % 2 === 1 });
    expect(g.getAttribute('position').count).toBe(200 * 4);
    expect(g.getIndex()?.count).toBe(200 * 6);
  });
});
