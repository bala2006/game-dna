import * as THREE from 'three';
import { wrapAngle } from '../core/rng';
import type { ViewName } from '../core/views';

interface ViewSpec {
  fov: number;
  /** Chase views: distance behind and height. Mounted views: offset in car space. */
  chase?: { back: number; up: number; lookUp: number };
  mount?: THREE.Vector3;
}

const SPECS: Record<ViewName, ViewSpec> = {
  Chase: { fov: 62, chase: { back: 7.2, up: 2.6, lookUp: 1.2 } },
  'Chase far': { fov: 58, chase: { back: 14, up: 5.4, lookUp: 1.0 } },
  Hood: { fov: 70, mount: new THREE.Vector3(0, 1.12, 1.55) },
  Cockpit: { fov: 72, mount: new THREE.Vector3(0.36, 1.13, -0.5) },
};

export interface Look {
  /** Radians, positive looks right. */
  yaw: number;
  /** Radians, positive looks down. */
  pitch: number;
}

/** Positions the camera for the four views. */
export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  private yaw = 0;
  private readonly pos = new THREE.Vector3();
  private snapNext = true;
  private readonly tmpQ = new THREE.Quaternion();
  private readonly tmpE = new THREE.Euler(0, 0, 0, 'YXZ');

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(62, aspect, 0.05, 5000);
  }

  snap(): void {
    this.snapNext = true;
  }

  update(dt: number, view: ViewName, car: THREE.Object3D, heading: number, speed: number, look: Look, groundAt: (x: number, z: number) => number): void {
    const spec = SPECS[view];
    const cam = this.camera;
    const fov = spec.fov + Math.min(10, Math.max(0, speed - 15) * 0.2);
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = THREE.MathUtils.lerp(cam.fov, fov, this.snapNext ? 1 : Math.min(1, dt * 4));
      cam.updateProjectionMatrix();
    }
    if (spec.chase) {
      const c = spec.chase;
      const k = this.snapNext ? 1 : 1 - Math.exp(-dt * 5);
      this.yaw = this.snapNext ? heading : this.yaw + wrapAngle(heading - this.yaw) * k;
      const yaw = this.yaw - look.yaw * 1.5;
      const target = car.position;
      const desired = new THREE.Vector3(
        target.x - Math.sin(yaw) * c.back,
        target.y + c.up + look.pitch * c.back * 0.6,
        target.z - Math.cos(yaw) * c.back,
      );
      // Stay above the ground when the road climbs behind the car.
      desired.y = Math.max(desired.y, groundAt(desired.x, desired.z) + 1.2);
      if (this.snapNext) this.pos.copy(desired);
      else this.pos.lerp(desired, 1 - Math.exp(-dt * 12));
      cam.position.copy(this.pos);
      cam.lookAt(target.x + Math.sin(yaw) * 3, target.y + c.lookUp, target.z + Math.cos(yaw) * 3);
    } else if (spec.mount) {
      car.updateMatrixWorld(true);
      cam.position.copy(spec.mount).applyMatrix4(car.matrixWorld);
      car.getWorldQuaternion(this.tmpQ);
      // Camera looks down -z; the car faces +z.
      this.tmpE.set(-look.pitch, Math.PI - look.yaw, 0, 'YXZ');
      cam.quaternion.copy(this.tmpQ).multiply(new THREE.Quaternion().setFromEuler(this.tmpE));
      this.yaw = heading;
      this.pos.copy(cam.position);
    }
    this.snapNext = false;
  }
}
