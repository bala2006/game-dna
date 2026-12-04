import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { createResourceTracker } from '../kit/core/dispose/implementation.js';
import { shadowFrame } from '../kit/rendering/stage/implementation.js';
import { LIGHTING, PALETTE, QUALITY_PRESETS, SUN_DIRECTION, shadowTexel, type Quality, type QualityPreset } from './look.js';
import { LookPass } from './post.js';
import { createSky } from './sky.js';

/**
 * Sunny-afternoon renderer. Built from kit pieces (shadowFrame texel snapping, resource tracker, the stage's sky
 * design) instead of createStage, because the game needs a runtime quality switch with a medium tier, a 0.05 m
 * near plane for the cockpit, linear fog starting at 300 m and a canvas sized to its container.
 *
 * Frame: RenderPass (MSAA x4, half float, depth texture) -> UnrealBloomPass (HDR threshold, emissives only)
 * -> LookPass (heat shimmer, speed blur, vignette) -> OutputPass (ACES + sRGB). `low` renders straight to the screen.
 */
export interface GameRenderer {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** The shadow-casting sun. Its box follows `focus` in `render`. */
  readonly sun: THREE.DirectionalLight;
  readonly quality: Quality;
  /** Moves the sun's shadow box to `focus` (usually the player car), updates sky and post, then draws once. */
  render(dt: number, focus: { x: number; z: number }): void;
  resize(): void;
  setQuality(q: 'low' | 'medium' | 'high'): void;
  dispose(): void;
}

const SKY_RADIUS = 3400;
const CAMERA_FAR = 4000;
const SUN_DISTANCE = 160;
/** Above this focus speed (m/s) a jump is treated as a teleport (reset, replay cut), not motion. */
const TELEPORT_SPEED = 160;

export function createRenderer(container: HTMLElement, quality: Quality = 'high'): GameRenderer {
  const resources = createResourceTracker();
  const track = resources.track;

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', stencil: false });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LIGHTING.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(PALETTE.skyHorizon);
  renderer.domElement.style.display = 'block';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, 1, 0.05, CAMERA_FAR);
  const sunDirection = new THREE.Vector3(SUN_DIRECTION.x, SUN_DIRECTION.y, SUN_DIRECTION.z);

  // Sky, fog and the environment map all come from one palette so they agree at the horizon.
  const sky = createSky({
    radius: SKY_RADIUS, sunDirection, cloudCover: 0.35,
    zenith: PALETTE.skyZenith, horizon: PALETTE.skyHorizon, sunColor: PALETTE.sunColor,
  });
  track(sky.mesh);
  scene.add(sky.mesh);
  scene.fog = new THREE.Fog(PALETTE.skyHorizon, LIGHTING.fogNear, LIGHTING.fogFar);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const envDome = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), sky.material);
  envScene.add(envDome);
  const envTarget = track(pmrem.fromScene(envScene, 0.02, 0.1, 200));
  scene.environment = envTarget.texture;
  scene.environmentIntensity = LIGHTING.environmentIntensity;
  envDome.geometry.dispose();
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(PALETTE.hemiSky, PALETTE.hemiGround, LIGHTING.hemiIntensity);
  hemi.name = 'hemi';
  const sun = track(new THREE.DirectionalLight(PALETTE.sunColor, LIGHTING.sunIntensity));
  sun.name = 'sun';
  sun.castShadow = true;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = SUN_DISTANCE + 200;
  sun.target.name = 'sun-target';
  scene.add(hemi, sun, sun.target);

  let composer: EffectComposer | null = null;
  let look: LookPass | null = null;
  const ensureComposer = (): EffectComposer => {
    if (composer) return composer;
    const target = new THREE.WebGLRenderTarget(1, 1, {
      samples: 4, type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(1, 1),
    });
    composer = new EffectComposer(renderer, target);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), LIGHTING.bloomStrength, LIGHTING.bloomRadius, LIGHTING.bloomThreshold));
    look = new LookPass(camera, LIGHTING.vignette);
    composer.addPass(look);
    composer.addPass(new OutputPass());
    return composer;
  };

  let current: Quality = quality;
  let preset: QualityPreset = QUALITY_PRESETS[quality];
  let texel = shadowTexel(preset);

  const resize = (): void => {
    const w = Math.max(1, container.clientWidth || innerWidth);
    const h = Math.max(1, container.clientHeight || innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (composer) {
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(w, h);
    }
  };

  const applyQuality = (q: Quality): void => {
    current = q;
    preset = QUALITY_PRESETS[q];
    texel = shadowTexel(preset);
    renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, preset.pixelRatioCap));
    if (sun.shadow.mapSize.x !== preset.shadowMapSize) {
      sun.shadow.mapSize.set(preset.shadowMapSize, preset.shadowMapSize);
      sun.shadow.map?.dispose();
      sun.shadow.map = null; // three re-creates it at the new size on the next shadow render
    }
    const e = preset.shadowHalfExtent, cam = sun.shadow.camera;
    cam.left = -e; cam.right = e; cam.top = e; cam.bottom = -e;
    cam.updateProjectionMatrix();
    if (preset.post) ensureComposer();
    resize();
  };
  applyQuality(quality);

  addEventListener('resize', resize);
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  observer?.observe(container);

  // Focus motion gives speed and travel direction without widening the interface: the shadow box leads the car
  // and the speed blur ramps with it.
  let hasLast = false, lastX = 0, lastZ = 0, speedEst = 0, dirX = 0, dirZ = 1, time = 0;
  const center = { x: 0, y: 0, z: 0 };

  return {
    renderer, scene, camera, sun,
    get quality() { return current; },
    render(dt, focus) {
      const step = Math.min(Math.max(dt, 0), 0.1);
      time += step;
      if (hasLast && step > 0) {
        const dx = focus.x - lastX, dz = focus.z - lastZ, d = Math.hypot(dx, dz), raw = d / step;
        if (raw > TELEPORT_SPEED) speedEst = 0;
        else {
          const a = 1 - Math.exp(-step * 5);
          speedEst += (raw - speedEst) * a;
          if (d > 1e-3) { dirX += (dx / d - dirX) * a; dirZ += (dz / d - dirZ) * a; }
        }
      }
      hasLast = true; lastX = focus.x; lastZ = focus.z;

      const dl = Math.hypot(dirX, dirZ);
      const lead = dl > 0.1 ? Math.min(speedEst * 0.35, preset.shadowHalfExtent * 0.4) / dl : 0;
      center.x = focus.x + dirX * lead;
      center.z = focus.z + dirZ * lead;
      // Same point for focus and aim: the box moves in whole texels and never tilts, so edges do not crawl.
      const frame = shadowFrame({ focus: center, ahead: center, sunDirection: SUN_DIRECTION, distance: SUN_DISTANCE, texel });
      sun.position.set(frame.light.x, frame.light.y, frame.light.z);
      sun.target.position.set(frame.target.x, frame.target.y, frame.target.z);

      sky.update(step, camera);
      if (preset.post && composer && look) {
        const t = Math.min(Math.max((speedEst - 45) / 45, 0), 1);
        look.setFrame(t * t * (3 - 2 * t), current === 'high' ? 1 : 0.7, time, camera.aspect);
        composer.render(step);
      } else {
        renderer.render(scene, camera);
      }
    },
    resize,
    setQuality(q) {
      if (q !== current) applyQuality(q);
    },
    dispose() {
      removeEventListener('resize', resize);
      observer?.disconnect();
      if (composer) {
        for (const pass of composer.passes) pass.dispose();
        composer.renderTarget1.depthTexture?.dispose();
        composer.renderTarget2.depthTexture?.dispose();
        composer.dispose();
        composer = null; look = null;
      }
      resources.dispose();
      scene.environment = null;
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
