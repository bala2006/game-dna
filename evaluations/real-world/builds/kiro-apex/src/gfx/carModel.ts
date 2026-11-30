/** Low-poly sports car built from extruded profiles. Local +x is forward, +z is right, +y up. */
import * as THREE from 'three';
import type { TextureSet } from './textures';

const WHEEL_RADIUS = 0.36;

function profile(points: [number, number][]): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) s.lineTo(points[i][0], points[i][1]);
  s.closePath();
  return s;
}

function extrude(shape: THREE.Shape, width: number, bevel: number): THREE.ExtrudeGeometry {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: width - bevel * 2,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 4,
  });
  g.translate(0, 0, -(width - bevel * 2) / 2);
  return g;
}

export class CarModel {
  readonly root = new THREE.Group();
  /** Body group: leans in corners and under braking; wheels stay on the ground. */
  readonly body = new THREE.Group();
  /** Driver's eye point, looking along +x. */
  readonly seat = new THREE.Object3D();
  private readonly frontPivots: THREE.Group[] = [];
  private readonly wheels: THREE.Group[] = [];
  private readonly cockpit = new THREE.Group();
  private readonly helmet: THREE.Mesh;
  private readonly roof: THREE.Mesh;
  private readonly steeringWheel: THREE.Mesh;
  private readonly brakeMat: THREE.MeshLambertMaterial;
  private readonly owned: { dispose(): void }[] = [];
  private roll = 0;
  private pitch = 0;
  private spin = 0;

  constructor(tex: TextureSet, shadows: boolean, color = 0xd01c1f) {
    const own = <T extends { dispose(): void }>(x: T) => (this.owned.push(x), x);
    const paint = own(new THREE.MeshPhongMaterial({ color, shininess: 90, specular: 0x666666 }));
    const glass = own(new THREE.MeshPhongMaterial({ color: 0x18222e, shininess: 120, specular: 0xaaaaaa }));
    const black = own(new THREE.MeshLambertMaterial({ color: 0x15171a }));
    const chrome = own(new THREE.MeshPhongMaterial({ color: 0xc9ced6, shininess: 100, specular: 0xffffff }));
    const tire = own(new THREE.MeshLambertMaterial({ map: tex.tire }));
    const head = own(new THREE.MeshLambertMaterial({ color: 0xfff6d8, emissive: 0xfff1c0, emissiveIntensity: 0.6 }));
    this.brakeMat = own(new THREE.MeshLambertMaterial({ color: 0x7a0a0a, emissive: 0xff1a1a, emissiveIntensity: 0.25 }));

    this.root.add(this.body);

    const bodyGeo = own(
      extrude(
        profile([
          [-2.25, 0.3],
          [2.12, 0.3],
          [2.3, 0.42],
          [2.26, 0.6],
          [1.0, 0.8],
          [-1.7, 0.88],
          [-2.2, 0.86],
          [-2.3, 0.6],
        ]),
        1.88,
        0.07,
      ),
    );
    const bodyMesh = new THREE.Mesh(bodyGeo, paint);
    bodyMesh.castShadow = shadows;
    this.body.add(bodyMesh);

    const cabinGeo = own(
      extrude(
        profile([
          [0.98, 0.79],
          [0.05, 1.2],
          [-0.95, 1.2],
          [-1.78, 0.86],
        ]),
        1.5,
        0.05,
      ),
    );
    const cabin = new THREE.Mesh(cabinGeo, glass);
    cabin.castShadow = shadows;
    this.body.add(cabin);

    this.roof = new THREE.Mesh(own(new THREE.BoxGeometry(0.95, 0.05, 1.42)), paint);
    this.roof.position.set(-0.45, 1.245, 0);
    this.body.add(this.roof);

    // A-pillars frame the view from the driver's seat.
    const pillarGeo = own(new THREE.BoxGeometry(1.02, 0.045, 0.045));
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(pillarGeo, black);
      pillar.position.set(0.5, 1.0, side * 0.72);
      pillar.rotation.z = Math.atan2(0.41, -0.93);
      this.body.add(pillar);
    }

    // Rear wing.
    const wing = new THREE.Mesh(own(new THREE.BoxGeometry(0.38, 0.05, 1.8)), black);
    wing.position.set(-2.05, 1.12, 0);
    const strutGeo = own(new THREE.BoxGeometry(0.12, 0.26, 0.05));
    for (const side of [-1, 1]) {
      const strut = new THREE.Mesh(strutGeo, black);
      strut.position.set(-2.0, 0.98, side * 0.55);
      this.body.add(strut);
    }
    wing.castShadow = shadows;
    this.body.add(wing);

    // Stripes on the bonnet.
    const stripeMat = own(new THREE.MeshPhongMaterial({ color: 0xf5f5f5, shininess: 80 }));
    const stripe = new THREE.Mesh(own(new THREE.BoxGeometry(1.32, 0.012, 0.16)), stripeMat);
    stripe.position.set(1.62, 0.776, 0);
    stripe.rotation.z = -0.155;
    for (const side of [-1, 1]) {
      const s = stripe.clone();
      s.position.z = side * 0.14;
      this.body.add(s);
    }

    // Lights.
    const lampGeo = own(new THREE.BoxGeometry(0.06, 0.1, 0.42));
    for (const side of [-1, 1]) {
      const h = new THREE.Mesh(lampGeo, head);
      h.position.set(2.27, 0.54, side * 0.6);
      h.rotation.z = -0.35;
      const b = new THREE.Mesh(lampGeo, this.brakeMat);
      b.position.set(-2.31, 0.72, side * 0.6);
      this.body.add(h, b);
    }
    // Exhausts.
    const pipeGeo = own(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 8));
    pipeGeo.rotateZ(Math.PI / 2);
    for (const side of [-1, 1]) {
      const pipe = new THREE.Mesh(pipeGeo, chrome);
      pipe.position.set(-2.32, 0.38, side * 0.4);
      this.body.add(pipe);
    }

    // Driver's helmet (hidden from the driver's own view).
    this.helmet = new THREE.Mesh(own(new THREE.SphereGeometry(0.17, 12, 8)), own(new THREE.MeshPhongMaterial({ color: 0xffc400, shininess: 60 })));
    this.helmet.position.set(-0.3, 1.02, -0.37);
    this.body.add(this.helmet);

    // Cockpit details, only shown in the driver's seat view (kept low so the road stays visible).
    const dashMat = own(new THREE.MeshLambertMaterial({ color: 0x24272c }));
    const dash = new THREE.Mesh(own(new THREE.BoxGeometry(0.3, 0.08, 1.6)), dashMat);
    dash.position.set(0.8, 0.84, 0);
    const hood = new THREE.Mesh(own(new THREE.BoxGeometry(0.5, 0.12, 0.4)), dashMat);
    hood.position.set(0.6, 0.86, -0.37);
    this.steeringWheel = new THREE.Mesh(own(new THREE.TorusGeometry(0.15, 0.022, 6, 24)), black);
    this.steeringWheel.position.set(0.32, 0.88, -0.37);
    this.steeringWheel.rotation.set(0, Math.PI / 2, 0, 'YXZ');
    const marker = new THREE.Mesh(own(new THREE.BoxGeometry(0.02, 0.05, 0.026)), own(new THREE.MeshBasicMaterial({ color: 0xffb000 })));
    marker.position.set(0, 0.15, 0);
    marker.rotation.y = -Math.PI / 2;
    this.steeringWheel.add(marker);
    this.cockpit.add(dash, hood, this.steeringWheel);
    this.cockpit.visible = false;
    this.body.add(this.cockpit);

    this.seat.position.set(-0.22, 1.15, -0.37);
    this.seat.rotation.set(0, -Math.PI / 2, 0);
    this.body.add(this.seat);

    // Wheels: tyre + rim, front ones on steering pivots.
    const tireGeo = own(new THREE.CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, 0.3, 16));
    tireGeo.rotateX(Math.PI / 2);
    const rimGeo = own(new THREE.CylinderGeometry(0.22, 0.22, 0.31, 10));
    rimGeo.rotateX(Math.PI / 2);
    const spokeGeo = own(new THREE.BoxGeometry(0.4, 0.06, 0.32));
    for (const [x, front] of [
      [1.38, true],
      [-1.38, false],
    ] as const) {
      for (const side of [-1, 1]) {
        const pivot = new THREE.Group();
        pivot.position.set(x, WHEEL_RADIUS, side * 0.84);
        const wheel = new THREE.Group();
        const t = new THREE.Mesh(tireGeo, tire);
        t.castShadow = shadows;
        const r = new THREE.Mesh(rimGeo, chrome);
        const s1 = new THREE.Mesh(spokeGeo, black);
        const s2 = s1.clone();
        s2.rotation.z = Math.PI / 2;
        wheel.add(t, r, s1, s2);
        pivot.add(wheel);
        this.root.add(pivot);
        this.wheels.push(wheel);
        if (front) this.frontPivots.push(pivot);
      }
    }
  }

  setDriverView(on: boolean): void {
    this.cockpit.visible = on;
    this.helmet.visible = !on;
    this.roof.visible = !on;
  }

  /**
   * Places the car. `pitch` follows the road grade; lean comes from lateral and
   * longitudinal acceleration. All smoothing uses dt so it is refresh-rate independent.
   */
  update(
    x: number,
    y: number,
    z: number,
    heading: number,
    pitch: number,
    steer: number,
    speed: number,
    yawRate: number,
    accel: number,
    braking: boolean,
    dt: number,
  ): void {
    this.root.position.set(x, y, z);
    this.root.rotation.set(0, -heading, pitch);
    const k = 1 - Math.exp(-8 * dt);
    const targetRoll = Math.max(-0.07, Math.min(0.07, -speed * yawRate * 0.0045));
    const targetPitch = Math.max(-0.05, Math.min(0.04, accel * 0.0035));
    this.roll += (targetRoll - this.roll) * k;
    this.pitch += (targetPitch - this.pitch) * k;
    this.body.rotation.set(this.roll, 0, this.pitch);
    const steerAngle = steer * 0.45;
    for (const p of this.frontPivots) p.rotation.y = -steerAngle;
    this.spin -= (speed * dt) / WHEEL_RADIUS;
    this.spin %= Math.PI * 2;
    for (const w of this.wheels) w.rotation.z = this.spin;
    this.steeringWheel.rotation.z = steer * 1.6;
    this.brakeMat.emissiveIntensity = braking ? 2.2 : 0.25;
  }

  dispose(): void {
    this.root.removeFromParent();
    for (const o of this.owned) o.dispose();
  }
}
