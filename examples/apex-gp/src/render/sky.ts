import * as THREE from 'three';

/**
 * Gradient sky with sun glow, a bright sun disc and sparse fair-weather clouds. Adapted from the kit stage's sky
 * (src/kit/rendering/stage), which does not export its shader. Below the horizon it stays at the horizon color,
 * which is also the fog color, so the ground haze meets the sky without a seam.
 */
const SKY_FRAGMENT = /* glsl */ `
uniform vec3 sunDir, zenith, horizon, sunColor; uniform float time, cloudCover; varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
void main(){
  vec3 d = normalize(vDir);
  float h = max(d.y, 0.0);
  vec3 col = mix(horizon, zenith, pow(h, 0.55));
  float s = max(dot(d, sunDir), 0.0);
  // Warm forward scatter around the sun, strongest near the horizon (afternoon haze).
  col += sunColor * (pow(s, 5.0) * 0.18 * (1.0 - h * 0.6) + pow(s, 64.0) * 0.5);
  if (d.y > 0.0) {
    vec2 uv = d.xz / (d.y + 0.15) * 0.8 + vec2(time * 0.003, time * 0.001);
    float c = fbm(uv);
    float cover = smoothstep(0.78 - 0.24 * cloudCover, 0.82, c) * smoothstep(0.02, 0.22, d.y);
    float lit = smoothstep(-0.1, 0.1, c - fbm(uv + sunDir.xz * 0.05));
    vec3 cloud = mix(vec3(0.55, 0.6, 0.7), vec3(1.1, 1.06, 1.0), lit) * (0.9 + 0.45 * pow(s, 4.0));
    col = mix(col, cloud, cover * 0.85);
  }
  col += sunColor * smoothstep(0.99965, 0.9999, s) * 24.0 * smoothstep(-0.01, 0.02, d.y);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface SkyOptions {
  radius: number;
  sunDirection: THREE.Vector3;
  zenith: THREE.ColorRepresentation;
  horizon: THREE.ColorRepresentation;
  sunColor: THREE.ColorRepresentation;
  /** 0 clear to 1 broken cloud. */
  cloudCover: number;
}

export interface Sky {
  mesh: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  material: THREE.ShaderMaterial;
  /** Advances cloud drift and centers the dome on the camera. */
  update(dt: number, camera: THREE.Camera): void;
}

export function createSky({ radius, sunDirection, zenith, horizon, sunColor, cloudCover }: SkyOptions): Sky {
  const time: THREE.IUniform<number> = { value: 0 };
  const material = new THREE.ShaderMaterial({
    name: 'sky',
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      sunDir: { value: sunDirection },
      zenith: { value: new THREE.Color(zenith) },
      horizon: { value: new THREE.Color(horizon) },
      sunColor: { value: new THREE.Color(sunColor) },
      time,
      cloudCover: { value: cloudCover },
    },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: SKY_FRAGMENT,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), material);
  mesh.name = 'sky';
  mesh.renderOrder = -1;
  mesh.frustumCulled = false;
  return {
    mesh,
    material,
    update(dt, camera) {
      time.value += dt;
      // World position, in case the camera is parented to a car.
      camera.updateMatrixWorld();
      mesh.position.setFromMatrixPosition(camera.matrixWorld);
    },
  };
}
