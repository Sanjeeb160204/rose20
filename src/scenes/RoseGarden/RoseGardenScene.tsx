'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { ROSE_MESSAGES } from '@/content/roseMessages';
import { getRoomMeta } from '@/config/rooms';
import { RoseMessageSlot } from '@/types';
import { useHouse } from '@/store/HouseContext';
import { HouseControls } from '@/components/navigation/HouseControls';
import { TeddyBear } from '@/components/teddy/TeddyBear';
import { TeddyDialogueBubble } from '@/components/dialogue/TeddyDialogueBubble';
import styles from './RoseGardenScene.module.css';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  color: string;
}

/**
 * Realistic 3/4-angled botanical rose with distinct overlapping ruffled petals,
 * deep inter-petal shadow crevices, specular rim highlights, and compound serrated leaves.
 */
function InteractiveRoseSvg({
  color,
  bloomState,
  selected,
}: {
  color: 'red' | 'white' | 'mixed';
  bloomState: 'full' | 'bud';
  selected: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const isRed = color === 'red';
  const isMixed = color === 'mixed';

  // Rich velvety crimson, creamy ivory-blush, or two-tone red-and-white palettes
  const darkCrevice = isRed ? '#3A040E' : isMixed ? '#5E0818' : '#AFA08E';
  const deepPetal = isRed ? '#6E0C1E' : isMixed ? '#9B152C' : '#D5C7B6';
  const midPetal = isRed ? '#A41830' : isMixed ? '#E9D6CE' : '#EFE7DB';
  const brightPetal = isRed ? '#D42C47' : '#FAF7F2';
  const rimHighlight = isRed ? '#F26B7E' : '#FFFFFF';

  return (
    <svg viewBox="0 0 140 160" className={styles.roseSvg} aria-hidden="true">
      <defs>
        <linearGradient id={`pDeep-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={midPetal} />
          <stop offset="55%" stopColor={deepPetal} />
          <stop offset="100%" stopColor={darkCrevice} />
        </linearGradient>
        <linearGradient id={`pMid-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={brightPetal} />
          <stop offset="60%" stopColor={midPetal} />
          <stop offset="100%" stopColor={deepPetal} />
        </linearGradient>
        <radialGradient id={`pCore-${uid}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor={rimHighlight} />
          <stop offset="45%" stopColor={brightPetal} />
          <stop offset="100%" stopColor={deepPetal} />
        </radialGradient>
        <linearGradient id={`leaf-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4F7958" />
          <stop offset="55%" stopColor="#2B4B34" />
          <stop offset="100%" stopColor="#14261B" />
        </linearGradient>
        <filter id={`drop-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="5"
            floodColor="#040810"
            floodOpacity="0.72"
          />
        </filter>
      </defs>

      {/* Organic curved woody stem with thorns */}
      <path
        d="M70 76 Q64 114 73 154"
        stroke="#243F2C"
        strokeWidth="4.2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M66 104 L59 101 L65 109 Z" fill="#2A4632" />
      <path d="M69 128 L76 125 L70 133 Z" fill="#2A4632" />

      {/* Compound Serrated Rose Leaves (3-leaflet sprig left, 2-leaflet right) */}
      <g>
        {/* Left main leaflet */}
        <path
          d="M64 106 C50 96 34 94 20 102 C25 110 31 114 38 116 C48 118 57 113 64 106 Z"
          fill={`url(#leaf-${uid})`}
          stroke="#132319"
          strokeWidth="0.9"
        />
        <path
          d="M61 106 Q42 104 24 103"
          stroke="#7CA583"
          strokeWidth="0.8"
          fill="none"
          opacity="0.55"
        />
        {/* Upper small leaflet */}
        <path
          d="M52 100 C48 86 38 78 28 79 C29 89 37 97 52 100 Z"
          fill={`url(#leaf-${uid})`}
          stroke="#132319"
          strokeWidth="0.8"
        />
        {/* Right leaflet */}
        <path
          d="M68 118 C82 107 100 107 114 116 C108 125 96 129 84 128 C76 127 71 122 68 118 Z"
          fill={`url(#leaf-${uid})`}
          stroke="#132319"
          strokeWidth="0.9"
        />
        <path
          d="M70 118 Q91 116 110 117"
          stroke="#7CA583"
          strokeWidth="0.8"
          fill="none"
          opacity="0.55"
        />
      </g>

      {/* Pointed Calyx Sepals cradling the bloom */}
      <path
        d="M52 74 L63 82 L70 76 L78 82 L88 73 L75 86 L65 86 Z"
        fill="#274731"
        stroke="#15281B"
        strokeWidth="0.8"
      />

      {/* Realistic Layered Rose Head */}
      <g
        transform={`translate(70, 50) scale(${selected ? 1.1 : 1})`}
        filter={`url(#drop-${uid})`}
        style={{ transition: 'transform 0.35s ease' }}
      >
        {bloomState === 'full' ? (
          <>
            {/* Back / Outer ruffled petals (non-circular silhouette) */}
            <path
              d="M-34,-8 C-40,-24 -26,-38 -8,-34 C-2,-24 -6,-10 -18,-2 C-26,2 -32,-2 -34,-8 Z"
              fill={`url(#pDeep-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />
            <path
              d="M34,-8 C40,-24 26,-38 8,-34 C2,-24 6,-10 18,-2 C26,2 32,-2 34,-8 Z"
              fill={`url(#pDeep-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />
            <path
              d="M-16,-36 C-4,-44 10,-43 20,-34 C16,-20 4,-16 -8,-18 C-16,-20 -18,-28 -16,-36 Z"
              fill={`url(#pMid-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />

            {/* Left & Right cupped mid-outer petals */}
            <path
              d="M-36,4 C-38,20 -20,30 -2,26 C-6,12 -14,0 -26,-4 C-32,-5 -35,0 -36,4 Z"
              fill={`url(#pMid-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />
            <path
              d="M36,4 C38,20 20,30 2,26 C6,12 14,0 26,-4 C32,-5 35,0 36,4 Z"
              fill={`url(#pMid-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />

            {/* Lower front broad cupped petal with curled rim */}
            <path
              d="M-24,14 C-14,32 14,32 24,14 C16,2 6,0 0,2 C-8,0 -18,4 -24,14 Z"
              fill={`url(#pDeep-${uid})`}
              stroke={darkCrevice}
              strokeWidth="1"
            />
            <path
              d="M-20,16 C-8,26 8,26 20,16"
              fill="none"
              stroke={rimHighlight}
              strokeWidth="1.2"
              opacity="0.55"
              strokeLinecap="round"
            />

            {/* Inner overlapping cupped petals */}
            <path
              d="M-22,-12 C-24,-24 -8,-30 4,-24 C10,-16 4,-2 -10,0 C-18,1 -22,-5 -22,-12 Z"
              fill={`url(#pMid-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />
            <path
              d="M22,-10 C24,-22 10,-28 -2,-22 C-8,-14 -2,0 12,2 C19,3 22,-3 22,-10 Z"
              fill={`url(#pCore-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />

            {/* Front cradling petals around the spiral heart */}
            <path
              d="M-16,4 C-14,18 6,20 15,8 C10,-4 -4,-6 -16,4 Z"
              fill={`url(#pCore-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />

            {/* Tight spiral center bud */}
            <path
              d="M-9,-6 C-11,-15 2,-19 10,-12 C14,-6 9,5 -1,5 C-7,5 -9,-2 -3,-6 C2,-9 7,-5 4,-1 C2,2 -2,1 -2,-2"
              fill={`url(#pCore-${uid})`}
              stroke={darkCrevice}
              strokeWidth="1.15"
              strokeLinecap="round"
            />

            {/* Subtle rim highlight & dewdrop */}
            <path
              d="M-15,-21 C-6,-26 6,-25 13,-19"
              fill="none"
              stroke={rimHighlight}
              strokeWidth="1.1"
              opacity="0.65"
              strokeLinecap="round"
            />
            <circle cx="-17" cy="6" r="1.4" fill="#FFFFFF" opacity="0.72" />
            <circle cx="14" cy="-10" r="1.1" fill="#FFFFFF" opacity="0.65" />
          </>
        ) : (
          <>
            {/* Pointed Realistic Rosebud */}
            <path
              d="M0,-32 C14,-24 18,-4 12,16 C5,24 -5,24 -12,16 C-18,-4 -14,-24 0,-32 Z"
              fill={`url(#pDeep-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />
            <path
              d="M-8,-22 C2,-26 12,-10 7,10 C2,17 -4,16 -8,10 C-12,-4 -11,-16 -8,-22 Z"
              fill={`url(#pMid-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.9"
            />
            <path
              d="M-2,-15 C4,-15 6,-4 2,8 C-1,10 -4,7 -4,0 Z"
              fill={`url(#pCore-${uid})`}
              stroke={darkCrevice}
              strokeWidth="0.8"
            />
            <path
              d="M-13,12 Q-4,22 0,26 Q4,22 13,12 Q5,18 0,20 Q-5,18 -13,12 Z"
              fill="#264731"
            />
          </>
        )}
      </g>
    </svg>
  );
}

function MeadowFlowerSvg({
  color,
}: {
  color: 'red' | 'white' | 'blush' | 'gold';
}) {
  const palette =
    color === 'red'
      ? { outer: '#781023', mid: '#B01E38', inner: '#DF3C57', center: '#F78A9A' }
      : color === 'white'
      ? { outer: '#B8B0A4', mid: '#E5DDD0', inner: '#FAF6F0', center: '#FFFFFF' }
      : color === 'blush'
      ? { outer: '#9E3350', mid: '#D4607E', inner: '#F39CB2', center: '#FFD2DE' }
      : { outer: '#9A7837', mid: '#CFA65B', inner: '#EDD08C', center: '#FFF1C6' };

  return (
    <svg viewBox="0 0 80 96" className={styles.roseSvg} aria-hidden="true">
      {/* Stem & foliage */}
      <path d="M40 44 Q37 68 41 92" stroke="#22452F" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M38 64 C26 57 18 59 12 65 C19 71 29 71 38 64 Z" fill="#2B593B" />
      <path d="M41 72 C53 65 61 67 67 73 C60 79 50 79 41 72 Z" fill="#244C32" />
      <path d="M31 44 L40 50 L49 44 L44 52 L36 52 Z" fill="#1F402A" />
      {/* Layered petals */}
      <g transform="translate(40, 32)">
        <circle cx="-11" cy="-3" r="11" fill={palette.outer} />
        <circle cx="11" cy="-3" r="11" fill={palette.outer} />
        <circle cx="0" cy="-12" r="11.5" fill={palette.mid} />
        <circle cx="-9" cy="7" r="10.5" fill={palette.mid} />
        <circle cx="9" cy="7" r="10.5" fill={palette.mid} />
        <circle cx="-5" cy="-2" r="8.5" fill={palette.inner} />
        <circle cx="5" cy="-2" r="8.5" fill={palette.inner} />
        <circle cx="0" cy="4" r="8" fill={palette.inner} />
        <circle cx="0" cy="-1" r="4.5" fill={palette.center} />
      </g>
    </svg>
  );
}

const DECORATIVE_BLOSSOMS: {
  x: number;
  y: number;
  color: 'red' | 'white' | 'blush' | 'gold';
  scale: number;
  rot: number;
}[] = [
  // Left valley slope & foreground (kept clear of river x:37..59 and bonfire x:19..29, y:64..82)
  { x: 5, y: 44, color: 'red', scale: 0.68, rot: -10 },
  { x: 9, y: 58, color: 'white', scale: 0.76, rot: 8 },
  { x: 13, y: 39, color: 'blush', scale: 0.62, rot: -6 },
  { x: 13, y: 74, color: 'red', scale: 0.84, rot: 5 },
  { x: 16, y: 50, color: 'gold', scale: 0.64, rot: -12 },
  { x: 17, y: 88, color: 'white', scale: 0.86, rot: 7 },
  { x: 21, y: 37, color: 'white', scale: 0.6, rot: 9 },
  { x: 24, y: 52, color: 'blush', scale: 0.68, rot: -7 },
  { x: 27, y: 88, color: 'red', scale: 0.88, rot: 6 },
  { x: 29, y: 42, color: 'red', scale: 0.66, rot: 11 },
  { x: 32, y: 64, color: 'white', scale: 0.78, rot: -4 },
  { x: 33, y: 82, color: 'gold', scale: 0.84, rot: 8 },
  { x: 35, y: 52, color: 'blush', scale: 0.7, rot: -9 },
  { x: 36, y: 92, color: 'white', scale: 0.88, rot: -5 },
  // Right valley slope & abundant rose field (x >= 60, clear of river)
  { x: 61, y: 48, color: 'blush', scale: 0.66, rot: -8 },
  { x: 61, y: 84, color: 'red', scale: 0.84, rot: 10 },
  { x: 64, y: 40, color: 'red', scale: 0.64, rot: 5 },
  { x: 65, y: 74, color: 'gold', scale: 0.8, rot: -11 },
  { x: 67, y: 91, color: 'blush', scale: 0.9, rot: -6 },
  { x: 68, y: 43, color: 'white', scale: 0.66, rot: 9 },
  { x: 70, y: 76, color: 'red', scale: 0.84, rot: -8 },
  { x: 72, y: 58, color: 'blush', scale: 0.74, rot: 6 },
  { x: 74, y: 89, color: 'gold', scale: 0.88, rot: -10 },
  { x: 76, y: 44, color: 'white', scale: 0.68, rot: 8 },
  { x: 78, y: 78, color: 'red', scale: 0.84, rot: -7 },
  { x: 82, y: 38, color: 'blush', scale: 0.64, rot: 4 },
  { x: 84, y: 88, color: 'white', scale: 0.9, rot: -5 },
  { x: 85, y: 56, color: 'gold', scale: 0.72, rot: 7 },
  { x: 88, y: 72, color: 'red', scale: 0.82, rot: -4 },
  { x: 91, y: 44, color: 'white', scale: 0.68, rot: 6 },
  { x: 92, y: 84, color: 'blush', scale: 0.88, rot: -8 },
  { x: 95, y: 60, color: 'red', scale: 0.76, rot: 9 },
  { x: 96, y: 92, color: 'gold', scale: 0.84, rot: -6 },
  { x: 74, y: 94, color: 'white', scale: 0.86, rot: 7 },
  { x: 89, y: 94, color: 'red', scale: 0.86, rot: -4 },
];

const FIREFLIES = [
  { x: 16, y: 54, delay: '0s', duration: '5.2s' },
  { x: 24, y: 62, delay: '1.1s', duration: '6.1s' },
  { x: 32, y: 46, delay: '2.3s', duration: '4.9s' },
  { x: 41, y: 60, delay: '0.6s', duration: '5.8s' },
  { x: 49, y: 42, delay: '1.8s', duration: '6.4s' },
  { x: 56, y: 68, delay: '2.9s', duration: '5.3s' },
  { x: 64, y: 50, delay: '0.9s', duration: '5.7s' },
  { x: 73, y: 40, delay: '1.5s', duration: '6.0s' },
  { x: 79, y: 64, delay: '2.4s', duration: '5.1s' },
  { x: 87, y: 48, delay: '0.4s', duration: '5.9s' },
  { x: 92, y: 72, delay: '1.7s', duration: '6.2s' },
  { x: 29, y: 78, delay: '2.1s', duration: '5.4s' },
];

const BUTTERFLIES = [
  { x: 18, y: 42, color: '#F5B8C8', accent: '#FFF1F5', delay: '0s' },
  { x: 39, y: 36, color: '#F2D28B', accent: '#FFF6DB', delay: '1.4s' },
  { x: 57, y: 52, color: '#C7D8F8', accent: '#F4F8FF', delay: '2.6s' },
  { x: 71, y: 34, color: '#F5B8C8', accent: '#FFF1F5', delay: '0.8s' },
  { x: 84, y: 48, color: '#E8C587', accent: '#FFF6DB', delay: '2.1s' },
  { x: 47, y: 70, color: '#D6C4F0', accent: '#F8F4FF', delay: '3.2s' },
];

function ButterflySvg({ color, accent }: { color: string; accent: string }) {
  return (
    <svg viewBox="0 0 40 32" aria-hidden="true">
      <g className={styles.butterflyWingLeft}>
        <path d="M20,16 C12,4 2,6 4,15 C5,20 13,20 20,17 Z" fill={color} opacity="0.92" />
        <path d="M20,17 C13,18 7,22 9,27 C12,30 18,25 20,18 Z" fill={accent} opacity="0.88" />
      </g>
      <g className={styles.butterflyWingRight}>
        <path d="M20,16 C28,4 38,6 36,15 C35,20 27,20 20,17 Z" fill={color} opacity="0.92" />
        <path d="M20,17 C27,18 33,22 31,27 C28,30 22,25 20,18 Z" fill={accent} opacity="0.88" />
      </g>
      <ellipse cx="20" cy="17" rx="1.4" ry="6" fill="#2A1D24" />
      <path d="M19,12 Q16,7 14,7 M21,12 Q24,7 26,7" stroke="#2A1D24" strokeWidth="0.9" fill="none" />
    </svg>
  );
}

export function RoseGardenScene() {
  const room = getRoomMeta('rose-garden');
  const {
    qualityMode,
    prefersReducedMotion,
    teddyPose,
    setTeddyPose,
    teddyDialogue,
    sayDialogue,
    dismissDialogue,
    rosesRead,
    markRoseRead,
  } = useHouse();

  const [selectedRose, setSelectedRose] = useState<RoseMessageSlot | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const isLite = qualityMode === 'lite' || prefersReducedMotion;

  useEffect(() => {
    setTeddyPose('pointing-right');
    sayDialogue('Click on any rose to open a special message for you!', 7500);
  }, [room.teddyIntro, sayDialogue, setTeddyPose]);

  // Lightweight floating rose petals canvas
  useEffect(() => {
    if (isLite) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = qualityMode === 'high' ? 18 : 10;
    const petals: Petal[] = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.3) * 0.45,
      vy: 0.35 + Math.random() * 0.55,
      size: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.025,
      color:
        Math.random() > 0.45
          ? 'rgba(158, 36, 56, 0.72)'
          : 'rgba(245, 240, 232, 0.65)',
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of petals) {
        p.x += p.vx + Math.sin(p.y * 0.012) * 0.25;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > canvas.height + 16) {
          p.y = -12;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isLite, qualityMode]);

  const handleSelectRose = (rose: RoseMessageSlot) => {
    if (selectedRose?.id === rose.id) {
      setSelectedRose(null);
      setTeddyPose('idle');
      return;
    }
    setSelectedRose(rose);
    markRoseRead(rose.id);
    setTeddyPose(rose.xPercent < 50 ? 'pointing-left' : 'pointing-right');
    sayDialogue(`Here is ${rose.title}.`, 4500);
  };

  const handleSelectMeadowFlower = (
    b: (typeof DECORATIVE_BLOSSOMS)[number],
    idx: number
  ) => {
    const colorLabel =
      b.color === 'red'
        ? 'Crimson Valley Blossom'
        : b.color === 'white'
        ? 'Moonlit White Blossom'
        : b.color === 'blush'
        ? 'Blush Rose Blossom'
        : 'Golden Meadow Blossom';
    setSelectedRose({
      id: `meadow-${idx}`,
      color: b.color === 'white' ? 'white' : 'red',
      size: 'sm',
      bloomState: 'full',
      xPercent: b.x,
      yPercent: b.y,
      rotationDeg: b.rot,
      title: colorLabel,
      message:
        'A quiet bloom in the moonlit valley, swaying beside the silver stream.',
    });
    setTeddyPose(b.x < 50 ? 'pointing-left' : 'pointing-right');
    sayDialogue(`Look at that lovely ${colorLabel.toLowerCase()}!`, 4000);
  };

  return (
    <div
      className={styles.scene}
      onClick={() => {
        if (selectedRose) {
          setSelectedRose(null);
          setTeddyPose('idle');
        }
      }}
    >
      <HouseControls
        roomNumber={room.number}
        roomTitle={room.title}
        showReturnToFoyer
      />

      {!isLite && (
        <canvas ref={canvasRef} className={styles.petalCanvas} aria-hidden="true" />
      )}

      {/* Full-Screen Moonlit Snow-Mountain Valley, Waterfall, Winding River & Bonfire */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.moon} />
        <svg
          className={styles.landscapeBackdropSvg}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="bgSnowPeak" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="62%" stopColor="#D1DEF4" />
              <stop offset="100%" stopColor="#657BA1" />
            </linearGradient>
            <linearGradient id="bgMtnBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2E4266" />
              <stop offset="100%" stopColor="#142038" />
            </linearGradient>
            <linearGradient id="valleySlopeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26543A" />
              <stop offset="60%" stopColor="#163624" />
              <stop offset="100%" stopColor="#0A1B12" />
            </linearGradient>
            <linearGradient id="valleySlopeRight" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#245037" />
              <stop offset="60%" stopColor="#143221" />
              <stop offset="100%" stopColor="#08170F" />
            </linearGradient>
            <linearGradient id="riverWater" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E6F1FF" />
              <stop offset="30%" stopColor="#8BB4E3" />
              <stop offset="70%" stopColor="#4672A8" />
              <stop offset="100%" stopColor="#23436E" />
            </linearGradient>
            <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 175, 65, 0.55)" />
              <stop offset="45%" stopColor="rgba(235, 105, 35, 0.22)" />
              <stop offset="100%" stopColor="rgba(235, 105, 35, 0)" />
            </radialGradient>
          </defs>

          {/* Twinkling Stars */}
          <g fill="#F4F7FF" opacity="0.75">
            <circle cx="95" cy="70" r="1.4" />
            <circle cx="215" cy="115" r="1.1" />
            <circle cx="340" cy="58" r="1.6" />
            <circle cx="485" cy="105" r="1.2" />
            <circle cx="625" cy="52" r="1.5" />
            <circle cx="775" cy="95" r="1.1" />
            <circle cx="910" cy="64" r="1.7" />
            <circle cx="1045" cy="118" r="1.2" />
            <circle cx="1165" cy="55" r="1.4" />
            <circle cx="1390" cy="145" r="1.3" />
          </g>

          {/* Far Snow-Capped Mountain Ridge forming a Valley Pass */}
          <path
            d="M0,410 L110,245 L245,325 L395,185 L550,315 L675,235 L790,320 L955,190 L1120,310 L1275,205 L1440,325 L1440,560 L0,560 Z"
            fill="#1D2B48"
          />
          <path
            d="M110,245 L155,282 L132,292 L110,274 L86,290 L68,278 Z
               M395,185 L448,236 L422,246 L395,222 L366,244 L344,230 Z
               M675,235 L712,268 L692,276 L675,260 L656,274 L640,264 Z
               M955,190 L1008,240 L982,250 L955,226 L928,248 L906,234 Z
               M1275,205 L1325,252 L1300,262 L1275,238 L1248,260 L1228,246 Z"
            fill="url(#bgSnowPeak)"
            opacity="0.86"
          />

          {/* Closer Valley Mountain Ridges framing left & right */}
          <path
            d="M0,470 L105,305 L240,400 L385,255 L540,385 L645,315 L675,415 L710,320 L855,390 L1020,250 L1190,395 L1340,285 L1440,365 L1440,620 L0,620 Z"
            fill="url(#bgMtnBody)"
          />
          <path
            d="M105,305 L150,348 L126,358 L105,338 L82,356 L64,344 Z
               M385,255 L440,308 L412,318 L385,294 L356,316 L334,302 Z
               M1020,250 L1076,304 L1046,314 L1020,290 L992,312 L968,298 Z
               M1340,285 L1388,332 L1362,342 L1340,320 L1314,340 L1294,328 Z"
            fill="url(#bgSnowPeak)"
          />

          {/* Mountain Waterfall cascading from the central snowy saddle */}
          <path
            d="M671,274 Q676,335 670,405 L694,405 Q686,335 681,274 Z"
            fill="url(#riverWater)"
            opacity="0.9"
          />
          <ellipse cx="682" cy="406" rx="28" ry="8" fill="#D5E7FF" opacity="0.55" />

          {/* Pine & Cypress Silhouettes along the Valley Foothills */}
          <g fill="#122B1E" opacity="0.92">
            <polygon points="55,445 72,380 89,445" />
            <polygon points="92,452 112,374 132,452" />
            <polygon points="220,440 236,382 252,440" />
            <polygon points="480,430 498,368 516,430" />
            <polygon points="518,434 534,380 550,434" />
            <polygon points="845,428 863,368 881,428" />
            <polygon points="1115,436 1134,370 1153,436" />
            <polygon points="1310,448 1330,378 1350,448" />
          </g>

          {/* Continuous Valley Base & Left/Right Rolling Green Hills (no center gap) */}
          <path
            d="M0,430 Q720,405 1440,425 L1440,900 L0,900 Z"
            fill="#173826"
          />
          <path
            d="M0,435 Q280,390 610,440 L720,475 L0,900 Z"
            fill="url(#valleySlopeLeft)"
          />
          <path
            d="M1440,425 Q1140,380 760,435 L660,475 L1440,900 Z"
            fill="url(#valleySlopeRight)"
          />
          <path
            d="M0,530 Q340,480 650,535 Q990,590 1440,515 L1440,900 L0,900 Z"
            fill="#133322"
            opacity="0.88"
          />
          <path
            d="M0,660 Q360,600 720,655 Q1080,710 1440,635 L1440,900 L0,900 Z"
            fill="#0D2518"
          />

          {/* Winding Curved River flowing from Mountain Waterfall to Bottom of Screen */}
          <path
            d="M674,394 C645,455 545,485 570,555 C595,625 765,650 750,735 C735,815 585,845 540,900 L665,900 C705,842 835,805 842,725 C848,635 675,608 648,545 C625,490 678,448 692,394 Z"
            fill="url(#riverWater)"
            opacity="0.92"
          />
          {/* Shimmering Moonlit Water Ripples */}
          <path
            d="M678,410 C642,465 568,492 595,555 C622,618 785,645 776,730 C768,805 630,842 588,900"
            fill="none"
            stroke="#EBF4FF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.6"
            className={!isLite ? styles.waterShimmer : undefined}
          />
          <path
            d="M684,422 C655,472 594,498 618,552 C642,608 796,640 792,722 C788,796 660,842 620,900"
            fill="none"
            stroke="#C7DFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.45"
            className={!isLite ? styles.waterShimmer : undefined}
          />

          {/* Cozy Bonfire in an Empty Grassy Clearing in the Valley (left-center) */}
          <g transform="translate(345, 655)">
            {/* Warm Firelight Glow on Grass */}
            <ellipse
              cx="0"
              cy="8"
              rx="105"
              ry="48"
              fill="url(#fireGlow)"
              className={!isLite ? styles.bonfireGlow : undefined}
            />
            {/* Ring of River Stones */}
            <g fill="#474E5E" stroke="#222732" strokeWidth="1.2">
              <ellipse cx="-26" cy="14" rx="7" ry="4.5" />
              <ellipse cx="-14" cy="19" rx="7.5" ry="4.5" />
              <ellipse cx="0" cy="21" rx="8" ry="4.5" />
              <ellipse cx="14" cy="19" rx="7.5" ry="4.5" />
              <ellipse cx="26" cy="14" rx="7" ry="4.5" />
            </g>
            {/* Crossed Logs */}
            <rect x="-24" y="4" width="48" height="7" rx="3" fill="#4A2B18" transform="rotate(14)" />
            <rect x="-24" y="4" width="48" height="7" rx="3" fill="#3B2011" transform="rotate(-15)" />
            {/* Flickering Flames */}
            <g className={!isLite ? styles.bonfireFlame : undefined}>
              <path
                d="M-16,10 C-20,-12 -6,-26 0,-42 C8,-24 20,-12 16,10 C10,16 -10,16 -16,10 Z"
                fill="#E85B1A"
              />
              <path
                d="M-10,10 C-13,-6 -3,-18 0,-30 C5,-16 13,-6 10,10 Z"
                fill="#F79B26"
              />
              <path
                d="M-5,10 C-6,-1 -1,-10 0,-18 C3,-9 6,-1 5,10 Z"
                fill="#FFE57F"
              />
            </g>
          </g>
        </svg>
        <div className={styles.mist} />
      </div>

      {/* Borderless Interactive Valley Meadow with Flowers, Fireflies & Butterflies */}
      <section className={styles.gardenStage} aria-label="Interactive Rose Bushes">
        {/* Roaming Fireflies */}
        {!isLite &&
          FIREFLIES.map((f, idx) => (
            <span
              key={`ff-${idx}`}
              className={styles.firefly}
              style={{
                left: `${f.x}%`,
                top: `${f.y}%`,
                animationDelay: f.delay,
                animationDuration: f.duration,
              }}
              aria-hidden="true"
            />
          ))}

        {/* Fluttering Butterflies */}
        {BUTTERFLIES.map((b, idx) => (
          <div
            key={`bf-${idx}`}
            className={styles.butterfly}
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              animationDelay: b.delay,
              animationPlayState: isLite ? 'paused' : 'running',
            }}
            aria-hidden="true"
          >
            <ButterflySvg color={b.color} accent={b.accent} />
          </div>
        ))}

        {/* Abundant Clickable Meadow Flowers & Greenery */}
        {DECORATIVE_BLOSSOMS.map((b, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSelectMeadowFlower(b, idx)}
            className={styles.decorRose}
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              transform: `translate(-50%, -50%) scale(${b.scale}) rotate(${b.rot}deg)`,
            }}
            aria-label={`Inspect valley blossom ${idx + 1}`}
          >
            <MeadowFlowerSvg color={b.color} />
          </button>
        ))}

        {/* Interactive Clickable Roses */}
        {ROSE_MESSAGES.map((rose, index) => {
          const isSelected = selectedRose?.id === rose.id;
          const isRead = rosesRead.includes(rose.id);
          const swayDuration = `${4.4 + (index % 4) * 0.65}s`;

          return (
            <button
              key={rose.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSelectRose(rose);
              }}
              className={`${styles.roseBtn} ${styles[`size_${rose.size}`]} ${
                isSelected ? styles.roseSelected : ''
              } ${isRead ? styles.roseRead : ''}`}
              style={{
                left: `${rose.xPercent}%`,
                top: `${rose.yPercent}%`,
                animationDuration: isLite ? undefined : swayDuration,
                transform: `translate(-50%, -50%) rotate(${rose.rotationDeg}deg)`,
              }}
              aria-label={`Open ${rose.title}`}
            >
              <InteractiveRoseSvg
                color={rose.color}
                bloomState={rose.bloomState}
                selected={isSelected}
              />
            </button>
          );
        })}
      </section>

      {/* Inline Botanical Parchment Note beside Selected Rose */}
      {selectedRose && (
        <aside
          key={selectedRose.id}
          className={`${styles.parchmentNote} ${
            selectedRose.xPercent > 55 ? styles.parchmentLeft : styles.parchmentRight
          }`}
          style={{
            left:
              selectedRose.xPercent > 55
                ? `clamp(12px, calc(${selectedRose.xPercent}% - 280px), calc(100vw - 320px))`
                : `clamp(12px, calc(${selectedRose.xPercent}% + 42px), calc(100vw - 320px))`,
            top: `clamp(72px, calc(${selectedRose.yPercent}% - 60px), calc(100vh - 260px))`,
          }}
          role="region"
          aria-label={selectedRose.title}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.parchmentHeader}>
            <span
              className={`${styles.roseEmblem} ${
                selectedRose.color === 'red'
                  ? styles.emblemRed
                  : selectedRose.color === 'mixed'
                  ? styles.emblemMixed
                  : styles.emblemWhite
              }`}
              aria-hidden="true"
            />
            <span className={styles.parchmentLabel}>
              {selectedRose.label || 'A LITTLE WISH FROM THIS ROSE'}
            </span>
          </div>
          <h2 className={styles.parchmentTitle}>{selectedRose.title}</h2>
          <p className={styles.parchmentBody}>{selectedRose.message}</p>
        </aside>
      )}

      {/* Permanent Teddy Guide — always visible in viewport */}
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
          label="Teddy bear in the Rose Garden"
        />
      </div>
    </div>
  );
}
