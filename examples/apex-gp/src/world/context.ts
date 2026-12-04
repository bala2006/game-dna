import type * as THREE from 'three';
import type { Track } from '../track/track.js';
import type { WorldMaterials } from './textures.js';
import type { Batch, Placement } from './util.js';

/** Static batches, one merged mesh (one draw call) each. */
export interface WorldBatches {
  road: Batch;
  paint: Batch;
  kerb: Batch;
  gravel: Batch;
  concrete: Batch;
  metal: Batch;
  glass: Batch;
  ads: Batch;
  fence: Batch;
}

/** Instances collected while building, turned into one InstancedMesh each at the end. */
export interface InstanceList { matrices: THREE.Matrix4[]; colors: THREE.Color[] }

export interface WorldContext {
  track: Track;
  seed: number;
  place: Placement;
  mats: WorldMaterials;
  batches: WorldBatches;
  crowd: InstanceList;
  flags: InstanceList;
  /** Meshes built directly (instanced, gantry, bridge, lights). */
  objects: THREE.Object3D[];
  /** Start-light materials, one per column, left to right as seen from the grid. */
  lights: THREE.MeshStandardMaterial[];
}
