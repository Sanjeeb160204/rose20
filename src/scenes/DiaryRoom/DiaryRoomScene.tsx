'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { DIARY_SPREADS } from '@/content/diaryManifest';
import { getRoomMeta } from '@/config/rooms';
import { useHouse } from '@/store/HouseContext';
import { HouseControls } from '@/components/navigation/HouseControls';
import { TeddyBear } from '@/components/teddy/TeddyBear';
import { TeddyDialogueBubble } from '@/components/dialogue/TeddyDialogueBubble';
import styles from './DiaryRoomScene.module.css';

const TEDDY_INVITE =
  'Yahan aapke liye kuch chhoti si yaadein rakhi hain... dekhna chaahengi? 🤍';

export function DiaryRoomScene() {
  const room = getRoomMeta('diary-room');
  const {
    qualityMode,
    prefersReducedMotion,
    teddyPose,
    setTeddyPose,
    teddyDialogue,
    sayDialogue,
    dismissDialogue,
  } = useHouse();

  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [turning, setTurning] = useState(false);
  const [, setRevealedCount] = useState(0);

  const penRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const spread = DIARY_SPREADS[pageIndex];
  const isLite = qualityMode === 'lite' || prefersReducedMotion;

  const allLines = useMemo(() => {
    return spread.ps ? [...spread.lines, spread.ps] : spread.lines;
  }, [spread]);

  // Entry sequence: diary remains closed, teddy invites Rimmi
  useEffect(() => {
    if (!isOpen) {
      setTeddyPose('pointing-right');
      sayDialogue(TEDDY_INVITE, 8000);
    }
  }, [isOpen, sayDialogue, setTeddyPose]);

  // Fountain pen writing animation frame-locked with line-by-line GSAP clipPath
  useEffect(() => {
    if (!isOpen) return;

    const lineEls = lineRefs.current.slice(0, allLines.length).filter(Boolean) as HTMLParagraphElement[];

    if (isLite) {
      lineEls.forEach((el) => {
        el.style.opacity = '1';
        el.style.clipPath = 'inset(0 0% 0 0)';
      });
      return;
    }

    lineEls.forEach((el) => {
      el.style.opacity = '1';
      el.style.clipPath = 'inset(0 100% 0 0)';
    });

    const tl = gsap.timeline();

    lineEls.forEach((el) => {
      const lineY = el.offsetTop + el.offsetHeight * 0.72;
      const lineWidth = Math.min(el.scrollWidth + 6, 360);
      const duration = Math.max(1.2, Math.min(2.6, lineWidth / 120));

      tl.to(penRef.current, {
        x: 0,
        y: lineY,
        rotation: 0,
        opacity: 1,
        duration: 0.28,
        ease: 'power1.out',
      })
        .to(el, {
          clipPath: 'inset(0 0% 0 0)',
          duration,
          ease: 'none',
        })
        .to(
          penRef.current,
          {
            x: lineWidth,
            y: lineY,
            duration,
            ease: 'none',
          },
          '<'
        );
    });

    // Gently rest pen at the far bottom-right corner so no text is covered
    tl.to(penRef.current, {
      x: 340,
      y: 390,
      rotation: 18,
      opacity: 0.85,
      duration: 0.55,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, [isOpen, pageIndex, isLite, allLines]);

  const handleOpenDiary = () => {
    if (isOpen || isOpening) return;
    setIsOpening(true);
    dismissDialogue();
    setTeddyPose('sitting');

    window.setTimeout(
      () => {
        setIsOpen(true);
        setIsOpening(false);
        setPageIndex(0);
      },
      isLite ? 120 : 620
    );
  };

  const handleCloseDiary = () => {
    setIsOpen(false);
    setPageIndex(0);
    setRevealedCount(0);
  };

  const handleTurnPage = (dir: -1 | 1) => {
    const next = pageIndex + dir;
    if (next < 0 || next >= DIARY_SPREADS.length || turning) return;

    setTurning(true);
    setTeddyPose('clapping');

    window.setTimeout(
      () => {
        setPageIndex(next);
        setTurning(false);
        setTeddyPose('sitting');
      },
      isLite ? 120 : 340
    );
  };

  return (
    <div className={styles.scene}>
      <HouseControls
        roomNumber={room.number}
        roomTitle={room.title}
        showReturnToFoyer
      />

      <div className={styles.ambientGlow} aria-hidden="true" />

      {!isOpen ? (
        <div
          className={`${styles.deskStage} ${
            isOpening ? styles.deskStageZooming : ''
          }`}
        >
          <div className={styles.woodenDesk}>
            {/* Big & Beautiful Bouquet of Roses */}
            <div className={styles.roseBouquet} aria-hidden="true">
              <svg viewBox="0 0 140 180" width="132" height="170">
                <defs>
                  <linearGradient id="bouquetWrap" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f5e6cc" />
                    <stop offset="60%" stopColor="#dfc59b" />
                    <stop offset="100%" stopColor="#b59465" />
                  </linearGradient>
                  <radialGradient id="roseDeep" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#ff7a98" />
                    <stop offset="55%" stopColor="#b81d40" />
                    <stop offset="100%" stopColor="#5e091d" />
                  </radialGradient>
                  <radialGradient id="roseBlush" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#ffd1dc" />
                    <stop offset="60%" stopColor="#d94c6f" />
                    <stop offset="100%" stopColor="#7a1530" />
                  </radialGradient>
                </defs>
                {/* Lush green leaves behind roses */}
                <ellipse cx="34" cy="54" rx="22" ry="11" transform="rotate(-35 34 54)" fill="#2d5a36" />
                <ellipse cx="106" cy="54" rx="22" ry="11" transform="rotate(35 106 54)" fill="#2d5a36" />
                <ellipse cx="70" cy="30" rx="18" ry="10" fill="#3a6e44" />
                <ellipse cx="46" cy="76" rx="20" ry="10" transform="rotate(-20 46 76)" fill="#254d2d" />
                <ellipse cx="94" cy="76" rx="20" ry="10" transform="rotate(20 94 76)" fill="#254d2d" />

                {/* Bouquet parchment wrap */}
                <path
                  d="M24 72 L116 72 L82 164 C78 172, 62 172, 58 164 Z"
                  fill="url(#bouquetWrap)"
                  stroke="#9c7a4c"
                  strokeWidth="1.4"
                />
                {/* Burgundy satin ribbon & bow */}
                <rect x="52" y="108" width="36" height="10" rx="3" fill="#6e162e" />
                <path d="M70 113 L48 102 L48 124 Z" fill="#8c1f3d" />
                <path d="M70 113 L92 102 L92 124 Z" fill="#8c1f3d" />
                <circle cx="70" cy="113" r="5" fill="#a8294b" />

                {/* Clustered Multi-Petal Roses */}
                {[
                  { x: 70, y: 40, s: 1.05, c1: '#8f1130', c2: '#c92a4f', c3: '#ff8aa3' },
                  { x: 44, y: 54, s: 0.92, c1: '#a31c3d', c2: '#e04f73', c3: '#ffc2d1' },
                  { x: 96, y: 54, s: 0.92, c1: '#a31c3d', c2: '#e04f73', c3: '#ffc2d1' },
                  { x: 36, y: 74, s: 0.85, c1: '#780b25', c2: '#b81d40', c3: '#ff7a98' },
                  { x: 104, y: 74, s: 0.85, c1: '#780b25', c2: '#b81d40', c3: '#ff7a98' },
                  { x: 58, y: 70, s: 0.95, c1: '#8f1130', c2: '#c92a4f', c3: '#ff8aa3' },
                  { x: 82, y: 70, s: 0.95, c1: '#a31c3d', c2: '#e04f73', c3: '#ffc2d1' },
                  { x: 70, y: 57, s: 0.98, c1: '#780b25', c2: '#b81d40', c3: '#ff8aa3' },
                ].map((r, i) => (
                  <g key={i} transform={`translate(${r.x}, ${r.y}) scale(${r.s})`}>
                    {/* Outer petals */}
                    <path d="M0,-16 C10,-16 16,-8 14,2 C12,12 4,16 0,14 C-4,16 -12,12 -14,2 C-16,-8 -10,-16 0,-16 Z" fill={r.c1} />
                    <path d="M-14,-4 C-16,-12 -6,-16 2,-12 C10,-16 16,-8 12,4 C6,12 -8,12 -14,-4 Z" fill={r.c2} opacity="0.9" />
                    {/* Mid cupped petals */}
                    <path d="M-9,-6 C-6,-12 6,-12 9,-6 C12,2 6,9 0,9 C-6,9 -12,2 -9,-6 Z" fill={r.c2} stroke={r.c1} strokeWidth="0.7" />
                    <path d="M-6,-4 C-2,-9 5,-8 7,-2 C8,4 2,7 -3,5 C-7,3 -8,-1 -6,-4 Z" fill={r.c3} opacity="0.75" />
                    {/* Inner spiral bud */}
                    <path d="M-3,-2 C0,-5 4,-3 3,1 C2,4 -2,4 -3,1 C-4,-1 -1,-3 1,-1" fill="none" stroke={r.c1} strokeWidth="1.4" strokeLinecap="round" />
                  </g>
                ))}
              </svg>
            </div>

            {/* Closed Vintage Diary */}
            <button
              type="button"
              onClick={handleOpenDiary}
              className={styles.closedDiaryBtn}
              aria-label="Open your little diary"
            >
              <div className={styles.diaryCover}>
                <div className={styles.diaryCoverGoldFrame} />
                <span className={styles.diaryCornerTL} aria-hidden="true" />
                <span className={styles.diaryCornerTR} aria-hidden="true" />
                <span className={styles.diaryCornerBL} aria-hidden="true" />
                <span className={styles.diaryCornerBR} aria-hidden="true" />
                <span className={styles.diaryCoverTitle}>RoSe</span>
                <span className={styles.diaryClasp} aria-hidden="true" />
              </div>
            </button>

            {/* Inkpot with Peacock Feather Quill */}
            <div className={styles.deskInkpotWrap} aria-hidden="true">
              <svg viewBox="0 0 80 120" width="76" height="114">
                <defs>
                  <linearGradient id="deskPeacockPlume" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1b6b5c" />
                    <stop offset="60%" stopColor="#0e4d48" />
                    <stop offset="100%" stopColor="#133a5e" />
                  </linearGradient>
                  <radialGradient id="deskPeacockEye" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#121e4a" />
                    <stop offset="45%" stopColor="#1d5b79" />
                    <stop offset="72%" stopColor="#c98a3b" />
                    <stop offset="100%" stopColor="#1e755d" />
                  </radialGradient>
                </defs>
                {/* Peacock feather resting in inkpot */}
                <path
                  d="M36 74 C40 48, 54 24, 68 8 C74 14, 70 36, 54 62 Z"
                  fill="url(#deskPeacockPlume)"
                />
                <path
                  d="M36 74 Q50 42 66 12"
                  fill="none"
                  stroke="#e6c78b"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="61"
                  cy="22"
                  rx="7"
                  ry="9.5"
                  transform="rotate(24 61 22)"
                  fill="url(#deskPeacockEye)"
                  stroke="#e6c78b"
                  strokeWidth="0.8"
                />
                <ellipse
                  cx="61"
                  cy="22"
                  rx="2.8"
                  ry="4"
                  transform="rotate(24 61 22)"
                  fill="#0c1438"
                />
                {/* Vintage brass-rimmed glass inkpot */}
                <rect x="22" y="72" width="28" height="8" rx="2" fill="#d9b066" />
                <path
                  d="M16 80 L56 80 L60 112 C60 115, 56 116, 52 116 L20 116 C16 116, 12 115, 12 112 Z"
                  fill="#1f1224"
                  stroke="#c99b52"
                  strokeWidth="1.5"
                />
                <ellipse cx="36" cy="96" rx="14" ry="8" fill="#3b1d45" opacity="0.6" />
              </svg>
            </div>

            {/* Decorative Roses & Dry Leaves on the Desk */}
            <div className={`${styles.deskRose} ${styles.deskRose1}`} aria-hidden="true" />
            <div className={`${styles.deskRose} ${styles.deskRose2}`} aria-hidden="true" />
            <div className={`${styles.deskRose} ${styles.deskRose3}`} aria-hidden="true" />
            <div className={`${styles.deskLeaf} ${styles.deskLeaf1}`} aria-hidden="true" />
            <div className={`${styles.deskLeaf} ${styles.deskLeaf2}`} aria-hidden="true" />
            <div className={`${styles.deskLeaf} ${styles.deskLeaf3}`} aria-hidden="true" />
          </div>

          <p className={styles.openPrompt}>Open your little diary ♡</p>
        </div>
      ) : (
        <div className={styles.bookWrapper}>
          <div
            className={`${styles.openBook} ${
              turning ? styles.openBookTurning : ''
            }`}
          >
            <div className={styles.spineShadow} aria-hidden="true" />

            {/* LEFT PAGE — PHOTOGRAPH COLLECTION */}
            <section className={styles.pageLeft} aria-label="Diary Photographs">
              <div className={styles.pageBorder} aria-hidden="true" />
              <div
                className={
                  spread.photos.length > 1
                    ? styles.photoDoubleWrap
                    : styles.photoSingleWrap
                }
              >
                {spread.photos.map((photo, idx) => (
                  <div
                    key={photo.filename}
                    className={`${styles.photoFrame} ${
                      spread.photos.length > 1
                        ? idx === 0
                          ? styles.photoFrameLeftTilt
                          : styles.photoFrameRightTilt
                        : ''
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={`${spread.title} memory ${idx + 1}`}
                      className={styles.diaryPhoto}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
              <span className={styles.pageNumberTag}>
                {String(spread.pageNumber).padStart(2, '0')}
              </span>
            </section>

            {/* RIGHT PAGE — PERSONAL WRITING */}
            <section className={styles.pageRight} aria-label="Diary Entry">
              <div className={styles.pageBorder} aria-hidden="true" />
              <h2 className={styles.entryHeading}>{spread.title}</h2>

              <div className={styles.writingArea}>
                {!isLite && (
                  <div
                    ref={penRef}
                    className={styles.writingPen}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 64 110" width="64" height="110">
                      <defs>
                        <linearGradient id="quillShaft" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f5e6c4" />
                          <stop offset="50%" stopColor="#d9b066" />
                          <stop offset="100%" stopColor="#8c6728" />
                        </linearGradient>
                        <linearGradient id="peacockPlume" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#1b6b5c" />
                          <stop offset="55%" stopColor="#0e4d48" />
                          <stop offset="100%" stopColor="#133a5e" />
                        </linearGradient>
                        <radialGradient id="peacockEye" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#121e4a" />
                          <stop offset="45%" stopColor="#1d5b79" />
                          <stop offset="72%" stopColor="#c98a3b" />
                          <stop offset="100%" stopColor="#1e755d" />
                        </radialGradient>
                      </defs>
                      {/* Quill nib tip at (2, 2) */}
                      <path
                        d="M2 2 L14 14 L8 20 Z"
                        fill="#e6c78b"
                        stroke="#6e4f1d"
                        strokeWidth="0.9"
                      />
                      <line x1="2" y1="2" x2="10" y2="12" stroke="#4a2e0b" strokeWidth="0.8" />
                      {/* Graceful feather plume */}
                      <path
                        d="M14 14 C30 22, 52 46, 58 84 C60 98, 48 106, 38 96 C26 84, 18 52, 8 20 Z"
                        fill="url(#peacockPlume)"
                        opacity="0.92"
                      />
                      {/* Delicate feather barbs */}
                      <path
                        d="M18 28 L34 26 M22 40 L42 38 M26 54 L48 52 M30 68 L52 66"
                        stroke="#48a88e"
                        strokeWidth="1"
                        strokeLinecap="round"
                        opacity="0.65"
                      />
                      {/* Central quill shaft */}
                      <path
                        d="M11 17 Q28 48 46 94"
                        fill="none"
                        stroke="url(#quillShaft)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      {/* Iconic iridescent peacock eye */}
                      <ellipse
                        cx="45"
                        cy="78"
                        rx="10"
                        ry="13"
                        transform="rotate(-22 45 78)"
                        fill="url(#peacockEye)"
                        stroke="#e6c78b"
                        strokeWidth="0.9"
                      />
                      <ellipse
                        cx="44"
                        cy="77"
                        rx="4"
                        ry="5.5"
                        transform="rotate(-22 44 77)"
                        fill="#0c1438"
                      />
                    </svg>
                  </div>
                )}

                {spread.lines.map((line, idx) => (
                  <p
                    key={`${spread.key}-line-${idx}`}
                    ref={(el) => {
                      lineRefs.current[idx] = el;
                    }}
                    className={styles.writingLine}
                  >
                    {line}
                  </p>
                ))}

                {spread.ps && (
                  <p
                    ref={(el) => {
                      lineRefs.current[spread.lines.length] = el;
                    }}
                    className={`${styles.writingLine} ${styles.psLine}`}
                  >
                    {spread.ps}
                  </p>
                )}
              </div>

              <span className={styles.pageNumberTag}>
                {String(spread.pageNumber).padStart(2, '0')} /{' '}
                {String(DIARY_SPREADS.length).padStart(2, '0')}
              </span>
            </section>
          </div>

          <div className={styles.bookControls}>
            <button
              type="button"
              onClick={() => handleTurnPage(-1)}
              disabled={pageIndex === 0 || turning}
              className={styles.navBtn}
            >
              ← Previous Page
            </button>

            <span className={styles.pageIndicator}>
              {String(pageIndex + 1).padStart(2, '0')} /{' '}
              {String(DIARY_SPREADS.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => handleTurnPage(1)}
              disabled={pageIndex === DIARY_SPREADS.length - 1 || turning}
              className={styles.navBtn}
            >
              Next Page →
            </button>

            <button
              type="button"
              onClick={handleCloseDiary}
              className={styles.navBtn}
            >
              Close Diary
            </button>
          </div>
        </div>
      )}

      {/* Teddy Companion */}
      <div className={styles.teddyDeskCorner}>
        <TeddyBear
          pose={teddyPose}
          size="sm"
          lite={isLite}
          label="Teddy bear guide"
        />
        {!isOpen && (
          <div className={styles.teddyBubbleWrap}>
            <TeddyDialogueBubble
              dialogue={teddyDialogue}
              onDismiss={dismissDialogue}
              align="left"
            />
          </div>
        )}
      </div>
    </div>
  );
}
