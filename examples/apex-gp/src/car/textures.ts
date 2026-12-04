/** Canvas textures for the car. All return null when there is no DOM (node tests). */
import * as THREE from 'three';
import type { CarLivery } from '../contracts.js';

const hasDom = (): boolean => typeof document !== 'undefined';

function canvas(w: number, h: number): { c: HTMLCanvasElement; g: CanvasRenderingContext2D } | null {
  if (!hasDom()) return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  return g ? { c, g } : null;
}

const css = (hex: number) => `#${hex.toString(16).padStart(6, '0')}`;

/** Race number on a transparent background, in the secondary color with a dark outline. */
export function numberTexture(livery: CarLivery): THREE.CanvasTexture | null {
  const cv = canvas(128, 128);
  if (!cv) return null;
  const { c, g } = cv;
  g.clearRect(0, 0, 128, 128);
  g.font = 'italic 900 92px Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 8;
  g.strokeStyle = 'rgba(0,0,0,0.75)';
  g.strokeText(String(livery.number), 64, 68);
  g.fillStyle = css(livery.secondary);
  g.fillText(String(livery.number), 64, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** 2x2 twill carbon weave, tiled. */
export function carbonTexture(): THREE.CanvasTexture | null {
  const cv = canvas(64, 64);
  if (!cv) return null;
  const { c, g } = cv;
  const n = 8, s = 64 / n;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const along = ((x + y) >> 1) % 2 === 0;
      const grad = along ? g.createLinearGradient(x * s, 0, x * s + s, 0) : g.createLinearGradient(0, y * s, 0, y * s + s);
      grad.addColorStop(0, '#9a9a9a');
      grad.addColorStop(0.5, '#ffffff');
      grad.addColorStop(1, '#8a8a8a');
      g.fillStyle = grad;
      g.fillRect(x * s, y * s, s, s);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(14, 14);
  t.anisotropy = 4;
  return t;
}

export interface WheelDisplay {
  texture: THREE.CanvasTexture;
  /** Redraw gear and the lit rev-light count (0..15). */
  draw(gear: string, lit: number): void;
}

/** Steering wheel screen: rev lights on top, gear in the middle. */
export function wheelDisplay(): WheelDisplay | null {
  const cv = canvas(128, 64);
  if (!cv) return null;
  const { c, g } = cv;
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  const draw = (gear: string, lit: number) => {
    g.fillStyle = '#05070a';
    g.fillRect(0, 0, 128, 64);
    for (let i = 0; i < 15; i++) {
      const on = i < lit;
      const col = i < 5 ? '#20ff60' : i < 10 ? '#ff2020' : '#3a7bff';
      g.fillStyle = on ? col : '#1a1d22';
      g.beginPath();
      g.arc(8 + i * 8, 7, 3, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#0e2a1a';
    g.fillRect(4, 16, 36, 44);
    g.fillRect(88, 16, 36, 44);
    g.fillStyle = '#7dffb0';
    g.font = 'bold 12px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('ERS', 22, 28);
    g.fillText('BBAL', 106, 28);
    g.fillText('62%', 22, 46);
    g.fillText('56.5', 106, 46);
    g.fillStyle = '#ffffff';
    g.font = 'bold 40px monospace';
    g.fillText(gear, 64, 40);
    texture.needsUpdate = true;
  };
  draw('N', 0);
  return { texture, draw };
}
