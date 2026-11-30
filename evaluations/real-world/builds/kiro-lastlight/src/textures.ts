// Every texture is drawn procedurally onto a canvas — no image assets ship.
// Each helper returns a THREE.CanvasTexture ready to drop onto a material.

import * as THREE from 'three';

type DrawFn = (ctx: CanvasRenderingContext2D, size: number) => void;

function makeCanvasTexture(size: number, draw: DrawFn, srgb = true): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Simple value noise seeded so results are stable per build.
function rand(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function speckle(
  ctx: CanvasRenderingContext2D,
  size: number,
  seed: number,
  count: number,
  colors: string[],
  min: number,
  max: number,
): void {
  const r = rand(seed);
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(r() * colors.length)];
    const x = r() * size;
    const y = r() * size;
    const s = min + r() * (max - min);
    ctx.globalAlpha = 0.25 + r() * 0.5;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function groundTexture(): THREE.CanvasTexture {
  const tex = makeCanvasTexture(256, (ctx, size) => {
    ctx.fillStyle = '#39352c';
    ctx.fillRect(0, 0, size, size);
    // Cobble grid with mortar gaps.
    const cols = 6;
    const cell = size / cols;
    const r = rand(7);
    for (let j = 0; j < cols; j++) {
      for (let i = 0; i < cols; i++) {
        const ox = (j % 2) * cell * 0.5;
        const x = i * cell + ox;
        const y = j * cell;
        const g = 70 + Math.floor(r() * 40);
        ctx.fillStyle = `rgb(${g},${g - 6},${g - 14})`;
        ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
      }
    }
    speckle(ctx, size, 11, 1600, ['#2c2822', '#4a4436', '#211e18'], 0.5, 2);
  });
  tex.repeat.set(24, 24);
  return tex;
}

export function wallTexture(kind: number): THREE.CanvasTexture {
  const palettes = [
    { base: '#8a7f6b', line: '#6f6454', spots: ['#9b9079', '#7b7060'] }, // plaster
    { base: '#8d4a3c', line: '#5e2f26', spots: ['#9c5848', '#7a3b30'] }, // brick
    { base: '#b8ad94', line: '#9a8f78', spots: ['#c6bba1', '#a79c85'] }, // stucco
  ];
  const p = palettes[kind % palettes.length];
  return makeCanvasTexture(256, (ctx, size) => {
    ctx.fillStyle = p.base;
    ctx.fillRect(0, 0, size, size);
    if (kind % palettes.length === 1) {
      // Brick courses.
      const bh = size / 10;
      const bw = size / 5;
      ctx.strokeStyle = p.line;
      ctx.lineWidth = 2;
      for (let row = 0; row < 10; row++) {
        const y = row * bh;
        const off = (row % 2) * (bw / 2);
        for (let col = -1; col < 6; col++) {
          ctx.strokeRect(col * bw + off, y, bw, bh);
        }
      }
    } else {
      // Plaster: faint horizontal trowel lines + grime.
      ctx.strokeStyle = p.line;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 1;
      const r = rand(kind + 3);
      for (let i = 0; i < 40; i++) {
        const y = r() * size;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(size, y + (r() - 0.5) * 10);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    speckle(ctx, size, kind + 17, 900, p.spots, 0.5, 2.2);
  });
}

export function roofTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(256, (ctx, size) => {
    ctx.fillStyle = '#4a3b45';
    ctx.fillRect(0, 0, size, size);
    const rows = 12;
    const rh = size / rows;
    const r = rand(23);
    for (let row = 0; row < rows; row++) {
      const y = row * rh;
      const off = (row % 2) * (rh * 0.6);
      for (let x = -rh; x < size; x += rh * 1.2) {
        const shade = 50 + Math.floor(r() * 30);
        ctx.fillStyle = `rgb(${shade + 20},${shade},${shade + 10})`;
        ctx.beginPath();
        ctx.moveTo(x + off, y);
        ctx.arc(x + off + rh * 0.6, y + rh, rh * 0.6, Math.PI, 0, true);
        ctx.fill();
      }
    }
  });
}

export function barkTexture(): THREE.CanvasTexture {
  const tex = makeCanvasTexture(128, (ctx, size) => {
    ctx.fillStyle = '#4a3827';
    ctx.fillRect(0, 0, size, size);
    const r = rand(31);
    ctx.strokeStyle = '#33281b';
    ctx.lineWidth = 2;
    for (let i = 0; i < 24; i++) {
      const x = r() * size;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      for (let y = 0; y <= size; y += 8) {
        ctx.lineTo(x + (r() - 0.5) * 8, y);
      }
      ctx.stroke();
    }
    speckle(ctx, size, 41, 400, ['#5a4631', '#2f2417'], 0.5, 1.5);
  });
  tex.repeat.set(1, 3);
  return tex;
}

export function leafTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(128, (ctx, size) => {
    ctx.fillStyle = '#20361f';
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, 53, 1200, ['#2f4d2a', '#1a2b18', '#3a5e33'], 1, 4);
  });
}

export function windowTexture(): THREE.CanvasTexture {
  // Emissive map for lit windows at dusk.
  return makeCanvasTexture(64, (ctx, size) => {
    ctx.fillStyle = '#120a04';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#ffcf87';
    const m = size * 0.12;
    ctx.fillRect(m, m, size - 2 * m, size - 2 * m);
    ctx.strokeStyle = '#120a04';
    ctx.lineWidth = size * 0.06;
    ctx.beginPath();
    ctx.moveTo(size / 2, m);
    ctx.lineTo(size / 2, size - m);
    ctx.moveTo(m, size / 2);
    ctx.lineTo(size - m, size / 2);
    ctx.stroke();
  }, true);
}

export function zombieSkinTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(128, (ctx, size) => {
    ctx.fillStyle = '#6f8a52';
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, 61, 700, ['#5c7343', '#45582f', '#7f9a60', '#3c2f2a'], 1, 4);
  });
}

export function clothTexture(hex: string, seed: number): THREE.CanvasTexture {
  return makeCanvasTexture(128, (ctx, size) => {
    ctx.fillStyle = hex;
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, seed, 500, ['rgba(0,0,0,0.3)', 'rgba(255,255,255,0.15)'], 1, 3);
  });
}

export function carPaintTexture(hue: number): THREE.CanvasTexture {
  const h = Math.floor(hue * 360);
  return makeCanvasTexture(128, (ctx, size) => {
    ctx.fillStyle = `hsl(${h}, 55%, 42%)`;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = `hsl(${h}, 55%, 55%)`;
    ctx.fillRect(0, 0, size, size * 0.4);
    speckle(ctx, size, 71, 200, ['rgba(255,255,255,0.1)'], 1, 2);
  });
}
