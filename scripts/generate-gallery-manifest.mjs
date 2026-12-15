#!/usr/bin/env node
/**
 * Gallery Manifest Generator
 *
 * Scans the `pics/` directory for:
 *  - `wall.<ext>` -> primary gallery wall environment
 *  - all other supported images (.jpg, .jpeg, .png, .webp, .avif) -> gallery paintings
 *
 * Copies original assets untouched into `public/gallery/` for static serving
 * and generates a typed TypeScript manifest at `src/content/galleryManifest.ts`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PICS_DIR = path.join(ROOT_DIR, 'pics');
const PUBLIC_GALLERY_DIR = path.join(ROOT_DIR, 'public', 'gallery');
const OUTPUT_MANIFEST = path.join(ROOT_DIR, 'src', 'content', 'galleryManifest.ts');

const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

/**
 * Read image dimensions from PNG, JPEG, WebP, or AVIF headers.
 * Returns { width, height } or null if unavailable.
 */
function readImageDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();

  try {
    if (ext === '.png' && buf.length >= 24) {
      // PNG IHDR chunk starts at byte 16
      if (buf.toString('ascii', 1, 4) === 'PNG') {
        return {
          width: buf.readUInt32BE(16),
          height: buf.readUInt32BE(20),
        };
      }
    }

    if ((ext === '.jpg' || ext === '.jpeg') && buf.length >= 4) {
      let offset = 2;
      while (offset < buf.length - 8) {
        if (buf[offset] !== 0xff) break;
        const marker = buf[offset + 1];
        // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
        if (
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf)
        ) {
          return {
            height: buf.readUInt16BE(offset + 5),
            width: buf.readUInt16BE(offset + 7),
          };
        }
        const segmentLength = buf.readUInt16BE(offset + 2);
        offset += 2 + segmentLength;
      }
    }

    if (ext === '.webp' && buf.length >= 30) {
      const riff = buf.toString('ascii', 0, 4);
      const webp = buf.toString('ascii', 8, 12);
      if (riff === 'RIFF' && webp === 'WEBP') {
        const chunk = buf.toString('ascii', 12, 16);
        if (chunk === 'VP8 ' && buf.length >= 30) {
          return {
            width: buf.readUInt16LE(26) & 0x3fff,
            height: buf.readUInt16LE(28) & 0x3fff,
          };
        }
        if (chunk === 'VP8L' && buf.length >= 25) {
          const bits = buf.readUInt32LE(21);
          return {
            width: (bits & 0x3fff) + 1,
            height: ((bits >> 14) & 0x3fff) + 1,
          };
        }
        if (chunk === 'VP8X' && buf.length >= 30) {
          const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
          const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
          return { width, height };
        }
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Curated asymmetrical salon-style coordinates on the center wall (x: 24%..76%, y: 20%..76%).
 * Designed for up to 15+ paintings with balanced hierarchy (statement, medium, supporting)
 * and zero overlap. If more paintings are added, additional rows/slots are generated automatically.
 */
const SALON_SLOTS = [
  // Centerpiece statement & flanking upper-mid works
  { xPercent: 50, yPercent: 39, sizeTier: 'statement', frameStyle: 'gold', wallSurface: 'center', rotationDeg: 0 },
  { xPercent: 33, yPercent: 31, sizeTier: 'medium', frameStyle: 'walnut', wallSurface: 'center', rotationDeg: -0.3 },
  { xPercent: 67, yPercent: 31, sizeTier: 'medium', frameStyle: 'ivory', wallSurface: 'center', rotationDeg: 0.3 },
  // Outer upper flanks
  { xPercent: 25.5, yPercent: 28, sizeTier: 'supporting', frameStyle: 'ivory', wallSurface: 'center', rotationDeg: -0.4 },
  { xPercent: 74.5, yPercent: 28, sizeTier: 'supporting', frameStyle: 'gold', wallSurface: 'center', rotationDeg: 0.4 },
  // Mid-lower flanks around centerpiece
  { xPercent: 33, yPercent: 56, sizeTier: 'medium', frameStyle: 'gold', wallSurface: 'center', rotationDeg: 0.25 },
  { xPercent: 67, yPercent: 56, sizeTier: 'medium', frameStyle: 'walnut', wallSurface: 'center', rotationDeg: -0.25 },
  // Lower outer flanks
  { xPercent: 25.5, yPercent: 52, sizeTier: 'supporting', frameStyle: 'walnut', wallSurface: 'center', rotationDeg: 0.3 },
  { xPercent: 74.5, yPercent: 52, sizeTier: 'supporting', frameStyle: 'ivory', wallSurface: 'center', rotationDeg: -0.3 },
  // Lower center row
  { xPercent: 50, yPercent: 68, sizeTier: 'medium', frameStyle: 'ivory', wallSurface: 'center', rotationDeg: 0 },
  { xPercent: 39, yPercent: 70, sizeTier: 'supporting', frameStyle: 'gold', wallSurface: 'center', rotationDeg: -0.2 },
  { xPercent: 61, yPercent: 70, sizeTier: 'supporting', frameStyle: 'walnut', wallSurface: 'center', rotationDeg: 0.2 },
  // Top accent row
  { xPercent: 41, yPercent: 21, sizeTier: 'supporting', frameStyle: 'ivory', wallSurface: 'center', rotationDeg: 0.2 },
  { xPercent: 59, yPercent: 21, sizeTier: 'supporting', frameStyle: 'walnut', wallSurface: 'center', rotationDeg: -0.2 },
  // Extra bottom-outer accent
  { xPercent: 25.5, yPercent: 71, sizeTier: 'supporting', frameStyle: 'gold', wallSurface: 'center', rotationDeg: 0.3 },
];

const FRAME_CYCLE = ['gold', 'ivory', 'walnut'];

function getSlotForIndex(index) {
  if (index < SALON_SLOTS.length) {
    return SALON_SLOTS[index];
  }
  const extraIndex = index - SALON_SLOTS.length;
  const col = extraIndex % 5;
  const row = Math.floor(extraIndex / 5);
  return {
    xPercent: 27 + col * 11.5,
    yPercent: 24 + ((row * 18) % 50),
    sizeTier: 'supporting',
    frameStyle: FRAME_CYCLE[index % FRAME_CYCLE.length],
    wallSurface: 'center',
    rotationDeg: 0,
  };
}

function main() {
  if (!fs.existsSync(PICS_DIR)) {
    console.error(`pics directory not found at ${PICS_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(PUBLIC_GALLERY_DIR, { recursive: true });

  const entries = fs.readdirSync(PICS_DIR, { withFileTypes: true });
  const imageFiles = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => SUPPORTED_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  const wallFile = imageFiles.find(
    (name) => path.parse(name).name.toLowerCase() === 'wall'
  );

  if (!wallFile) {
    console.error('No wall.<ext> image found in pics/ directory.');
    process.exit(1);
  }

  const paintingFiles = imageFiles.filter((name) => name !== wallFile);

  // Copy all original images untouched to public/gallery/
  for (const file of imageFiles) {
    const src = path.join(PICS_DIR, file);
    const dest = path.join(PUBLIC_GALLERY_DIR, file);
    fs.copyFileSync(src, dest);
  }

  const wallDims = readImageDimensions(path.join(PICS_DIR, wallFile));

  const paintings = paintingFiles.map((filename, index) => {
    const fullPath = path.join(PICS_DIR, filename);
    const dims = readImageDimensions(fullPath);
    const width = dims?.width ?? 1000;
    const height = dims?.height ?? 1000;
    const aspectRatio = Number((width / height).toFixed(4));
    const orientation =
      aspectRatio > 1.08 ? 'landscape' : aspectRatio < 0.92 ? 'portrait' : 'square';
    const slot = getSlotForIndex(index);

    return {
      id: `painting-${String(index + 1).padStart(2, '0')}`,
      filename,
      src: `/gallery/${encodeURIComponent(filename)}`,
      width,
      height,
      aspectRatio,
      orientation,
      frameStyle: slot.frameStyle,
      sizeTier: slot.sizeTier,
      galleryPosition: {
        xPercent: slot.xPercent,
        yPercent: slot.yPercent,
        wallSurface: slot.wallSurface,
        rotationDeg: slot.rotationDeg,
      },
      caption: '',
    };
  });

  const manifestContent = `// AUTO-GENERATED BY scripts/generate-gallery-manifest.mjs
// Do not edit manually; run \`npm run generate:gallery\` after adding or removing images in \`pics/\`.

export type GalleryFrameStyle = 'gold' | 'ivory' | 'walnut';
export type GallerySizeTier = 'statement' | 'medium' | 'supporting';
export type GalleryOrientation = 'portrait' | 'landscape' | 'square';
export type GalleryWallSurface = 'center' | 'left' | 'right';

export interface GalleryWallAsset {
  filename: string;
  src: string;
  width: number;
  height: number;
}

export interface GalleryPainting {
  id: string;
  filename: string;
  src: string;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: GalleryOrientation;
  frameStyle: GalleryFrameStyle;
  sizeTier: GallerySizeTier;
  galleryPosition: {
    xPercent: number;
    yPercent: number;
    wallSurface: GalleryWallSurface;
    rotationDeg: number;
  };
  caption?: string;
}

export const GALLERY_WALL: GalleryWallAsset = ${JSON.stringify(
    {
      filename: wallFile,
      src: `/gallery/${encodeURIComponent(wallFile)}`,
      width: wallDims?.width ?? 1920,
      height: wallDims?.height ?? 1080,
    },
    null,
    2
  )};

export const GALLERY_PAINTINGS: GalleryPainting[] = ${JSON.stringify(paintings, null, 2)};
`;

  fs.writeFileSync(OUTPUT_MANIFEST, manifestContent, 'utf8');
  console.log(
    `Generated gallery manifest: wall=${wallFile}, paintings=${paintings.length}`
  );
}

main();
