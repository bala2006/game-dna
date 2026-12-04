/**
 * Visual-review harness for the HUD with fake race data: open /src/hud/preview.html?screen=race
 * (also: countdown, menu, pause, results). Not imported by the game.
 * Writes a timing and text-size report to #report and document.title for headless checks.
 */
import { createCarState, LIVERIES, type CarState, type RaceState } from '../contracts';
import { createTrack } from '../track/track';
import { createHud } from './hud';

const params = new URLSearchParams(location.search);
const screen = params.get('screen') ?? 'race';
const track = createTrack();
const root = document.getElementById('hud') as HTMLElement;
const hud = createHud(root, track);

const cars: CarState[] = LIVERIES.map((l, i) => {
  const s = track.pointAt(1200 - i * 38);
  const c = createCarState(i, l, i === 0, s.x, s.z, Math.atan2(s.tx, s.tz));
  c.lap = 1;
  c.raceDistance = track.length + 1200 - i * 38;
  c.lastLapTime = 84.2 + i * 0.4;
  c.bestLapTime = 83.9 + i * 0.35;
  return c;
});
const order = [cars[2], cars[1], cars[0], cars[3], cars[4], cars[5], cars[6], cars[7]];
order.forEach((c, i) => { c.position = i + 1; c.gapToLeader = i * 1.137; });
cars[7].raceDistance -= track.length; // lapped
const player = cars[0];
Object.assign(player, { speed: 78, gear: 7, rpm: 11800, throttle: 1, brake: 0, lapStartTime: 84.1, surface: screen === 'race' ? 'grass' : 'road' });

const race: RaceState = {
  phase: screen === 'countdown' ? 'countdown' : screen === 'menu' ? 'menu' : 'racing',
  time: 112.345, countdownTime: 3.2, lights: 3, laps: 3, cars, order,
  fastestLap: { carId: 1, time: 84.25 }, events: [], playerWrongWay: false,
};

// Headless browsers may not run requestAnimationFrame, so ?timer=1 drives frames with setTimeout.
const tick = () => (params.has('timer') ? setTimeout(frame, 16) : requestAnimationFrame(frame));
const report: string[] = [];
let frames = 0;
let total = 0;
let worst = 0;
function frame(): void {
  frames++;
  if (screen === 'race' && frames === 5) {
    race.events = [{ type: 'checkpoint', carId: 0, index: 2, split: 21.3 }, { type: 'lap', carId: 0, lap: 2, lapTime: 83.912, best: false, personalBest: true }];
  } else if (frames === 6) race.events = [];
  player.rpm = 11000 + (frames % 40) * 50;
  player.x += 0.5;
  const t0 = performance.now();
  hud.update(race, player, frames > 30 ? 'cockpit' : 'chase', 60);
  const dt = performance.now() - t0;
  if (frames > 10) { total += dt; worst = Math.max(worst, dt); }
  if (frames < 120) { tick(); return; }
  finish();
}

function finish(): void {
  if (screen === 'menu') hud.showMenu(() => {});
  if (screen === 'pause') hud.showPause(true, () => {}, () => {});
  if (screen === 'results') {
    race.phase = 'finished';
    cars.forEach((c, i) => { c.finished = i !== 7; c.finishTime = 250 + order.indexOf(c) * 2.1; c.lap = i === 7 ? 2 : 3; });
    hud.showResults(race, () => {});
  }
  const avg = total / Math.max(1, frames - 10);
  report.push(`viewport ${innerWidth}x${innerHeight}`, `update avg ${avg.toFixed(3)} ms, worst ${worst.toFixed(3)} ms`);
  if (race.phase === 'racing') {
    // Worst-case benchmark: every readout changes every call (speed, rpm, gaps, clock, car dots).
    const N = 1000;
    const saved = cars.map((c) => [c.x, c.gapToLeader, race.time]);
    const b0 = performance.now();
    for (let i = 0; i < N; i++) {
      race.time += 1 / 60;
      player.speed = 40 + (i % 50);
      player.rpm = 9000 + (i % 80) * 50;
      player.throttle = (i % 10) / 10;
      for (const c of cars) { c.gapToLeader += 0.001; c.x += 0.3; }
      hud.update(race, player, 'chase', 60);
    }
    const ms = (performance.now() - b0) / N;
    cars.forEach((c, i) => { [c.x, c.gapToLeader, race.time] = saved[i]; });
    hud.update(race, player, 'chase', 60);
    report.push(`bench ${ms.toFixed(4)} ms/update over ${N}`);
  }
  // smallest rendered text among visible HUD text
  let min = Infinity, minWhat = '';
  const small: string[] = [];
  for (const el of root.querySelectorAll<HTMLElement>('*')) {
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && (n.textContent ?? '').trim() !== '');
    if (!own) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || el.getClientRects().length === 0) continue;
    const fs = parseFloat(cs.fontSize);
    if (fs < min) { min = fs; minWhat = `${el.className}:${el.textContent}`; }
    if (fs < 14) small.push(`${fs}px "${(el.textContent ?? '').slice(0, 14)}"`);
  }
  report.push(`min font ${min}px (${minWhat})`, `below 14px: ${small.length ? [...new Set(small)].join(', ') : 'none'}`);
  // overlapping visible readouts
  const boxes = [...root.querySelectorAll<HTMLElement>('.hud')]
    .filter((e) => getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0 && !e.closest('.ah-tr-below'))
    .map((e) => ({ id: e.id || e.className, r: e.getBoundingClientRect() }));
  const overlaps: string[] = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].r, b = boxes[j].r;
    if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) overlaps.push(`${boxes[i].id}~${boxes[j].id}`);
  }
  const off = boxes.filter((b) => b.r.left < 0 || b.r.top < 0 || b.r.right > innerWidth || b.r.bottom > innerHeight).map((b) => b.id);
  report.push(`overlaps: ${overlaps.join(', ') || 'none'}`, `offscreen: ${off.join(', ') || 'none'}`);
  const out = document.getElementById('report') as HTMLElement;
  out.textContent = report.join('\n');
  document.title = `HUDREPORT ${report.join(' | ')}`;
}
tick();
