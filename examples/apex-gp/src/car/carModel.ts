/**
 * Procedural open-wheel race car view. Reads CarState only; never writes the simulation.
 * Hierarchy: group (ground, x/z/heading) > bodyPivot (roll, pitch, bounce) > body (all sprung parts).
 * Wheels and suspension hang from group, so body roll never tilts them: wheel pivot > steer (yaw) > spin (about X).
 */
import * as THREE from 'three';
import { CAR_DIMS, type CarLivery, type CarState } from '../contracts.js';
import {
  BODY_PIVOT_Y, FRONT_AXLE_Z, REAR_AXLE_Z, STEERING_WHEEL_POS, STEERING_WHEEL_TILT, getCarGeometries, type TireSet,
} from './geometry.js';
import { carbonTexture, numberTexture, wheelDisplay } from './textures.js';

export interface CarModel {
  group: THREE.Group;
  update(car: CarState, dt: number): void;
  setCockpitView(on: boolean): void;
  dispose(): void;
}

/** Front wheel yaw at full steer (rad). Positive steer = left = positive rotation.y. */
export const STEER_ANGLE_MAX = 0.38;
/** Steering wheel turns this many times the road wheel angle. */
export const STEERING_WHEEL_RATIO = 3;
const G = 9.81;
/** Body roll per g of lateral acceleration (0.6 deg), and its limit. */
const ROLL_PER_G = (0.6 * Math.PI) / 180;
const ROLL_MAX = (3 * Math.PI) / 180;
/** Nose-down pitch per g of braking (0.25 deg), and its limit. */
const PITCH_PER_G = (0.25 * Math.PI) / 180;
const PITCH_MAX = (1.5 * Math.PI) / 180;
const BODY_SMOOTH_S = 0.12;
/** Wheel rotation per frame (rad) above which tire logos swap to the blurred tire, and back below. */
const BLUR_ON = 0.9;
const BLUR_OFF = 0.75;

interface Wheel { steer: THREE.Group; spin: THREE.Group; tire: THREE.Mesh; set: TireSet; radius: number }

function paint(color: number): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({ color, metalness: 0.35, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.05 });
}

export function createCarModel(livery: CarLivery): CarModel {
  const geo = getCarGeometries();

  // ---- materials (per car, so liveries never share state)
  const carbonMap = carbonTexture();
  const numberMap = numberTexture(livery);
  const display = wheelDisplay();
  const mPrimary = paint(livery.primary);
  const mSecondary = paint(livery.secondary);
  const mCarbon = new THREE.MeshPhysicalMaterial({
    color: 0x2a2d33, map: carbonMap, metalness: 0.25, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.15,
  });
  const mLight = new THREE.MeshStandardMaterial({ color: 0x2a0000, emissive: 0xff1a1a, emissiveIntensity: 0.3, roughness: 0.4 });
  const mDecal = new THREE.MeshStandardMaterial({
    map: numberMap, transparent: true, roughness: 0.35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const mVisor = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0e, metalness: 0.9, roughness: 0.08, clearcoat: 1, iridescence: 0.7 });
  const mDisplay = new THREE.MeshBasicMaterial({ color: display ? 0xffffff : 0x40ff80, map: display?.texture ?? null, toneMapped: false });
  const mSusp = new THREE.MeshStandardMaterial({ color: 0x15171a, metalness: 0.6, roughness: 0.45 });
  const mTire = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0 });
  const mRim = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.75, roughness: 0.3 });
  const materials: THREE.Material[] = [mPrimary, mSecondary, mCarbon, mLight, mDecal, mVisor, mDisplay, mSusp, mTire, mRim];
  const textures = [carbonMap, numberMap, display?.texture].filter((t): t is THREE.CanvasTexture => !!t);

  // ---- hierarchy
  const group = new THREE.Group();
  group.name = `car-${livery.name}`;
  const bodyPivot = new THREE.Group();
  bodyPivot.name = 'bodyPivot';
  bodyPivot.position.y = BODY_PIVOT_Y;
  const body = new THREE.Group();
  body.name = 'body';
  body.position.y = -BODY_PIVOT_Y;
  bodyPivot.add(body);
  group.add(bodyPivot);

  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, name: string, parent: THREE.Object3D, shadow = true) => {
    const o = new THREE.Mesh(g, m);
    o.name = name;
    o.castShadow = shadow;
    o.receiveShadow = shadow;
    parent.add(o);
    return o;
  };
  mesh(geo.primary, mPrimary, 'paintPrimary', body);
  mesh(geo.secondary, mSecondary, 'paintSecondary', body);
  mesh(geo.carbon, mCarbon, 'carbon', body);
  mesh(geo.light, mLight, 'rearLight', body, false);
  const decal = mesh(geo.decal, mDecal, 'numberDecal', body, false);
  decal.visible = !!numberMap;
  const helmet = mesh(geo.helmet, mSecondary, 'helmet', body);
  const visor = mesh(geo.visor, mVisor, 'visor', body);
  mesh(geo.suspension, mSusp, 'suspension', group);

  const column = new THREE.Group();
  column.name = 'steeringColumn';
  column.position.set(STEERING_WHEEL_POS.x, STEERING_WHEEL_POS.y, STEERING_WHEEL_POS.z);
  column.rotation.x = STEERING_WHEEL_TILT;
  body.add(column);
  const steeringWheel = new THREE.Group();
  steeringWheel.name = 'steeringWheel';
  column.add(steeringWheel);
  mesh(geo.steering, mCarbon, 'steeringWheelBody', steeringWheel);
  mesh(geo.display, mDisplay, 'steeringDisplay', steeringWheel, false);

  const wheels: Wheel[] = [];
  const addWheel = (id: string, x: number, z: number, radius: number, set: TireSet, rim: THREE.BufferGeometry, side: 1 | -1) => {
    const pivot = new THREE.Group();
    pivot.name = `wheel${id}`;
    pivot.position.set(x, radius, z);
    const steer = new THREE.Group();
    steer.name = `steer${id}`;
    const spin = new THREE.Group();
    spin.name = `spin${id}`;
    pivot.add(steer);
    steer.add(spin);
    const tire = mesh(set.marked, mTire, `tire${id}`, spin);
    const rimMesh = mesh(rim, mRim, `rim${id}`, spin);
    // Mirror the right-hand wheels so the rim face points outward; three flips the front face for negative scale.
    tire.scale.x = side;
    rimMesh.scale.x = side;
    group.add(pivot);
    wheels.push({ steer, spin, tire, set, radius });
  };
  const hf = CAR_DIMS.trackFront / 2, hr = CAR_DIMS.trackRear / 2;
  addWheel('FL', hf, FRONT_AXLE_Z, CAR_DIMS.wheelRadiusFront, geo.tireFront, geo.rimFront, 1);
  addWheel('FR', -hf, FRONT_AXLE_Z, CAR_DIMS.wheelRadiusFront, geo.tireFront, geo.rimFront, -1);
  addWheel('RL', hr, REAR_AXLE_Z, CAR_DIMS.wheelRadiusRear, geo.tireRear, geo.rimRear, 1);
  addWheel('RR', -hr, REAR_AXLE_Z, CAR_DIMS.wheelRadiusRear, geo.tireRear, geo.rimRear, -1);

  // ---- animation state
  let roll = 0, pitch = 0, bounceAmp = 0, bouncePhase = 0;
  let blurred = false, cockpit = false;
  let shownGear = '', shownLit = -1;

  const update = (car: CarState, dt: number) => {
    group.position.set(car.x, 0, car.z);
    group.rotation.y = car.heading;

    const steerAngle = car.steer * STEER_ANGLE_MAX;
    wheels[0]!.steer.rotation.y = steerAngle;
    wheels[1]!.steer.rotation.y = steerAngle;
    for (const w of wheels) w.spin.rotation.x = car.wheelSpin;
    steeringWheel.rotation.z = -steerAngle * STEERING_WHEEL_RATIO; // top of the wheel moves left (+X) for a left turn

    // Swap to the blurred tire when the logos would alias (two logos, so the pattern repeats every pi).
    if (dt > 0) {
      const perFrame = (Math.abs(car.speed) * dt) / CAR_DIMS.wheelRadiusFront;
      const next = blurred ? perFrame > BLUR_OFF : perFrame > BLUR_ON;
      if (next !== blurred) {
        blurred = next;
        for (const w of wheels) w.tire.geometry = blurred ? w.set.plain : w.set.marked;
      }
    }

    // Body roll outward (left turn lifts the left side), nose dives under braking, smoothed over 0.12 s.
    const k = dt > 0 ? 1 - Math.exp(-dt / BODY_SMOOTH_S) : 0;
    const rollTarget = THREE.MathUtils.clamp((car.latAccel / G) * ROLL_PER_G, -ROLL_MAX, ROLL_MAX);
    const pitchTarget = THREE.MathUtils.clamp((-car.accel / G) * PITCH_PER_G, -PITCH_MAX, PITCH_MAX);
    roll += (rollTarget - roll) * k;
    pitch += (pitchTarget - pitch) * k;
    bodyPivot.rotation.z = roll;
    bodyPivot.rotation.x = pitch;

    // Ride-height bounce on kerbs (fast rumble) and grass (slower, irregular), faded in and out.
    const speedFade = Math.min(1, Math.abs(car.speed) / 8);
    const ampTarget = (car.surface === 'kerb' ? 0.01 : car.surface === 'grass' ? 0.008 : 0) * speedFade;
    bounceAmp += (ampTarget - bounceAmp) * (dt > 0 ? 1 - Math.exp(-dt / 0.08) : 0);
    const freq = car.surface === 'grass' ? 7 : 14 + Math.abs(car.speed) * 0.1;
    bouncePhase = (bouncePhase + dt * freq * Math.PI * 2) % (Math.PI * 200);
    const wave = car.surface === 'grass' ? 0.6 * Math.sin(bouncePhase) + 0.4 * Math.sin(bouncePhase * 2.37) : Math.sin(bouncePhase);
    bodyPivot.position.y = BODY_PIVOT_Y + bounceAmp * (0.5 + 0.5 * wave);

    mLight.emissiveIntensity = car.brake > 0.1 ? 4 : 0.3;

    if (cockpit && display) {
      const gear = car.gear <= 0 ? (car.speed < -0.5 ? 'R' : 'N') : String(car.gear);
      const lit = THREE.MathUtils.clamp(Math.round(((car.rpm - 9000) / 3500) * 15), 0, 15);
      if (gear !== shownGear || lit !== shownLit) {
        shownGear = gear;
        shownLit = lit;
        display.draw(gear, lit);
      }
    }
  };

  const setCockpitView = (on: boolean) => {
    cockpit = on;
    // The helmet, visor and collar sit within 0.25 m of COCKPIT_EYE; nothing else does.
    helmet.visible = !on;
    visor.visible = !on;
    shownLit = -1;
  };

  const dispose = () => {
    group.removeFromParent();
    for (const m of materials) m.dispose();
    for (const t of textures) t.dispose();
    // Geometries are shared by all cars; free them with disposeCarGeometries() when the last car goes.
  };

  return { group, update, setCockpitView, dispose };
}

export { disposeCarGeometries } from './geometry.js';
