/** Small top-down map of the circuit with the car's position. */
import type { Track } from '../core/track';

export class Minimap {
  private readonly ctx: CanvasRenderingContext2D | null;
  private base: HTMLCanvasElement | null = null;
  private scale = 1;
  private ox = 0;
  private oz = 0;
  private size = 0;
  private lastDraw = -Infinity;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d');
  }

  setTrack(track: Track): void {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const css = this.canvas.clientWidth || 120;
    const size = Math.round(css * dpr);
    this.canvas.width = size;
    this.canvas.height = size;
    this.size = size;
    const pad = size * 0.1;
    const w = track.maxX - track.minX;
    const h = track.maxZ - track.minZ;
    this.scale = (size - pad * 2) / Math.max(w, h);
    this.ox = pad + ((size - pad * 2) - w * this.scale) / 2 - track.minX * this.scale;
    this.oz = pad + ((size - pad * 2) - h * this.scale) / 2 - track.minZ * this.scale;

    const base = document.createElement('canvas');
    base.width = size;
    base.height = size;
    const c = base.getContext('2d');
    if (c) {
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.beginPath();
      for (let i = 0; i <= track.count; i++) {
        const k = i % track.count;
        const x = this.ox + track.x[k] * this.scale;
        const y = this.oz + track.z[k] * this.scale;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.strokeStyle = 'rgba(0,0,0,0.55)';
      c.lineWidth = 7 * dpr;
      c.stroke();
      c.strokeStyle = 'rgba(235,240,245,0.95)';
      c.lineWidth = 3 * dpr;
      c.stroke();
      // Start/finish line.
      const sx = this.ox + track.x[0] * this.scale;
      const sy = this.oz + track.z[0] * this.scale;
      const nx = -track.tz[0];
      const nz = track.tx[0];
      c.beginPath();
      c.moveTo(sx - nx * 6 * dpr, sy - nz * 6 * dpr);
      c.lineTo(sx + nx * 6 * dpr, sy + nz * 6 * dpr);
      c.strokeStyle = '#ffb000';
      c.lineWidth = 3 * dpr;
      c.stroke();
    }
    this.base = base;
    this.lastDraw = -Infinity;
  }

  /** Redraws at most ~30 times per second. */
  draw(now: number, x: number, z: number, heading: number): void {
    const c = this.ctx;
    if (!c || !this.base || now - this.lastDraw < 33) return;
    this.lastDraw = now;
    const s = this.size;
    c.clearRect(0, 0, s, s);
    c.drawImage(this.base, 0, 0);
    const px = this.ox + x * this.scale;
    const py = this.oz + z * this.scale;
    const r = s * 0.05;
    c.save();
    c.translate(px, py);
    c.rotate(heading);
    c.beginPath();
    c.moveTo(r * 1.3, 0);
    c.lineTo(-r * 0.8, r * 0.75);
    c.lineTo(-r * 0.4, 0);
    c.lineTo(-r * 0.8, -r * 0.75);
    c.closePath();
    c.fillStyle = '#ff3b30';
    c.strokeStyle = '#fff';
    c.lineWidth = Math.max(1, s * 0.012);
    c.fill();
    c.stroke();
    c.restore();
  }
}
