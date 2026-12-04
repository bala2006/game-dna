// Procedurally generated Halloween textures (canvas 2D). Called once from BootScene.
import Phaser from 'phaser';

export const PAL = {
  night: 0x0b0614,
  dusk: 0x1d0f33,
  purple: 0x6b3fa0,
  violet: 0xa46cff,
  pumpkin: 0xff7a1a,
  candle: 0xffd36b,
  slime: 0x7dff6a,
  ghost: 0x8ff7ff,
  bone: 0xe8e0cc,
  blood: 0xc2203a,
};

type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

function tex(scene: Phaser.Scene, key: string, w: number, h: number, draw: Draw): void {
  if (scene.textures.exists(key)) return;
  const t = scene.textures.createCanvas(key, w, h)!;
  const c = t.getContext();
  draw(c, w, h);
  t.refresh();
}

function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function glow(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, alpha = 1) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalAlpha = alpha;
  c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1;
}

function pumpkinHead(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, lit: boolean) {
  const body = lit ? ['#ffae4a', '#ff7a1a', '#c24d06'] : ['#8a8a6a', '#5f6b4a', '#3c4530'];
  const g = c.createRadialGradient(cx - r * 0.3, cy - r * 0.4, r * 0.2, cx, cy, r * 1.1);
  g.addColorStop(0, body[0]); g.addColorStop(0.6, body[1]); g.addColorStop(1, body[2]);
  c.fillStyle = g;
  c.beginPath(); c.ellipse(cx, cy, r * 1.1, r, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(80,30,0,0.45)'; c.lineWidth = 1;
  for (const k of [-0.5, 0, 0.5]) { c.beginPath(); c.ellipse(cx + k * r * 0.9, cy, r * 0.35, r * 0.95, 0, 0, Math.PI * 2); c.stroke(); }
  c.fillStyle = '#3f7a2a'; c.fillRect(cx - 1.5, cy - r - 3, 3, 4);
  const face = lit ? '#fff2a0' : '#1b1f14';
  c.fillStyle = face;
  c.beginPath(); c.moveTo(cx - r * 0.65, cy - r * 0.05); c.lineTo(cx - r * 0.2, cy - r * 0.1); c.lineTo(cx - r * 0.42, cy - r * 0.5); c.fill();
  c.beginPath(); c.moveTo(cx + r * 0.65, cy - r * 0.05); c.lineTo(cx + r * 0.2, cy - r * 0.1); c.lineTo(cx + r * 0.42, cy - r * 0.5); c.fill();
  c.beginPath();
  c.moveTo(cx - r * 0.6, cy + r * 0.2);
  c.lineTo(cx - r * 0.3, cy + r * 0.55); c.lineTo(cx - r * 0.1, cy + r * 0.35); c.lineTo(cx + r * 0.1, cy + r * 0.55);
  c.lineTo(cx + r * 0.3, cy + r * 0.35); c.lineTo(cx + r * 0.6, cy + r * 0.2); c.lineTo(cx, cy + r * 0.3); c.fill();
}

function jack(c: CanvasRenderingContext2D, frame: 'idle' | 'run1' | 'run2' | 'air') {
  // 28x34 canvas, feet at y=34.
  const legs: Record<string, [number, number, number, number]> = {
    idle: [10, 30, 16, 30], run1: [7, 29, 18, 31], run2: [12, 31, 14, 29], air: [9, 28, 16, 27],
  };
  const [lx, ly, rx, ry] = legs[frame];
  c.fillStyle = '#1a1024';
  c.fillRect(lx, ly - 2, 4, 34 - ly + 2 - (34 - ly) * 0); c.fillRect(rx, ry - 2, 4, 34 - ry);
  c.fillStyle = '#2b1a3a'; c.fillRect(lx - 1, 32, 6, 2); c.fillRect(rx - 1, 32, 6, 2);
  // cloak
  const flare = frame === 'air' ? 3 : frame === 'idle' ? 0 : 1.5;
  const g = c.createLinearGradient(0, 16, 0, 31);
  g.addColorStop(0, '#7a4bc2'); g.addColorStop(1, '#3a1f63');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(9, 16); c.lineTo(19, 16); c.lineTo(22 + flare, 30); c.lineTo(6 - flare, 30); c.closePath(); c.fill();
  c.fillStyle = '#c2203a'; c.fillRect(9, 16, 10, 2);
  pumpkinHead(c, 14, 10, 8.5, true);
}

function bat(c: CanvasRenderingContext2D, up: boolean) {
  const w = 44, cy = 14;
  glow(c, w / 2, cy, 16, 'rgba(194,32,58,0.35)');
  c.fillStyle = '#140a1c';
  const wy = up ? -9 : 7;
  for (const s of [-1, 1]) {
    c.beginPath();
    c.moveTo(w / 2, cy);
    c.quadraticCurveTo(w / 2 + s * 10, cy + wy - 4, w / 2 + s * 21, cy + wy);
    c.lineTo(w / 2 + s * 16, cy + wy * 0.3 + 2);
    c.lineTo(w / 2 + s * 12, cy + wy * 0.2 + 5);
    c.lineTo(w / 2 + s * 7, cy + 4);
    c.closePath(); c.fill();
  }
  c.beginPath(); c.ellipse(w / 2, cy + 1, 6, 7, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(w / 2 - 5, cy - 4); c.lineTo(w / 2 - 3, cy - 10); c.lineTo(w / 2 - 1, cy - 5); c.fill();
  c.beginPath(); c.moveTo(w / 2 + 5, cy - 4); c.lineTo(w / 2 + 3, cy - 10); c.lineTo(w / 2 + 1, cy - 5); c.fill();
  c.fillStyle = '#ff3355';
  c.fillRect(w / 2 - 3.5, cy - 1, 2.5, 2.5); c.fillRect(w / 2 + 1, cy - 1, 2.5, 2.5);
}

export function makeTextures(scene: Phaser.Scene): void {
  // Stone brick tile, a few variants.
  for (let v = 0; v < 4; v++) {
    tex(scene, `brick${v}`, 32, 32, (c) => {
      const r = rng(17 + v * 31);
      c.fillStyle = '#2a1d3d'; c.fillRect(0, 0, 32, 32);
      const rows = [[0, 10], [10, 11], [21, 11]];
      rows.forEach(([y, h], i) => {
        const off = (i % 2) * 10 + v * 3;
        for (let x = -off; x < 32; x += 16) {
          const shade = 50 + Math.floor(r() * 22);
          c.fillStyle = `rgb(${shade - 6},${shade - 18},${shade + 14})`;
          c.fillRect(x + 1, y + 1, 14, h - 2);
          c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(x + 1, y + 1, 14, 2);
          c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x + 1, y + h - 3, 14, 2);
        }
      });
      if (v === 3) { c.strokeStyle = 'rgba(10,5,20,0.7)'; c.beginPath(); c.moveTo(6, 4); c.lineTo(11, 14); c.lineTo(8, 22); c.stroke(); }
    });
  }
  tex(scene, 'edge', 32, 8, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 8);
    g.addColorStop(0, '#9a6cd8'); g.addColorStop(0.35, '#5d3a8f'); g.addColorStop(1, 'rgba(40,20,60,0)');
    c.fillStyle = g; c.fillRect(0, 0, 32, 8);
    c.fillStyle = '#5bbf4a';
    const r = rng(5);
    for (let x = 0; x < 32; x += 3) if (r() < 0.45) c.fillRect(x, 2, 2, 2 + Math.floor(r() * 4));
  });
  tex(scene, 'spike', 32, 32, (c) => {
    for (let i = 0; i < 3; i++) {
      const x0 = 3 + i * 9, tip = 9 + (i % 2) * 4;
      const g = c.createLinearGradient(0, tip, 0, 32);
      g.addColorStop(0, '#ff4f6a'); g.addColorStop(0.25, '#f3ead6'); g.addColorStop(1, '#8f8470');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(x0, 32); c.lineTo(x0 + 4.5, tip); c.lineTo(x0 + 9, 32); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.25)';
      c.beginPath(); c.moveTo(x0 + 4.5, tip); c.lineTo(x0 + 9, 32); c.lineTo(x0 + 6, 32); c.fill();
    }
    c.fillStyle = '#3b2a4a'; c.fillRect(0, 29, 32, 3);
  });
  tex(scene, 'candy', 30, 18, (c) => {
    c.fillStyle = '#a46cff';
    c.beginPath(); c.moveTo(8, 9); c.lineTo(1, 2); c.lineTo(3, 9); c.lineTo(1, 16); c.fill();
    c.beginPath(); c.moveTo(22, 9); c.lineTo(29, 2); c.lineTo(27, 9); c.lineTo(29, 16); c.fill();
    const g = c.createRadialGradient(13, 6, 1, 15, 9, 9);
    g.addColorStop(0, '#ffe2a0'); g.addColorStop(0.5, '#ff7a1a'); g.addColorStop(1, '#b6420a');
    c.fillStyle = g; c.beginPath(); c.ellipse(15, 9, 8, 7, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff3d6'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(11, 4); c.lineTo(15, 15); c.moveTo(16, 3); c.lineTo(19, 13); c.stroke();
  });
  tex(scene, 'orb', 40, 40, (c) => {
    glow(c, 20, 20, 20, 'rgba(143,247,255,0.9)', 0.6);
    const g = c.createRadialGradient(17, 16, 1, 20, 20, 10);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#8ff7ff'); g.addColorStop(1, '#2a8fb0');
    c.fillStyle = g; c.beginPath(); c.arc(20, 20, 9, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(20, 14); c.lineTo(20, 26); c.moveTo(16, 18); c.lineTo(20, 14); c.lineTo(24, 18); c.moveTo(16, 22); c.lineTo(20, 26); c.lineTo(24, 22); c.stroke();
  });
  for (const lit of [false, true]) {
    tex(scene, lit ? 'lantern_on' : 'lantern_off', 32, 40, (c) => {
      if (lit) glow(c, 16, 22, 18, 'rgba(255,190,80,0.7)');
      c.fillStyle = '#2b2233'; c.fillRect(14, 30, 4, 10); c.fillRect(8, 37, 16, 3);
      pumpkinHead(c, 16, 22, 10, lit);
    });
  }
  tex(scene, 'door', 36, 52, (c) => {
    glow(c, 18, 30, 26, 'rgba(164,108,255,0.55)');
    c.fillStyle = '#4a4458';
    c.beginPath(); c.moveTo(2, 52); c.lineTo(2, 16); c.arc(18, 16, 16, Math.PI, 0); c.lineTo(34, 52); c.fill();
    const g = c.createRadialGradient(18, 30, 2, 18, 30, 20);
    g.addColorStop(0, '#f2d9ff'); g.addColorStop(0.35, '#a46cff'); g.addColorStop(1, '#2a0f4a');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(7, 52); c.lineTo(7, 17); c.arc(18, 17, 11, Math.PI, 0); c.lineTo(29, 52); c.fill();
    c.fillStyle = '#6d6680';
    c.fillRect(0, 48, 36, 4);
    c.fillStyle = '#d8d0e8'; c.fillRect(16, 0, 4, 9); c.fillRect(13, 3, 10, 3);
  });
  tex(scene, 'plank', 32, 14, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 14);
    g.addColorStop(0, '#8a5a3a'); g.addColorStop(1, '#4a2a1a');
    c.fillStyle = g; c.fillRect(0, 0, 32, 14);
    c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(0, 6, 32, 1); c.fillRect(31, 0, 1, 14);
    c.fillStyle = '#c9b48a'; c.fillRect(4, 3, 2, 2); c.fillRect(26, 9, 2, 2);
    c.fillStyle = '#7dff6a'; c.globalAlpha = 0.5; c.fillRect(0, 0, 32, 1); c.globalAlpha = 1;
  });
  tex(scene, 'bat0', 44, 28, (c) => bat(c, true));
  tex(scene, 'bat1', 44, 28, (c) => bat(c, false));
  for (const f of ['idle', 'run1', 'run2', 'air'] as const) tex(scene, `jack_${f}`, 28, 34, (c) => jack(c, f));
  tex(scene, 'dot', 16, 16, (c) => glow(c, 8, 8, 8, 'rgba(255,255,255,1)'));
  tex(scene, 'spark', 6, 6, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 6, 6); });
  tex(scene, 'chunk', 8, 8, (c) => { c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(0, 8); c.lineTo(4, 0); c.lineTo(8, 6); c.fill(); });
  tex(scene, 'skull', 16, 16, (c) => {
    c.fillStyle = '#e8e0cc'; c.beginPath(); c.arc(8, 7, 6.5, 0, Math.PI * 2); c.fill(); c.fillRect(4, 10, 8, 5);
    c.fillStyle = '#1a0f2e'; c.fillRect(4, 6, 3, 3); c.fillRect(9, 6, 3, 3); c.fillRect(6, 12, 1, 3); c.fillRect(9, 12, 1, 3);
  });
  tex(scene, 'lock', 28, 32, (c) => {
    c.strokeStyle = '#8f8470'; c.lineWidth = 4; c.beginPath(); c.arc(14, 13, 8, Math.PI, 0); c.stroke();
    c.fillStyle = '#c9b48a'; c.fillRect(3, 13, 22, 17); c.fillStyle = '#3b2a4a'; c.fillRect(12, 18, 4, 7);
  });

  // Backdrop pieces.
  tex(scene, 'sky', 4, 256, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#07040f'); g.addColorStop(0.55, '#1d0f33'); g.addColorStop(1, '#3a1650');
    c.fillStyle = g; c.fillRect(0, 0, 4, 256);
  });
  tex(scene, 'moon', 180, 180, (c) => {
    glow(c, 90, 90, 90, 'rgba(255,214,150,0.35)');
    const g = c.createRadialGradient(80, 78, 6, 90, 90, 44);
    g.addColorStop(0, '#fff6dc'); g.addColorStop(1, '#f0c27a');
    c.fillStyle = g; c.beginPath(); c.arc(90, 90, 42, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(180,120,60,0.25)';
    for (const [x, y, r] of [[76, 80, 8], [102, 98, 6], [92, 70, 4], [80, 106, 5]]) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
  });
  tex(scene, 'stars', 512, 300, (c) => {
    const r = rng(99);
    for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; const s = r() < 0.1 ? 2 : 1; c.fillRect(r() * 512, r() * 300, s, s); }
  });
  tex(scene, 'hills', 512, 200, (c) => {
    const r = rng(7);
    c.fillStyle = '#160b26';
    c.beginPath(); c.moveTo(0, 200);
    for (let x = 0; x <= 512; x += 16) c.lineTo(x, 110 + Math.sin(x / 512 * Math.PI * 4) * 22 + r() * 8);
    c.lineTo(512, 200); c.fill();
    // Church with steeple
    c.fillRect(300, 70, 50, 60); c.beginPath(); c.moveTo(296, 72); c.lineTo(325, 40); c.lineTo(354, 72); c.fill();
    c.fillRect(312, 10, 14, 40); c.beginPath(); c.moveTo(309, 12); c.lineTo(319, -10); c.lineTo(329, 12); c.fill();
    c.fillStyle = '#ffcf6b'; c.fillRect(316, 26, 6, 8); c.fillRect(320, 95, 8, 12);
  });
  tex(scene, 'trees', 512, 260, (c) => {
    const r = rng(23);
    c.fillStyle = '#0d0618';
    c.beginPath(); c.moveTo(0, 260);
    for (let x = 0; x <= 512; x += 8) c.lineTo(x, 214 + Math.sin(x / 40) * 6 + r() * 4);
    c.lineTo(512, 260); c.fill();
    const branch = (x: number, y: number, a: number, len: number, w: number, d: number): void => {
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      c.lineWidth = w; c.strokeStyle = '#0d0618'; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
      if (d > 0) { branch(x2, y2, a - 0.5 - r() * 0.3, len * 0.7, w * 0.65, d - 1); branch(x2, y2, a + 0.4 + r() * 0.3, len * 0.65, w * 0.65, d - 1); }
    };
    branch(90, 230, -Math.PI / 2, 60, 9, 4);
    branch(400, 235, -Math.PI / 2 + 0.1, 70, 10, 4);
    for (const x of [180, 230, 300, 470]) { c.fillRect(x, 200, 16, 22); c.beginPath(); c.arc(x + 8, 200, 8, Math.PI, 0); c.fill(); }
    c.fillRect(260, 186, 4, 36); c.fillRect(252, 196, 20, 4);
  });
  tex(scene, 'fog', 512, 96, (c) => {
    const r = rng(3);
    for (let i = 0; i < 26; i++) glow(c, r() * 512, 50 + r() * 30, 40 + r() * 40, 'rgba(190,170,230,0.10)');
  });
  tex(scene, 'vignette', 480, 272, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, w * 0.62);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(5,0,12,0.75)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  tex(scene, 'tomb', 24, 28, (c) => {
    c.fillStyle = '#4a4458'; c.fillRect(2, 10, 20, 18); c.beginPath(); c.arc(12, 10, 10, Math.PI, 0); c.fill();
    c.fillStyle = '#2a2436'; c.fillRect(10, 8, 4, 12); c.fillRect(7, 11, 10, 3);
  });
  tex(scene, 'candle', 10, 20, (c) => {
    glow(c, 5, 5, 5, 'rgba(255,210,110,0.9)');
    c.fillStyle = '#e8e0cc'; c.fillRect(3, 8, 4, 12); c.fillStyle = '#ffd36b'; c.beginPath(); c.ellipse(5, 5, 2, 3.5, 0, 0, Math.PI * 2); c.fill();
  });
  tex(scene, 'cobweb', 40, 40, (c) => {
    c.strokeStyle = 'rgba(230,225,245,0.35)'; c.lineWidth = 1;
    for (let i = 0; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 40, Math.sin(a) * 40); c.stroke(); }
    for (const rr of [10, 20, 30]) { c.beginPath(); for (let i = 0; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; if (i) c.quadraticCurveTo(Math.cos(a - 0.2) * rr * 0.8, Math.sin(a - 0.2) * rr * 0.8, x, y); else c.moveTo(x, y); } c.stroke(); }
  });
}
