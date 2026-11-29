import { describe, expect, it } from 'vitest';
import { CONTRACTS, DT } from '../src/contracts.js';
import { CONTROLS, TOUCH, toSimInput } from '../src/controls.js';
import { auditTouchLayout, createRawState, resolveFrame, touchLayoutRects } from '../src/kit/input.js';
import { buildLayout } from '../src/layout.js';
import { TrailSim } from '../src/sim.js';
import { run } from './helpers.js';

describe('contracts and controls', () => {
  it('steps at the contract rate', () => {
    expect(DT).toBe(1 / CONTRACTS.simulation.hz);
  });

  it('emits only declared events during a full run', () => {
    const sim = new TrailSim(buildLayout(3));
    const seen = new Set<string>();
    run(sim, 600, (t) => ({ start: true, moveY: 1, jump: t % 50 === 0, camera: t % 200 === 0, pause: t === 300 || t === 310, cameraYaw: t / 100 }));
    for (let i = 0; i < 8; i++) { sim.standAtMarker(i); run(sim, 1, () => ({ interact: true })); }
    for (const e of sim.drainEvents()) seen.add(e.type);
    for (const type of seen) expect(CONTRACTS.events).toContain(type);
    expect(sim.events.rejected).toBe(0);
    expect(sim.events.dropped).toBe(0);
    expect([...seen].sort()).toEqual(['collect', 'finish', 'jump', 'land', 'pause', 'resume', 'start', 'view']);
  });

  it('maps keyboard, gamepad and touch onto move, jump, sprint, interact and view', () => {
    const cases: [string, (raw: ReturnType<typeof createRawState>) => void][] = [
      ['keyboard', (r) => { r.keys.add('KeyW'); r.keys.add('Space'); r.keys.add('ShiftLeft'); r.keys.add('KeyE'); r.keys.add('KeyV'); }],
      ['gamepad', (r) => { r.pad = { axes: [0, -1, 0, 0], buttons: [1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1] }; }],
      ['touch', (r) => { r.touch.stick.y = 1; for (const id of ['jump', 'sprint', 'use', 'cam']) r.touch.held.add(id); }],
    ];
    for (const [device, press] of cases) {
      const raw = createRawState();
      press(raw);
      const { axes, held } = resolveFrame(CONTROLS, raw);
      const input = toSimInput({ axes, held, pressed: held, released: new Set(), device: 'keyboard' }, 0);
      expect({ device, moveY: input.moveY, jump: input.jump, sprint: input.sprint, interact: input.interact, camera: input.camera })
        .toEqual({ device, moveY: 1, jump: true, sprint: true, interact: true, camera: true });
    }
  });

  it('a key tapped and released between two ticks still counts', () => {
    const raw = createRawState();
    raw.taps.add('KeyE');
    expect(resolveFrame(CONTROLS, raw).held.has('interact')).toBe(true);
  });

  it('touch buttons are large enough, apart and on screen on small phones', () => {
    for (const viewport of [{ w: 667, h: 375 }, { w: 844, h: 390 }, { w: 932, h: 430 }]) {
      expect(auditTouchLayout({ controls: touchLayoutRects(TOUCH, viewport), viewport })).toEqual([]);
    }
    const labels = (TOUCH.buttons ?? []).map((b) => b.label);
    for (const l of ['JUMP', 'RUN', 'USE', 'VIEW']) expect(labels).toContain(l);
  });
});
