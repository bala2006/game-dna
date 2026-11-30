/** Uploads the procedural images to three.js textures. Everything is generated in code. */
import * as THREE from 'three';
import {
  asphaltPixels,
  barrierPixels,
  blobPixels,
  checkerPixels,
  curbPixels,
  grassPixels,
  skyPixels,
  tirePixels,
  type PixelImage,
} from './pixels';

export interface TextureSet {
  asphalt: THREE.Texture;
  grass: THREE.Texture;
  curb: THREE.Texture;
  barrier: THREE.Texture;
  checker: THREE.Texture;
  sky: THREE.Texture;
  tire: THREE.Texture;
  blob: THREE.Texture;
  banner: THREE.Texture;
}

function upload(img: PixelImage, anisotropy: number, repeat = true): THREE.DataTexture {
  const tex = new THREE.DataTexture(img.data, img.width, img.height, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/** "APEX SPRINT" banner for the start gantry, drawn on a canvas. */
function bannerTexture(anisotropy: number): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#111418';
    ctx.fillRect(0, 0, 512, 64);
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 4; j++) {
        ctx.fillStyle = (i + j) % 2 ? '#f2f2f2' : '#111418';
        ctx.fillRect(i * 8, j * 16, 8, 16);
        ctx.fillRect(448 + i * 8, j * 16, 8, 16);
      }
    }
    ctx.fillStyle = '#ffb000';
    ctx.font = 'italic 900 42px "Arial Black", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('APEX SPRINT', 256, 34);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

export function createTextures(maxAnisotropy: number): TextureSet {
  const an = Math.min(8, maxAnisotropy);
  return {
    asphalt: upload(asphaltPixels(256), an),
    grass: upload(grassPixels(256), an),
    curb: upload(curbPixels(), an),
    barrier: upload(barrierPixels(), an),
    checker: upload(checkerPixels(), an),
    sky: upload(skyPixels(512, 256), 1, true),
    tire: upload(tirePixels(), an),
    blob: upload(blobPixels(64), 1, false),
    banner: bannerTexture(an),
  };
}
