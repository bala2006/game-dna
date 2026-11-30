/**
 * The shared material set, made once per page and reused by every track: asphalt, grass terrain,
 * paint lines, curbs, guardrails, trees and boards. Built from generated textures only.
 */
import * as THREE from 'three';
import { hsv } from './kit/stage.js';
import { fadeTextureWithDistance } from './kit/world.js';
import { asphaltSurface, chevronTexture, checkerTexture, grassSurface } from './textures.js';

export interface Look {
  road: THREE.MeshStandardMaterial;
  terrain: THREE.MeshStandardMaterial;
  line: THREE.MeshStandardMaterial;
  curb: THREE.MeshStandardMaterial;
  rail: THREE.MeshStandardMaterial;
  post: THREE.MeshStandardMaterial;
  checker: THREE.MeshStandardMaterial;
  chevron: THREE.MeshStandardMaterial;
  crown: THREE.MeshStandardMaterial;
  trunk: THREE.MeshStandardMaterial;
  white: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  /** Everything above plus their textures, so a track teardown can keep them. */
  shared: object[];
  dispose(): void;
}

export function createLook({ anisotropy = 8, quality = 'high' as 'high' | 'low' } = {}): Look {
  const size = quality === 'low' ? 256 : 512;
  const asphalt = asphaltSurface(11, size), grass = grassSurface(23, size);
  for (const t of [asphalt.map, asphalt.normalMap, asphalt.roughnessMap, grass.map, grass.normalMap, grass.roughnessMap]) t.anisotropy = anisotropy;

  const road = new THREE.MeshStandardMaterial({ map: asphalt.map, normalMap: asphalt.normalMap, roughnessMap: asphalt.roughnessMap, roughness: 1, normalScale: new THREE.Vector2(0.7, 0.7) });
  fadeTextureWithDistance(road, asphalt.average, 60, 380);
  const terrain = new THREE.MeshStandardMaterial({
    map: grass.map, normalMap: grass.normalMap, roughnessMap: grass.roughnessMap, roughness: 1, vertexColors: true,
    normalScale: new THREE.Vector2(0.8, 0.8), polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2,
  });
  fadeTextureWithDistance(terrain, grass.average, 50, 420);
  // The two patched materials compile different shaders; keep their program cache keys apart.
  road.customProgramCacheKey = () => 'apex-road';
  terrain.customProgramCacheKey = () => 'apex-terrain';

  const line = new THREE.MeshStandardMaterial({ color: 0xe9e7e0, roughness: 0.65, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const curb = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 });
  const rail = new THREE.MeshStandardMaterial({ color: 0xb7bcc2, metalness: 0.85, roughness: 0.38, side: THREE.DoubleSide });
  const post = new THREE.MeshStandardMaterial({ color: 0x5f646b, metalness: 0.7, roughness: 0.5 });
  const checkerMap = checkerTexture();
  const checker = new THREE.MeshStandardMaterial({ map: checkerMap, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const chevronMap = chevronTexture();
  const chevron = new THREE.MeshStandardMaterial({ map: chevronMap, roughness: 0.5, side: THREE.DoubleSide });
  const crown = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, flatShading: true });
  const trunk = new THREE.MeshStandardMaterial({ color: hsv(25, 0.38, 0.3), roughness: 0.95 });
  const white = new THREE.MeshStandardMaterial({ color: 0xe6e4de, roughness: 0.5 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8d9299, metalness: 0.8, roughness: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x23262d, roughness: 0.7 });

  const materials = [road, terrain, line, curb, rail, post, checker, chevron, crown, trunk, white, steel, dark];
  const textures = [asphalt.map, asphalt.normalMap, asphalt.roughnessMap, grass.map, grass.normalMap, grass.roughnessMap, checkerMap, chevronMap];
  return {
    road, terrain, line, curb, rail, post, checker, chevron, crown, trunk, white, steel, dark,
    shared: [...materials, ...textures],
    dispose() { for (const m of materials) m.dispose(); for (const t of textures) t.dispose(); },
  };
}
