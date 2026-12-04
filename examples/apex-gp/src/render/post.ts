import * as THREE from 'three';
import { FullScreenQuad, Pass } from 'three/addons/postprocessing/Pass.js';

/**
 * One full-screen pass for the "feel" of the frame, after bloom and before OutputPass (so it works in linear HDR):
 * - heat shimmer: a small ripple over distant ground-level pixels (70-1400 m, below 3 m world height), found from
 *   the scene depth so cars near the camera and the sky are never distorted;
 * - speed blur: a radial blur toward the screen center at the edges, scaled by `speed` 0..1;
 * - vignette, slightly stronger at speed.
 * Costs one depth fetch and one color fetch per pixel, plus 6 fetches only where the speed blur is active.
 */
const FRAGMENT = /* glsl */ `
uniform sampler2D tDiffuse, tDepth;
uniform mat4 uProjInv, uCamWorld;
uniform float uVignette, uSpeed, uHeat, uTime, uAspect;
varying vec2 vUv;
void main(){
  vec2 uv = vUv;
  float z = texture2D(tDepth, vUv).x;
  if (uHeat > 0.0 && z < 1.0) {
    vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
    v.xyz /= v.w;
    float dist = length(v.xyz);
    float wy = (uCamWorld * vec4(v.xyz, 1.0)).y;
    float m = uHeat * smoothstep(70.0, 220.0, dist) * (1.0 - smoothstep(700.0, 1400.0, dist)) * (1.0 - smoothstep(0.3, 3.0, wy));
    uv += m * vec2(0.0011 * sin(vUv.y * 520.0 + uTime * 6.3) * sin(vUv.x * 37.0 + uTime * 1.7),
                   0.0007 * sin(vUv.x * 410.0 - uTime * 4.9));
  }
  vec4 c = texture2D(tDiffuse, uv);
  vec2 d = vUv - 0.5;
  float r = length(d * vec2(uAspect, 1.0));
  float k = uSpeed * smoothstep(0.3, 0.85, r);
  if (k > 0.002) {
    vec4 acc = c;
    for (int i = 1; i <= 6; i++) acc += texture2D(tDiffuse, uv - d * (k * 0.009 * float(i)));
    c = acc / 7.0;
  }
  c.rgb *= clamp(1.0 - (uVignette + 0.12 * uSpeed) * dot(d, d) * 2.0, 0.0, 1.0);
  gl_FragColor = c;
}`;

export class LookPass extends Pass {
  readonly material: THREE.ShaderMaterial;
  private readonly quad: FullScreenQuad;
  private readonly u: {
    tDiffuse: THREE.IUniform<THREE.Texture | null>;
    tDepth: THREE.IUniform<THREE.Texture | null>;
    uSpeed: THREE.IUniform<number>;
    uHeat: THREE.IUniform<number>;
    uTime: THREE.IUniform<number>;
    uAspect: THREE.IUniform<number>;
  };

  constructor(camera: THREE.PerspectiveCamera, vignette: number) {
    super();
    this.u = {
      tDiffuse: { value: null }, tDepth: { value: null },
      uSpeed: { value: 0 }, uHeat: { value: 1 }, uTime: { value: 0 }, uAspect: { value: camera.aspect },
    };
    this.material = new THREE.ShaderMaterial({
      name: 'look-pass',
      uniforms: {
        ...this.u,
        // Live references: three updates these matrices in place, so no per-frame copy is needed.
        uProjInv: { value: camera.projectionMatrixInverse },
        uCamWorld: { value: camera.matrixWorld },
        uVignette: { value: vignette },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    this.quad = new FullScreenQuad(this.material);
  }

  /** speed 0..1 (radial blur), heat 0..1 (shimmer), time in seconds. */
  setFrame(speed: number, heat: number, time: number, aspect: number): void {
    this.u.uSpeed.value = speed;
    this.u.uHeat.value = heat;
    this.u.uTime.value = time;
    this.u.uAspect.value = aspect;
  }

  override render(renderer: THREE.WebGLRenderer, writeBuffer: THREE.WebGLRenderTarget, readBuffer: THREE.WebGLRenderTarget): void {
    this.u.tDiffuse.value = readBuffer.texture;
    this.u.tDepth.value = readBuffer.depthTexture;
    if (readBuffer.depthTexture === null) this.u.uHeat.value = 0;
    if (this.renderToScreen) {
      renderer.setRenderTarget(null);
    } else {
      renderer.setRenderTarget(writeBuffer);
      if (this.clear) renderer.clear();
    }
    this.quad.render(renderer);
  }

  override dispose(): void {
    this.material.dispose();
    this.quad.dispose();
  }
}
