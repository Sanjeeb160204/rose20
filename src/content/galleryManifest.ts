export type GalleryFrameStyle = 'gold' | 'ivory' | 'walnut';
export type GallerySizeTier = 'statement' | 'medium' | 'supporting' | 'compact';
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

export const GALLERY_WALL: GalleryWallAsset = {
  filename: 'wall.png',
  src: '/api/media/redirect?key=gallery/wall.png',
  width: 1672,
  height: 941,
};

export const GALLERY_PAINTINGS: GalleryPainting[] = [
  {
    id: 'painting-center',
    filename: 'center.webp',
    src: '/api/media/redirect?key=gallery/center.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'gold',
    sizeTier: 'statement',
    galleryPosition: {
      xPercent: 50,
      yPercent: 50,
      wallSurface: 'center',
      rotationDeg: 0,
    },
    caption: 'The Centrepiece',
  },
  // Inner Left Flank
  {
    id: 'painting-02',
    filename: 'diary_1st.webp',
    src: '/api/media/redirect?key=gallery/diary_1st.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'ivory',
    sizeTier: 'medium',
    galleryPosition: {
      xPercent: 38,
      yPercent: 33,
      wallSurface: 'left',
      rotationDeg: -0.6,
    },
  },
  {
    id: 'painting-03',
    filename: 'diary_7th.webp',
    src: '/api/media/redirect?key=gallery/diary_7th.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'walnut',
    sizeTier: 'supporting',
    galleryPosition: {
      xPercent: 38.5,
      yPercent: 65,
      wallSurface: 'left',
      rotationDeg: 0.4,
    },
  },
  // Inner Right Flank
  {
    id: 'painting-04',
    filename: 'IMG_20261212_164158_226.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261212_164158_226.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'walnut',
    sizeTier: 'medium',
    galleryPosition: {
      xPercent: 62,
      yPercent: 38,
      wallSurface: 'right',
      rotationDeg: 0.5,
    },
  },
  {
    id: 'painting-05',
    filename: 'IMG_20261212_164543_552.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261212_164543_552.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'gold',
    sizeTier: 'supporting',
    galleryPosition: {
      xPercent: 62,
      yPercent: 68,
      wallSurface: 'right',
      rotationDeg: -0.4,
    },
  },
  // Middle Left Column
  {
    id: 'painting-07',
    filename: 'Screenshot 2026-12-12 161041.png',
    src: '/api/media/redirect?key=gallery/Screenshot 2026-12-12 161041.png',
    width: 331,
    height: 410,
    aspectRatio: 0.8073,
    orientation: 'portrait',
    frameStyle: 'ivory',
    sizeTier: 'compact',
    galleryPosition: {
      xPercent: 30,
      yPercent: 47,
      wallSurface: 'left',
      rotationDeg: -0.5,
    },
  },
  {
    id: 'painting-08',
    filename: 'IMG_20261212_164820_513.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261212_164820_513.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'ivory',
    sizeTier: 'medium',
    galleryPosition: {
      xPercent: 29,
      yPercent: 71,
      wallSurface: 'left',
      rotationDeg: 0.3,
    },
  },
  // Middle Right Column
  {
    id: 'painting-09',
    filename: 'IMG_20261212_165023_956.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261212_165023_956.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'gold',
    sizeTier: 'compact',
    galleryPosition: {
      xPercent: 71.5,
      yPercent: 22,
      wallSurface: 'right',
      rotationDeg: -0.4,
    },
  },
  {
    id: 'painting-10',
    filename: 'IMG_20261212_165102_508.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261212_165102_508.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'ivory',
    sizeTier: 'medium',
    galleryPosition: {
      xPercent: 72,
      yPercent: 49,
      wallSurface: 'right',
      rotationDeg: 0.4,
    },
  },
  {
    id: 'painting-11',
    filename: 'IMG_20261212_165409_349.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261212_165409_349.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'walnut',
    sizeTier: 'compact',
    galleryPosition: {
      xPercent: 71.5,
      yPercent: 76,
      wallSurface: 'right',
      rotationDeg: -0.3,
    },
  },
  // Outer Left Wing
  {
    id: 'painting-12',
    filename: 'IMG_20261212_165540_341.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261212_165540_341.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'walnut',
    sizeTier: 'compact',
    galleryPosition: {
      xPercent: 22,
      yPercent: 37,
      wallSurface: 'left',
      rotationDeg: -0.4,
    },
  },
  {
    id: 'painting-13',
    filename: 'IMG_20261213_032219_115.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261213_032219_115.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'gold',
    sizeTier: 'supporting',
    galleryPosition: {
      xPercent: 22,
      yPercent: 60,
      wallSurface: 'left',
      rotationDeg: 0.5,
    },
  },
  {
    id: 'painting-14',
    filename: 'IMG_20261213_032305_213.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261213_032305_213.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'walnut',
    sizeTier: 'supporting',
    galleryPosition: {
      xPercent: 80.5,
      yPercent: 36,
      wallSurface: 'right',
      rotationDeg: 0.3,
    },
  },
  // Outer Right Wing
  {
    id: 'painting-15',
    filename: 'IMG_20261213_032448_895.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261213_032448_895.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'ivory',
    sizeTier: 'compact',
    galleryPosition: {
      xPercent: 81,
      yPercent: 63,
      wallSurface: 'right',
      rotationDeg: -0.5,
    },
  },
  {
    id: 'painting-16',
    filename: 'IMG_20261213_032735_565.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261213_032735_565.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'gold',
    sizeTier: 'compact',
    galleryPosition: {
      xPercent: 29.5,
      yPercent: 25,
      wallSurface: 'left',
      rotationDeg: 0.3,
    },
  },
  {
    id: 'painting-17',
    filename: 'IMG_20261214_211503_231.webp',
    src: '/api/media/redirect?key=gallery/IMG_20261214_211503_231.webp',
    width: 720,
    height: 1280,
    aspectRatio: 0.5625,
    orientation: 'portrait',
    frameStyle: 'ivory',
    sizeTier: 'compact',
    galleryPosition: {
      xPercent: 61.5,
      yPercent: 16,
      wallSurface: 'right',
      rotationDeg: -0.3,
    },
  },
];
