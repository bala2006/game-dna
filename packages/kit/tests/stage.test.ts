import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { Point3 } from '../../../library/gamedna/modules/camera/camera/implementation.js';
import { shadowFrame } from '../../../library/gamedna/modules/rendering/stage/implementation.js';

const EXTENT = 55, MAP = 2048, TEXEL = (2 * EXTENT) / MAP, DISTANCE = 150;
const sunDirection = new THREE.Vector3(-0.55, 0.34, -0.76).normalize();
const v = (p: Point3) => new THREE.Vector3(p.x, p.y, p.z);

/** Shadow-map texel coordinates (0 to MAP) of a world point, computed the way the renderer does for a light at `frame`. */
function texelOf(frame: { light: Point3; target: Point3 }, p: Point3): THREE.Vector2 {
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  Object.assign(sun.shadow.camera, { left: -EXTENT, right: EXTENT, top: EXTENT, bottom: -EXTENT, near: 1, far: 320 });
  sun.shadow.mapSize.setScalar(MAP);
  sun.shadow.camera.updateProjectionMatrix();
  sun.position.copy(v(frame.light));
  sun.target.position.copy(v(frame.target));
  sun.updateMatrixWorld();
  sun.target.updateMatrixWorld();
  sun.shadow.updateMatrices(sun);
  const q = v(p).applyMatrix4(sun.shadow.matrix);
  return new THREE.Vector2(q.x * MAP, q.y * MAP);
}

describe('shadow frame', () => {
  it('moves the light and its target by the same offset, so the aim keeps its direction', () => {
    const focus = { x: 12.3, y: 0, z: -40.7 }, ahead = { x: 32.3, y: 0, z: -40.7 };
    const frame = shadowFrame({ focus, ahead, sunDirection, distance: DISTANCE, texel: TEXEL });
    const light0 = v(focus).addScaledVector(sunDirection, DISTANCE);
    const delta = v(frame.light).sub(light0);
    expect(v(frame.target).sub(v(ahead)).distanceTo(delta)).toBeLessThan(1e-9);
    const aimBefore = v(ahead).sub(light0).normalize(), aimAfter = v(frame.target).sub(v(frame.light)).normalize();
    expect(aimAfter.distanceTo(aimBefore)).toBeLessThan(1e-9);
  });

  it('puts the light on the texel grid of its own view, and moves it less than one texel', () => {
    const focus = { x: -3.1, y: 0, z: 77.4 }, ahead = { x: 16.9, y: 0, z: 77.4 };
    const frame = shadowFrame({ focus, ahead, sunDirection, distance: DISTANCE, texel: TEXEL });
    const fwd = v(frame.target).sub(v(frame.light)).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, fwd);
    for (const axis of [right, up]) {
      const steps = v(frame.light).dot(axis) / TEXEL;
      expect(Math.abs(steps - Math.round(steps))).toBeLessThan(1e-6);
    }
    const original = v(focus).addScaledVector(sunDirection, DISTANCE);
    expect(v(frame.light).distanceTo(original)).toBeLessThanOrEqual(TEXEL * Math.SQRT1_2 + 1e-9);
  });

  it('keeps a fixed ground point on the same texel while the focus slides by sub-texel steps', () => {
    const point = { x: 105.3, y: 0, z: 38.9 };
    const reference = texelOf(shadowFrame({ focus: { x: 100, y: 0, z: 40 }, ahead: { x: 120, y: 0, z: 40 }, sunDirection, distance: DISTANCE, texel: TEXEL }), point);
    for (let k = 1; k <= 300; k++) {
      const focus = { x: 100 + k * 0.0009, y: 0, z: 40 };
      const now = texelOf(shadowFrame({ focus, ahead: { x: focus.x + 20, y: 0, z: 40 }, sunDirection, distance: DISTANCE, texel: TEXEL }), point);
      for (const axis of ['x', 'y'] as const) {
        const drift = now[axis] - reference[axis];
        expect(Math.abs(drift - Math.round(drift)), `${axis} at step ${k}`).toBeLessThan(1e-6);
      }
    }
  });
});
