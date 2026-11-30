import type { GroundTuning } from './kit/controller.js';
import { CONTRACTS } from './contracts.js';

/** Every gameplay number in one place. Distances in metres, speeds in m/s, times in seconds unless named `Ticks`. */
export const TUNING = {
  world: {
    /** Half size of the playable square; matches `CONTRACTS.spatial.bounds`. */
    half: CONTRACTS.spatial.bounds.max[0] as number,
    plazaRadius: 9,
    wellRadius: 1.1,
    houseCount: { min: 11, max: 15 },
    /** Wall footprint ranges: width along the house's local x, depth along its local z. */
    houseWidth: [6.5, 10],
    houseDepth: [5.5, 8],
    /** Clear street between two houses, wall to wall. */
    streetGap: 3.6,
    treeCount: 34,
    treeSpacing: 4.2,
    treeClearOfHouses: 1.8,
    lanternCount: 6,
    lanternSpacing: 13,
    lanternClearance: 1.6,
    firstLanternDistance: [7, 15],
    attempts: 24,
  },
  player: {
    radius: CONTRACTS.spatial.scales.playerRadius,
    height: CONTRACTS.spatial.scales.playerHeight,
    ground: {
      jog: 3.6,
      sprint: 3.6,
      toTop: 0.2,
      toStop: 0.12,
      airControl: 0.35,
      overspeed: 1.15,
      turnTau: 0.11,
      turnMinSpeed: 0.3,
      jump: 4.6,
      gravity: 19,
      coyoteTime: 0.1,
      jumpBuffer: 0.12,
    } satisfies GroundTuning,
    spawn: { x: 0, z: -5.5 },
  },
  use: {
    /** Horizontal reach from the player's feet to a lantern post, m. */
    range: 2.2,
    /** The player is rooted while striking the match, s. */
    rootSeconds: 0.4,
  },
  zombie: {
    radius: CONTRACTS.spatial.scales.zombieRadius,
    catchRadius: 0.8,
    minSpawnDistance: 32,
    huntSpeed: 1.8,
    chaseSpeed: 2.9,
    /** Added to both speeds per lit lantern: the light angers it. */
    perLantern: 0.11,
    accel: 7,
    sightEnter: 22,
    sightExit: 30,
    /** Delay between first sight and the chase: the telegraph, s. */
    noticeSeconds: 0.35,
    /** Line of sight lost for this long drops the chase, s. */
    forgetSeconds: 1.5,
    /** Without sight, the zombie refreshes the last known position from scent this often, s. */
    scentSeconds: 7,
    sightEveryTicks: 6,
    repathEveryTicks: 20,
    maxExpansions: 9000,
    /** Extra clearance the nav grid keeps from walls beyond the body radius. */
    navMargin: 0.15,
  },
} as const;

export type Tuning = typeof TUNING;
