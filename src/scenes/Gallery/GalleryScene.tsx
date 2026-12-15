'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useHouse } from '@/store/HouseContext';
import { getRoomMeta } from '@/config/rooms';
import {
  GALLERY_PAINTINGS,
  GALLERY_WALL,
  GalleryFrameStyle,
  GalleryPainting,
  GallerySizeTier,
} from '@/content/galleryManifest';
import { TeddyBear } from '@/components/teddy/TeddyBear';
import { TeddyDialogueBubble } from '@/components/dialogue/TeddyDialogueBubble';
import { HouseControls } from '@/components/navigation/HouseControls';
import styles from './GalleryScene.module.css';

const FRAME_CLASS: Record<GalleryFrameStyle, string> = {
  gold: styles.frameGold,
  ivory: styles.frameIvory,
  walnut: styles.frameWalnut,
};

const TIER_CLASS: Record<GallerySizeTier, string> = {
  statement: styles.tierStatement,
  medium: styles.tierMedium,
  supporting: styles.tierSupporting,
  compact: styles.tierCompact,
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export function GalleryScene() {
  const room = getRoomMeta('gallery');
  const {
    qualityMode,
    teddyPose,
    teddyDialogue,
    setTeddyPose,
    sayDialogue,
    dismissDialogue,
  } = useHouse();

  const isLite = qualityMode === 'lite';

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const touchStartX = React.useRef<number | null>(null);

  const selectedPainting: GalleryPainting | null =
    selectedIndex !== null ? GALLERY_PAINTINGS[selectedIndex] ?? null : null;

  useEffect(() => {
    setTeddyPose('waving');
    sayDialogue(room.teddyIntro, 7000);
  }, [room.teddyIntro, sayDialogue, setTeddyPose]);

  const openPainting = useCallback(
    (index: number) => {
      setSelectedIndex(index);
      setZoom(1);
      const painting = GALLERY_PAINTINGS[index];
      if (painting) {
        setTeddyPose(
          painting.galleryPosition.xPercent < 50
            ? 'pointing-left'
            : 'pointing-right'
        );
      }
    },
    [setTeddyPose]
  );

  const closePainting = useCallback(() => {
    setSelectedIndex(null);
    setZoom(1);
    setTeddyPose('idle');
  }, [setTeddyPose]);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + GALLERY_PAINTINGS.length) % GALLERY_PAINTINGS.length;
    });
    setZoom(1);
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % GALLERY_PAINTINGS.length;
    });
    setZoom(1);
  }, []);

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePainting();
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      } else if (e.key === 'ArrowRight') {
        showNext();
      } else if (e.key === '+' || e.key === '=') {
        zoomIn();
      } else if (e.key === '-') {
        zoomOut();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closePainting, showPrev, showNext, zoomIn, zoomOut]);

  const handlePaintingHover = useCallback(
    (painting: GalleryPainting) => {
      if (selectedIndex !== null) return;
      setTeddyPose(
        painting.galleryPosition.xPercent < 50
          ? 'pointing-left'
          : 'pointing-right'
      );
    },
    [selectedIndex, setTeddyPose]
  );

  return (
    <div className={styles.scene} aria-label="The Gallery of Her Art">
      <div style={{ position: 'relative', zIndex: 40 }}>
        <HouseControls roomTitle={room.title} roomNumber={room.number} showReturnToFoyer />
      </div>
      {/* Primary gallery wall environment */}
      <div className={styles.wallBackdrop}>
        <img
          src={GALLERY_WALL.src}
          alt="Private royal gallery wall"
          className={styles.wallImage}
          draggable={false}
        />
        <div className={styles.galleryAtmosphere} aria-hidden="true" />
      </div>

      {/* Desktop / Tablet asymmetrical salon wall */}
      <div
        className={styles.salonWall}
        role="region"
        aria-label="Gallery paintings wall"
      >
        {GALLERY_PAINTINGS.map((painting, index) => (
          <button
            key={painting.id}
            type="button"
            className={`${styles.paintingButton} ${TIER_CLASS[painting.sizeTier]}`}
            style={
              {
                left: `${painting.galleryPosition.xPercent}%`,
                top: `${painting.galleryPosition.yPercent}%`,
                '--painting-rot': `${painting.galleryPosition.rotationDeg}deg`,
              } as React.CSSProperties
            }
            onClick={() => openPainting(index)}
            onMouseEnter={() => handlePaintingHover(painting)}
            aria-label={`View painting ${index + 1} of ${GALLERY_PAINTINGS.length}`}
          >
            <div className={`${styles.frameOuter} ${FRAME_CLASS[painting.frameStyle]}`}>
              <div className={styles.frameMat}>
                <div
                  className={styles.canvasBox}
                  style={{ aspectRatio: `${painting.aspectRatio}` }}
                >
                  <img
                    src={painting.src}
                    alt={painting.caption || `Gallery painting ${index + 1}`}
                    className={styles.paintingImage}
                    loading="eager"
                    draggable={false}
                  />
                  <span className={styles.inspectBadge} aria-hidden="true">
                    ⤢
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Mobile adapted gallery layout */}
      <div
        className={styles.mobileGallery}
        role="region"
        aria-label="Gallery paintings"
      >
        {GALLERY_PAINTINGS.map((painting, index) => (
          <button
            key={painting.id}
            type="button"
            className={`${styles.mobileCard} ${
              painting.id === 'painting-center' ? styles.mobileCardCenter : ''
            }`}
            onClick={() => openPainting(index)}
            aria-label={`View painting ${index + 1} of ${GALLERY_PAINTINGS.length}`}
          >
            <div className={`${styles.frameOuter} ${FRAME_CLASS[painting.frameStyle]}`}>
              <div className={styles.frameMat}>
                <div
                  className={styles.canvasBox}
                  style={{ aspectRatio: `${painting.aspectRatio}` }}
                >
                  <img
                    src={painting.src}
                    alt={painting.caption || `Gallery painting ${index + 1}`}
                    className={styles.paintingImage}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Permanent Teddy Guide */}
      <div className={styles.teddyAnchor}>
        <TeddyDialogueBubble
          dialogue={teddyDialogue}
          onDismiss={dismissDialogue}
          align="left"
        />
        <TeddyBear
          pose={teddyPose}
          size="md"
          lite={isLite}
          label="Teddy bear in The Gallery of Her Art"
        />
      </div>

      {/* Interactive Painting Viewing Overlay */}
      {selectedPainting && selectedIndex !== null && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={`Painting ${selectedIndex + 1} viewer`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closePainting();
          }}
        >
          <div className={styles.overlayTopBar}>
            <div className={styles.overlayCounter}>
              {selectedIndex + 1} / {GALLERY_PAINTINGS.length}
            </div>
            <div className={styles.overlayControls}>
              <button
                type="button"
                className={styles.controlBtn}
                onClick={zoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                title="Zoom out"
              >
                −
              </button>
              <button
                type="button"
                className={styles.controlBtn}
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                title="Reset zoom"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                className={styles.controlBtn}
                onClick={zoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                title="Zoom in"
              >
                +
              </button>
              <button
                type="button"
                className={styles.controlBtn}
                onClick={closePainting}
                aria-label="Return to gallery"
                title="Return to gallery"
              >
                ✕
              </button>
            </div>
          </div>

          <button
            type="button"
            className={`${styles.navArrow} ${styles.navPrev}`}
            onClick={showPrev}
            aria-label="Previous painting"
          >
            ‹
          </button>

          <div
            className={styles.overlayStage}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX;
              if (typeof endX === 'number') {
                const delta = endX - touchStartX.current;
                if (delta > 50) showPrev();
                else if (delta < -50) showNext();
              }
              touchStartX.current = null;
            }}
            onWheel={(e) => {
              if (e.deltaY < 0) zoomIn();
              else if (e.deltaY > 0) zoomOut();
            }}
          >
            <div
              className={styles.overlayImageWrap}
              style={{ transform: `scale(${zoom})` }}
            >
              <img
                src={selectedPainting.src}
                alt={
                  selectedPainting.caption ||
                  `Gallery painting ${selectedIndex + 1}`
                }
                className={styles.overlayImage}
                draggable={false}
              />
            </div>
          </div>

          <button
            type="button"
            className={`${styles.navArrow} ${styles.navNext}`}
            onClick={showNext}
            aria-label="Next painting"
          >
            ›
          </button>

          {selectedPainting.caption ? (
            <p className={styles.overlayCaption}>{selectedPainting.caption}</p>
          ) : null}
        </div>
      )}
    </div>
  );
}
