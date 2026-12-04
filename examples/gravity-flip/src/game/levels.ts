// Level data. Legend:
//  # stone   . air   P start   E exit   K checkpoint   C candy   O spirit orb (one mid-air flip)
//  ^ v < > spikes pointing up / down / left / right
// Platforms and bats use tile units; they ease back and forth along (dx, dy) over `period` ticks.

export interface PlatformDef { x: number; y: number; w: number; dx: number; dy: number; period: number; phase?: number }
export interface BatDef { x: number; y: number; dx: number; dy: number; period: number; phase?: number }
export interface HintDef { x: number; y: number; text: string }
export interface LevelDef {
  name: string;
  subtitle: string;
  map: string[];
  platforms?: PlatformDef[];
  bats?: BatDef[];
  hints?: HintDef[];
}

const ROWS = 17;
const CEIL_Y = (32 - 14) / 32; // platform whose underside is flush with the ceiling
const FLOOR_Y = 16; // platform whose top is flush with the floor

/** Builds a bordered room `w` tiles wide and applies edits. */
class Room {
  g: string[][];
  constructor(readonly w: number) {
    this.g = Array.from({ length: ROWS }, (_, r) => Array.from({ length: w }, (_, c) => (r === 0 || r === ROWS - 1 || c === 0 || c === w - 1 ? '#' : '.')));
  }
  fill(c0: number, r0: number, c1: number, r1: number, ch: string): this {
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) this.g[r][c] = ch;
    return this;
  }
  put(c: number, r: number, ch: string): this { this.g[r][c] = ch; return this; }
  /** Opens a pit in the floor (row 16) and/or ceiling (row 0). */
  pit(c0: number, c1: number, floor: boolean, ceiling: boolean): this {
    if (floor) this.fill(c0, ROWS - 1, c1, ROWS - 1, '.');
    if (ceiling) this.fill(c0, 0, c1, 0, '.');
    return this;
  }
  /** Floor-to-ceiling wall at column c with an opening from row a to row b. */
  wall(c: number, a: number, b: number): this {
    for (let r = 1; r <= 15; r++) if (r < a || r > b) this.g[r][c] = '#';
    return this;
  }
  build(): string[] { return this.g.map((row) => row.join('')); }
}

const L1 = new Room(30)
  .put(2, 15, 'P').put(6, 15, 'K').fill(10, 15, 15, 15, '^').fill(16, 1, 19, 1, 'v')
  .put(10, 1, 'C').put(22, 8, 'C').put(25, 15, 'C').put(27, 15, 'E')
  .build();

const L2 = new Room(40)
  .wall(8, 5, 11).wall(19, 5, 11).wall(29, 5, 11)
  .put(2, 15, 'P').put(11, 1, 'K').fill(15, 1, 18, 1, 'v').fill(12, 15, 15, 15, '^')
  .fill(25, 15, 28, 15, '^').fill(35, 1, 37, 1, 'v')
  .put(11, 8, 'C').put(23, 4, 'C').put(34, 14, 'C').put(37, 15, 'E')
  .build();

const L3 = new Room(40)
  .pit(5, 12, true, true).pit(17, 24, true, true).pit(30, 32, false, true).pit(29, 39, true, false)
  .put(2, 15, 'P').put(14, 1, 'K').fill(14, 15, 15, 15, '^').put(26, 15, 'K')
  .put(9, 15, 'C').put(21, 8, 'C').put(34, 4, 'C').put(38, 1, 'E')
  .build();

const L4 = new Room(50)
  .wall(6, 5, 11).fill(23, 1, 23, 11, '#')
  .fill(7, 1, 22, 1, 'v').fill(7, 15, 19, 15, '^')
  .put(9, 3, 'O').put(14, 13, 'O').put(19, 3, 'O')
  .put(2, 15, 'P').put(27, 15, 'K')
  .put(29, 8, 'C').put(38, 5, 'C').put(41, 8, 'C').put(46, 15, 'E')
  .build();

const L5 = new Room(60)
  .pit(12, 20, true, true).pit(44, 54, true, false).pit(47, 53, false, true)
  .fill(6, 15, 8, 15, '^')
  .fill(24, 1, 37, 1, 'v').fill(24, 15, 37, 15, '^')
  .put(27, 4, 'O').put(31, 12, 'O').put(35, 4, 'O')
  .put(2, 15, 'P').put(22, 15, 'K').put(40, 15, 'K')
  .put(5, 10, 'C').put(16, 8, 'C').put(33, 8, 'C').put(57, 1, 'E')
  .build();

export const LEVELS: LevelDef[] = [
  {
    name: 'Graveyard Gate',
    subtitle: 'Gravity is only a suggestion.',
    map: L1,
    hints: [
      { x: 3.5, y: 12.6, text: '← → or A D to move' },
      { x: 8, y: 10.6, text: 'SPACE / ↑ / W flips gravity' },
      { x: 14, y: 4, text: 'Walk the ceiling over the spikes' },
      { x: 22.5, y: 11.5, text: 'Flip in place to grab the candy' },
    ],
  },
  {
    name: 'Crypt Corridors',
    subtitle: 'Thread the gaps mid-fall.',
    map: L2,
    hints: [{ x: 4.5, y: 9, text: 'Flip early to fly through the gap' }],
  },
  {
    name: 'Haunted Elevators',
    subtitle: 'The floor is optional. So is the ceiling.',
    map: L3,
    platforms: [
      { x: 5, y: FLOOR_Y, w: 3, dx: 5, dy: 0, period: 300 },
      { x: 17, y: CEIL_Y, w: 3, dx: 5, dy: 0, period: 300, phase: 0.5 },
      { x: 17, y: FLOOR_Y, w: 3, dx: 5, dy: 0, period: 300 },
      { x: 29, y: FLOOR_Y, w: 3, dx: 3, dy: -9, period: 300 },
    ],
    hints: [
      { x: 6.5, y: 12.5, text: 'Ride the coffin lids' },
      { x: 33, y: 11.5, text: 'Ride up, then flip' },
    ],
  },
  {
    name: 'Belfry of Bats',
    subtitle: 'Spirit orbs grant one flip in mid-air.',
    map: L4,
    bats: [
      { x: 30, y: 2, dx: 0, dy: 12, period: 150 },
      { x: 35, y: 2, dx: 0, dy: 12, period: 150, phase: 0.5 },
      { x: 38, y: 14.5, dx: 6, dy: 0, period: 200 },
      { x: 44, y: 1.5, dx: -6, dy: 0, period: 200 },
    ],
    hints: [{ x: 3.5, y: 9.5, text: 'Touch an orb, then flip!' }],
  },
  {
    name: 'The Witching Hour',
    subtitle: 'Everything, all at once.',
    map: L5,
    platforms: [
      { x: 12, y: FLOOR_Y, w: 3, dx: 6, dy: 0, period: 280 },
      { x: 12, y: CEIL_Y, w: 3, dx: 6, dy: 0, period: 280, phase: 0.5 },
      { x: 44, y: FLOOR_Y, w: 3, dx: 8, dy: 0, period: 300 },
    ],
    bats: [
      { x: 16, y: 1, dx: 0, dy: 13, period: 140 },
      { x: 49, y: 6, dx: 0, dy: 9, period: 150, phase: 0.5 },
    ],
  },
];
