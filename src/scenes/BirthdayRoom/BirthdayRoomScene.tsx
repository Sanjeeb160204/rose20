'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BIRTHDAY_CONFIG } from '@/content/birthday';
import { getRoomMeta } from '@/config/rooms';
import { useHouse } from '@/store/HouseContext';
import { useSignedMedia } from '@/hooks/useSignedMedia';
import { HouseControls } from '@/components/navigation/HouseControls';
import { TeddyBear } from '@/components/teddy/TeddyBear';
import { TeddyDialogueBubble } from '@/components/dialogue/TeddyDialogueBubble';
import styles from './BirthdayRoomScene.module.css';

interface CelebrationPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  swayPhase: number;
  kind: 'red-petal' | 'white-petal' | 'gold-spark';
}

function RealisticChocolateCakeSvg({
  candlesBlown,
}: {
  candleCount?: number;
  candlesBlown: boolean;
  cakeCut: boolean;
}) {
  return (
    <svg
      viewBox="0 0 360 390"
      className={styles.cakeSvg}
      aria-label="3D Dark chocolate birthday cake with 20 candle and royal table"
    >
      <defs>
        <linearGradient id="chocBody" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1E0C07" />
          <stop offset="24%" stopColor="#562A1D" />
          <stop offset="48%" stopColor="#431F15" />
          <stop offset="80%" stopColor="#2A110B" />
          <stop offset="100%" stopColor="#140704" />
        </linearGradient>
        <linearGradient id="chocTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6A3727" />
          <stop offset="55%" stopColor="#4A2318" />
          <stop offset="100%" stopColor="#2B120C" />
        </linearGradient>
        <linearGradient id="ganache" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#240D08" />
          <stop offset="55%" stopColor="#160704" />
          <stop offset="100%" stopColor="#0D0402" />
        </linearGradient>
        <linearGradient id="goldStand" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7A5928" />
          <stop offset="28%" stopColor="#F7E0A3" />
          <stop offset="55%" stopColor="#D4AC60" />
          <stop offset="82%" stopColor="#9C7535" />
          <stop offset="100%" stopColor="#63461D" />
        </linearGradient>
        <linearGradient id="royalWood" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#24120B" />
          <stop offset="30%" stopColor="#4A2516" />
          <stop offset="70%" stopColor="#381A0F" />
          <stop offset="100%" stopColor="#1C0C07" />
        </linearGradient>
        <linearGradient id="royalCloth" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5E1122" />
          <stop offset="65%" stopColor="#420A16" />
          <stop offset="100%" stopColor="#26050C" />
        </linearGradient>
        <radialGradient id="candleGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 224, 140, 0.78)" />
          <stop offset="60%" stopColor="rgba(255, 178, 74, 0.22)" />
          <stop offset="100%" stopColor="rgba(255, 178, 74, 0)" />
        </radialGradient>
        <filter id="cakeShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="6"
            floodColor="#05060C"
            floodOpacity="0.65"
          />
        </filter>
      </defs>

      {/* Royal Banquet Table */}
      <g>
        {/* Tall ornate table legs */}
        <rect x="44" y="284" width="18" height="100" rx="3" fill="#23110A" stroke="#8F6B2E" strokeWidth="0.9" />
        <rect x="40" y="376" width="26" height="8" rx="2" fill="#8F6B2E" />
        <rect x="298" y="284" width="18" height="100" rx="3" fill="#23110A" stroke="#8F6B2E" strokeWidth="0.9" />
        <rect x="294" y="376" width="26" height="8" rx="2" fill="#8F6B2E" />
        <rect x="24" y="274" width="312" height="14" rx="3" fill="url(#royalWood)" stroke="#8F6B2E" strokeWidth="1" />
        {/* Tabletop surface with 3D perspective */}
        <ellipse cx="180" cy="272" rx="162" ry="22" fill="#3B1D12" stroke="#C9A25B" strokeWidth="1.4" />
        <ellipse cx="180" cy="270" rx="154" ry="18" fill="url(#royalWood)" />
        {/* Draped Royal Crimson & Gold Table Runner */}
        <path
          d="M112,262 Q180,256 248,262 L258,334 Q180,346 102,334 Z"
          fill="url(#royalCloth)"
          stroke="#D8B77A"
          strokeWidth="1.2"
        />
        <path d="M106,326 Q180,338 254,326" fill="none" stroke="#F0D290" strokeWidth="1.4" strokeDasharray="3 3" />
        {/* Soft cast shadow on table under pedestal */}
        <ellipse cx="180" cy="264" rx="78" ry="12" fill="rgba(5, 3, 2, 0.62)" />
      </g>

      {/* Ornate Gold Pedestal Stand */}
      <g filter="url(#cakeShadow)">
        <ellipse cx="180" cy="260" rx="68" ry="11" fill="url(#goldStand)" />
        <path d="M164,226 L196,226 L204,258 L156,258 Z" fill="url(#goldStand)" />
        <ellipse
          cx="180"
          cy="222"
          rx="124"
          ry="16"
          fill="url(#goldStand)"
          stroke="#FAE4AE"
          strokeWidth="1"
        />
        <ellipse cx="180" cy="220" rx="114" ry="12" fill="#2A1C16" opacity="0.52" />
      </g>

      {/* Bottom Tier (3D Rich Dark Chocolate Sponge + Glossy Ganache Drips) */}
      <g>
        <ellipse cx="180" cy="214" rx="98" ry="14" fill="#120604" />
        <path
          d="M82,158 L82,214 A98,14 0 0,0 278,214 L278,158 Z"
          fill="url(#chocBody)"
        />
        {/* 3D Left-front specular highlight */}
        <path d="M96,164 L96,210" stroke="rgba(255,220,190,0.12)" strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="180" cy="158" rx="98" ry="14" fill="url(#chocTop)" stroke="#6B3A2A" strokeWidth="0.6" />
        {/* Ganache top & drips */}
        <path
          d="M82,158 A98,14 0 0,0 278,158 L278,170 C269,183 263,172 256,170 C246,168 242,192 232,190 C222,188 220,172 208,172 C198,172 193,186 184,186 C174,186 170,172 159,173 C148,174 143,194 133,192 C123,190 120,171 108,172 C98,173 93,183 82,171 Z"
          fill="url(#ganache)"
        />
        {/* Cast shadow from top tier */}
        <ellipse cx="180" cy="157" rx="72" ry="10" fill="rgba(8, 3, 2, 0.55)" />
        {/* Piped Gold-Dusted Chocolate Rosettes at bottom rim */}
        {[102, 128, 154, 180, 206, 232, 258].map((rx, idx) => (
          <g key={idx} transform={`translate(${rx}, 216)`}>
            <circle cx="0" cy="0" r="6" fill="#4B251A" stroke="#D8B77A" strokeWidth="0.6" />
            <circle cx="-1" cy="-1" r="2.2" fill="#6D3929" />
          </g>
        ))}
      </g>

      {/* Top Tier (3D) */}
      <g>
        <path
          d="M114,104 L114,154 A66,10 0 0,0 246,154 L246,104 Z"
          fill="url(#chocBody)"
        />
        <path d="M126,109 L126,150" stroke="rgba(255,220,190,0.12)" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="180" cy="104" rx="66" ry="10" fill="url(#chocTop)" stroke="#6B3A2A" strokeWidth="0.6" />
        {/* Glossy Ganache Drips on Top Tier */}
        <path
          d="M114,104 A66,10 0 0,0 246,104 L246,115 C238,128 232,118 224,118 C215,118 212,136 203,134 C194,132 192,118 181,119 C170,120 166,134 158,133 C149,132 147,118 136,119 C127,120 123,128 114,116 Z"
          fill="url(#ganache)"
        />
        {/* Chocolate Curls & Gold Leaf Flakes on Top */}
        <ellipse cx="142" cy="103" rx="7" ry="3" fill="#2D130C" />
        <ellipse cx="216" cy="104" rx="7" ry="3" fill="#2D130C" />
        <circle cx="164" cy="106" r="2" fill="#E8C784" />
        <circle cx="196" cy="106" r="2" fill="#E8C784" />
      </g>

      {/* Fresh Red & Ivory-White Rosebuds Adorning the Tiers */}
      <g>
        {/* Left Red Rose */}
        <g transform="translate(126, 152)">
          <path d="M-8,4 Q-15,0 -13,-6 Q-4,-4 0,3 Z" fill="#2B4B34" />
          <circle cx="0" cy="0" r="8.5" fill="#7D1023" />
          <circle cx="-2" cy="-1" r="6" fill="#B51E37" />
          <path d="M-3,-2 C-4,-5 2,-6 4,-2 C5,2 -1,4 -2,1" fill="#E03853" />
        </g>
        {/* Center Ivory Rose */}
        <g transform="translate(180, 157)">
          <path d="M-11,4 Q-16,-1 -11,-6 Q-3,-3 0,4 Z" fill="#2B4B34" />
          <path d="M11,4 Q16,-1 11,-6 Q3,-3 0,4 Z" fill="#2B4B34" />
          <circle cx="0" cy="0" r="9.5" fill="#D9CBB9" />
          <circle cx="-1" cy="-1" r="6.8" fill="#F5F0E8" />
          <path d="M-3,-2 C-4,-5 2,-6 4,-2 C5,2 -1,4 -2,1" fill="#FFFFFF" />
        </g>
        {/* Right Red Rose */}
        <g transform="translate(234, 152)">
          <path d="M8,4 Q15,0 13,-6 Q4,-4 0,3 Z" fill="#2B4B34" />
          <circle cx="0" cy="0" r="8.5" fill="#7D1023" />
          <circle cx="2" cy="-1" r="6" fill="#B51E37" />
          <path d="M-3,-2 C-4,-5 2,-6 4,-2 C5,2 -1,4 -2,1" fill="#E03853" />
        </g>
      </g>

      {/* Cut slice is offered by Teddy Sanjeeb */}

      {/* Central "20" Numeral Candles (3D Gold-Trimmed & Burning) */}
      <g transform="translate(180, 98)">
        {/* "2" */}
        <g transform="translate(-14, 0)">
          {!candlesBlown && <circle cx="0" cy="-46" r="26" fill="url(#candleGlow)" />}
          {/* 3D extruded shadow */}
          <text
            x="2"
            y="-4"
            textAnchor="middle"
            fontSize="36"
            fontWeight="800"
            fontFamily="Georgia, serif"
            fill="#8A6528"
          >
            2
          </text>
          <text
            x="0"
            y="-6"
            textAnchor="middle"
            fontSize="36"
            fontWeight="800"
            fontFamily="Georgia, serif"
            fill="#FFF3D6"
            stroke="#D8B77A"
            strokeWidth="1.2"
          >
            2
          </text>
          <line x1="0" y1="-32" x2="0" y2="-37" stroke="#221512" strokeWidth="1.4" />
          {!candlesBlown ? (
            <g className={styles.svgFlame}>
              <path d="M0,-53 C4.5,-46 5.5,-39 0,-36 C-5.5,-39 -4.5,-46 0,-53 Z" fill="#FF9F2E" />
              <path d="M0,-50 C2.4,-45 2.8,-40 0,-38 C-2.8,-40 -2.4,-45 0,-50 Z" fill="#FFF8D6" />
            </g>
          ) : (
            <path
              d="M0,-38 Q-4,-48 2,-56 Q-2,-62 3,-68"
              fill="none"
              stroke="rgba(217,220,232,0.6)"
              strokeWidth="1.6"
              strokeLinecap="round"
              className={styles.smokePath}
            />
          )}
        </g>

        {/* "0" */}
        <g transform="translate(14, 0)">
          {!candlesBlown && <circle cx="0" cy="-46" r="26" fill="url(#candleGlow)" />}
          {/* 3D extruded shadow */}
          <text
            x="2"
            y="-4"
            textAnchor="middle"
            fontSize="36"
            fontWeight="800"
            fontFamily="Georgia, serif"
            fill="#8A6528"
          >
            0
          </text>
          <text
            x="0"
            y="-6"
            textAnchor="middle"
            fontSize="36"
            fontWeight="800"
            fontFamily="Georgia, serif"
            fill="#FFF3D6"
            stroke="#D8B77A"
            strokeWidth="1.2"
          >
            0
          </text>
          <line x1="0" y1="-32" x2="0" y2="-37" stroke="#221512" strokeWidth="1.4" />
          {!candlesBlown ? (
            <g className={styles.svgFlame}>
              <path d="M0,-53 C4.5,-46 5.5,-39 0,-36 C-5.5,-39 -4.5,-46 0,-53 Z" fill="#FF9F2E" />
              <path d="M0,-50 C2.4,-45 2.8,-40 0,-38 C-2.8,-40 -2.4,-45 0,-50 Z" fill="#FFF8D6" />
            </g>
          ) : (
            <path
              d="M0,-38 Q-4,-48 2,-56 Q-2,-62 3,-68"
              fill="none"
              stroke="rgba(217,220,232,0.6)"
              strokeWidth="1.6"
              strokeLinecap="round"
              className={styles.smokePath}
            />
          )}
        </g>
      </g>
    </svg>
  );
}

export function BirthdayRoomScene() {
  const room = getRoomMeta('birthday-room');
  const {
    qualityMode,
    prefersReducedMotion,
    teddyPose,
    setTeddyPose,
    teddyDialogue,
    sayDialogue,
    dismissDialogue,
    candlesBlown,
    setCandlesBlown,
    cakeCut,
    setCakeCut,
  } = useHouse();

  const [musicPlaying, setMusicPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume] = useState(0.55);

  const audioRef = useRef<HTMLAudioElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const chimeTimerRef = useRef<number | null>(null);
  const petalCanvasRef = useRef<HTMLCanvasElement>(null);

  const signedMusic = useSignedMedia(BIRTHDAY_CONFIG.musicMediaKey || undefined);
  const isLite = qualityMode === 'lite' || prefersReducedMotion;

  // Room starts in intimate candlelight until she blows the candles!
  const celebrationLightsOn = candlesBlown;

  useEffect(() => {
    setTeddyPose(
      cakeCut ? 'offering-cake' : candlesBlown ? 'celebrating' : 'pointing-right'
    );
    sayDialogue(
      cakeCut
        ? 'Here is the very first slice, just for you! Happy Birthday!'
        : candlesBlown
        ? 'Happy Birthday! Make sure to cut a slice of chocolate cake!'
        : room.teddyIntro,
      7000
    );
  }, [cakeCut, candlesBlown, room.teddyIntro, sayDialogue, setTeddyPose]);

  // Auto-play "आज तेरा दिन है" immediately when the Birthday Room opens
  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    audioEl.volume = muted ? 0 : volume;
    audioEl
      .play()
      .then(() => setMusicPlaying(true))
      .catch(() => setMusicPlaying(false));
  }, [muted, volume]);

  // Stop any audio when leaving the Birthday Room
  useEffect(() => {
    const audioEl = audioRef.current;
    return () => {
      if (audioEl) {
        audioEl.pause();
        audioEl.currentTime = 0;
      }
      if (chimeTimerRef.current) {
        window.clearInterval(chimeTimerRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [muted, volume]);

  // Shower of red & white rose petals + golden sparkles AFTER blowing the candles
  useEffect(() => {
    if (!candlesBlown || isLite) return;
    const canvas = petalCanvasRef.current;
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

    const total = qualityMode === 'high' ? 62 : 36;
    const particles: CelebrationPetal[] = Array.from({ length: total }, (_, idx) => {
      const roll = idx % 5;
      const kind: CelebrationPetal['kind'] =
        roll === 0 ? 'gold-spark' : roll % 2 === 1 ? 'red-petal' : 'white-petal';
      return {
        x: Math.random() * canvas.width,
        y: -Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.85,
        vy: 1.2 + Math.random() * 1.4,
        size: kind === 'gold-spark' ? 2.8 + Math.random() * 2 : 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.04,
        swayPhase: Math.random() * Math.PI * 2,
        kind,
      };
    });

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.swayPhase += 0.025;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.75;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > canvas.height + 24) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.kind === 'gold-spark') {
          ctx.fillStyle = 'rgba(246, 214, 138, 0.85)';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle =
            p.kind === 'red-petal'
              ? 'rgba(178, 30, 54, 0.88)'
              : 'rgba(247, 242, 234, 0.88)';
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.9,
            -p.size * 0.4,
            p.size * 0.8,
            p.size * 0.8,
            0,
            p.size
          );
          ctx.bezierCurveTo(
            -p.size * 0.8,
            p.size * 0.8,
            -p.size * 0.9,
            -p.size * 0.4,
            0,
            -p.size
          );
          ctx.fill();
        }
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [candlesBlown, isLite, qualityMode]);

  const stopChimeFallback = useCallback(() => {
    if (chimeTimerRef.current) {
      window.clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
    setMusicPlaying(false);
  }, []);

  const startMusic = useCallback(() => {
    if (signedMusic.url && audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
      audioRef.current
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = audioCtxRef.current ?? new AudioCtx();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const notes = [261.63, 261.63, 293.66, 261.63, 349.23, 329.63];
      let step = 0;

      const playNote = () => {
        if (!audioCtxRef.current || muted) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = notes[step % notes.length];
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          Math.max(0.01, volume * 0.12),
          ctx.currentTime + 0.04
        );
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
        step += 1;
      };

      playNote();
      if (chimeTimerRef.current) window.clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = window.setInterval(playNote, 720);
      setMusicPlaying(true);
    } catch {
      setMusicPlaying(false);
    }
  }, [muted, signedMusic.url, volume]);

  const handleBlowCandles = useCallback(() => {
    if (candlesBlown) return;
    setCandlesBlown(true);
    setTeddyPose('celebrating');
    startMusic();
    sayDialogue(
      'Happy Birthday!! Look at the lights and petals! Now cut the chocolate cake!',
      7000
    );
  }, [candlesBlown, sayDialogue, setCandlesBlown, setTeddyPose, startMusic]);

  useEffect(() => {
    if (signedMusic.url && !musicPlaying) {
      startMusic();
    }
  }, [signedMusic.url, musicPlaying, startMusic]);

  const handleCutCake = () => {
    if (cakeCut) return;
    setCakeCut(true);
    setTeddyPose('offering-cake');
    sayDialogue('Here is the very first slice, just for you! Happy Birthday!', 7000);
  };

  return (
    <div
      className={`${styles.scene} ${
        celebrationLightsOn ? styles.sceneCelebration : styles.sceneCandlelight
      }`}
    >
      <HouseControls
        roomNumber={room.number}
        roomTitle={room.title}
        showReturnToFoyer
        rightSlot={
          <div className={styles.headerAudioSlot}>
            <button
              type="button"
              className={styles.audioBtn}
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute music' : 'Mute music'}
            >
              {muted ? 'Unmute' : 'Mute'}
            </button>
          </div>
        }
      />

      <audio
        crossOrigin="anonymous"
        ref={audioRef}
        src="/api/media/redirect?key=songs/%E0%A4%86%E0%A4%9C%20%E0%A4%A4%E0%A5%87%E0%A4%B0%E0%A4%BE%20%E0%A4%A6%E0%A4%BF%E0%A4%A8%20%E0%A4%B9%E0%A5%88.mp3"
        autoPlay
        loop
        preload="auto"
      />

      {/* Full-room Flower Petal & Gold Sparkle Shower after blowing candles */}
      {candlesBlown && !isLite && (
        <canvas
          ref={petalCanvasRef}
          className={styles.petalCanvas}
          aria-hidden="true"
        />
      )}

      {/* Royal Salon Architecture: Drapes, Chandelier, Garlands, Table, Gifts & Balloons */}
      <div className={styles.decorLayer} aria-hidden="true">
        <div className={styles.drapeLeft} />
        <div className={styles.drapeRight} />

        {/* Crystal Chandelier */}
        <div className={styles.chandelierWrap}>
          <div className={styles.chandelierChain} />
          <div className={styles.chandelierCrown} />
          <div className={styles.chandelierHalo} />
        </div>

        {/* Curved Fairy-Light Garlands */}
        <svg className={styles.garlandSvg} viewBox="0 0 1200 140" preserveAspectRatio="none">
          <path
            d="M0,18 Q300,110 600,32 Q900,110 1200,18"
            fill="none"
            stroke="rgba(216, 183, 122, 0.45)"
            strokeWidth="2"
          />
          {[80, 190, 300, 410, 515, 685, 790, 900, 1010, 1120].map((bx, i) => {
            const t = bx / 600;
            const by =
              bx <= 600
                ? (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 110 + t * t * 32
                : (1 - (t - 1)) * (1 - (t - 1)) * 32 +
                  2 * (1 - (t - 1)) * (t - 1) * 110 +
                  (t - 1) * (t - 1) * 18;
            return (
              <circle
                key={i}
                cx={bx}
                cy={by}
                r={celebrationLightsOn ? 5.5 : 3}
                className={
                  celebrationLightsOn ? styles.bulbLit : styles.bulbDim
                }
                style={{ animationDelay: `${i * 0.16}s` }}
              />
            );
          })}
        </svg>

        {/* Celebratory Spotlights */}
        <div className={styles.spotlightLeft} />
        <div className={styles.spotlightRight} />

        {/* Glossy Helium Balloon Bouquets on Both Sides & Upper Corners */}
        <div className={`${styles.balloonCluster} ${styles.clusterLeft}`}>
          <div className={`${styles.glossBalloon} ${styles.balloonBurgundy}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonGold}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonIvory}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonRose}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonChampagne}`} />
        </div>
        <div className={`${styles.balloonCluster} ${styles.clusterRight}`}>
          <div className={`${styles.glossBalloon} ${styles.balloonIvory}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonBurgundy}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonGold}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonRose}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonChampagne}`} />
        </div>
        <div className={`${styles.balloonCluster} ${styles.clusterTopLeft}`}>
          <div className={`${styles.glossBalloon} ${styles.balloonGold}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonRose}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonIvory}`} />
        </div>
        <div className={`${styles.balloonCluster} ${styles.clusterTopRight}`}>
          <div className={`${styles.glossBalloon} ${styles.balloonBurgundy}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonChampagne}`} />
          <div className={`${styles.glossBalloon} ${styles.balloonGold}`} />
        </div>

        {/* Banquet Table Surface & Scattered Petals */}
        <div className={styles.banquetTable}>
          <div className={styles.tableRunner} />
          <span className={`${styles.tablePetal} ${styles.tp1}`} />
          <span className={`${styles.tablePetal} ${styles.tp2}`} />
          <span className={`${styles.tablePetal} ${styles.tp3}`} />
          <span className={`${styles.tablePetal} ${styles.tp4}`} />
        </div>

        {/* Left & Right Royal Rose Bouquets in Gold-Trimmed Vases */}
        {(['left', 'right'] as const).map((side) => (
          <div
            key={side}
            className={
              side === 'left' ? styles.bouquetLeft : styles.bouquetRight
            }
          >
            <svg viewBox="0 0 150 175" className={styles.bouquetSvg}>
              <defs>
                <linearGradient id={`urn-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#856330" />
                  <stop offset="40%" stopColor="#F5DC9F" />
                  <stop offset="100%" stopColor="#6D4E22" />
                </linearGradient>
              </defs>
              {/* Fern & Rose Foliage */}
              <path d="M75,112 Q35,85 20,58 Q48,68 75,105 Z" fill="#23422E" />
              <path d="M75,112 Q115,85 130,58 Q102,68 75,105 Z" fill="#23422E" />
              <path d="M75,108 Q50,62 42,32 Q66,52 75,100 Z" fill="#2E523A" />
              <path d="M75,108 Q100,62 108,32 Q84,52 75,100 Z" fill="#2E523A" />
              {/* Ornate Gold Urn Vase */}
              <path
                d="M52,110 L98,110 L90,152 L60,152 Z"
                fill={`url(#urn-${side})`}
              />
              <ellipse cx="75" cy="110" rx="25" ry="5" fill="#FAE4AE" />
              <rect x="55" y="152" width="40" height="8" rx="3" fill={`url(#urn-${side})`} />
              {/* Bouquet of Red & White Roses */}
              <g>
                <circle cx="48" cy="76" r="14" fill="#8D1529" />
                <circle cx="46" cy="74" r="9" fill="#C82742" />
                <circle cx="102" cy="76" r="14" fill="#DDD0BE" />
                <circle cx="100" cy="74" r="9" fill="#FFFFFF" />
                <circle cx="75" cy="54" r="16" fill="#9E2438" />
                <circle cx="73" cy="52" r="10.5" fill="#DF3752" />
                <circle cx="56" cy="58" r="13" fill="#E6DAC9" />
                <circle cx="55" cy="56" r="8.5" fill="#FFFFFF" />
                <circle cx="94" cy="58" r="13" fill="#7D1023" />
                <circle cx="92" cy="56" r="8.5" fill="#C42540" />
                <circle cx="75" cy="82" r="14" fill="#F5F0E8" />
                <circle cx="73" cy="80" r="9" fill="#FFFFFF" />
                {/* Baby's breath accents */}
                <circle cx="34" cy="64" r="2.4" fill="#FFFDF9" />
                <circle cx="116" cy="64" r="2.4" fill="#FFFDF9" />
                <circle cx="75" cy="34" r="2.6" fill="#FFFDF9" />
                <circle cx="62" cy="40" r="2" fill="#FFFDF9" />
                <circle cx="88" cy="40" r="2" fill="#FFFDF9" />
              </g>
            </svg>
          </div>
        ))}

        {/* Stacked Silk Gift Boxes on Both Left & Right of the Table */}
        <div className={styles.giftsLeft}>
          <div className={styles.giftBoxTall}>
            <span className={styles.giftBow} />
            <span className={styles.giftRibbonV} />
            <span className={styles.giftRibbonH} />
          </div>
          <div className={styles.giftBoxIvory}>
            <span className={styles.giftBow} />
            <span className={styles.giftRibbonV} />
            <span className={styles.giftRibbonH} />
          </div>
        </div>

        <div className={styles.giftsRight}>
          <div className={styles.giftBoxLarge}>
            <span className={styles.giftBow} />
            <span className={styles.giftRibbonV} />
            <span className={styles.giftRibbonH} />
          </div>
          <div className={styles.giftBoxSmall}>
            <span className={styles.giftBow} />
            <span className={styles.giftRibbonV} />
            <span className={styles.giftRibbonH} />
          </div>
          <div className={styles.giftBoxGreen}>
            <span className={styles.giftBow} />
            <span className={styles.giftRibbonV} />
            <span className={styles.giftRibbonH} />
          </div>
        </div>
      </div>

      {/* Central Cake Presentation */}
      <section className={styles.cakeStage} aria-label="Chocolate Birthday Cake">
        <p className={styles.wishPrompt}>
          {!candlesBlown
            ? BIRTHDAY_CONFIG.wishPrompt
            : cakeCut
            ? 'A slice of dark chocolate sweetness!'
            : 'The room is celebrating with you!'}
        </p>

        <RealisticChocolateCakeSvg
          candleCount={BIRTHDAY_CONFIG.candleCount}
          candlesBlown={candlesBlown}
          cakeCut={cakeCut}
        />

        <div className={styles.cakeActions}>
          {!candlesBlown ? (
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={handleBlowCandles}
            >
              Blow Out Candles
            </button>
          ) : (
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={handleCutCake}
              disabled={cakeCut}
            >
              {cakeCut ? 'Cake Cut ✦' : 'Cut the Cake'}
            </button>
          )}
        </div>
      </section>

      {/* Extra Dancing Teddies with Birthday Caps when Cake is Cut */}
      {cakeCut && (
        <div className={styles.dancingTeddies} aria-hidden="true">
          {[
            { pos: styles.dancingTeddyLeft1, fur: '#C89B6E', furDark: '#8B5E34', belly: '#F2DFC4', cap: '#9E2438' },
            { pos: styles.dancingTeddyLeft2, fur: '#E3C8A8', furDark: '#AE8B64', belly: '#FBF2E6', cap: '#C9A25B' },
            { pos: styles.dancingTeddyRight1, fur: '#B57C4C', furDark: '#7A4922', belly: '#E8CBA8', cap: '#9E2438' },
            { pos: styles.dancingTeddyRight2, fur: '#D4A574', furDark: '#946538', belly: '#F5E6D0', cap: '#C9A25B' },
          ].map((teddy, idx) => (
            <div key={idx} className={`${styles.dancingTeddy} ${teddy.pos}`}>
              <svg viewBox="0 0 100 128" className={styles.dancingTeddySvg}>
                <defs>
                  <radialGradient id={`furHead-${idx}`} cx="42%" cy="36%" r="65%">
                    <stop offset="0%" stopColor={teddy.belly} />
                    <stop offset="55%" stopColor={teddy.fur} />
                    <stop offset="100%" stopColor={teddy.furDark} />
                  </radialGradient>
                  <radialGradient id={`furBody-${idx}`} cx="40%" cy="30%" r="70%">
                    <stop offset="0%" stopColor={teddy.fur} />
                    <stop offset="100%" stopColor={teddy.furDark} />
                  </radialGradient>
                </defs>
                {/* Birthday Cap */}
                <polygon
                  points="50,3 31,34 69,34"
                  fill={teddy.cap}
                  stroke="#F5E6C8"
                  strokeWidth="1.4"
                />
                <circle cx="50" cy="5" r="4.5" fill="#FFF3D6" />
                <circle cx="44" cy="20" r="2.2" fill="#F5E6C8" />
                <circle cx="56" cy="25" r="2.2" fill="#F5E6C8" />
                {/* Ears */}
                <circle cx="29" cy="36" r="10.5" fill={`url(#furBody-${idx})`} />
                <circle cx="29" cy="36" r="5.5" fill={teddy.belly} />
                <circle cx="71" cy="36" r="10.5" fill={`url(#furBody-${idx})`} />
                <circle cx="71" cy="36" r="5.5" fill={teddy.belly} />
                {/* Head */}
                <circle cx="50" cy="50" r="22" fill={`url(#furHead-${idx})`} />
                {/* Snout */}
                <ellipse cx="50" cy="56" rx="10.5" ry="8" fill={teddy.belly} />
                {/* Glossy Eyes with Catchlights */}
                <circle cx="41" cy="45" r="3" fill="#1A0F0C" />
                <circle cx="40" cy="44" r="1" fill="#FFFFFF" />
                <circle cx="59" cy="45" r="3" fill="#1A0F0C" />
                <circle cx="58" cy="44" r="1" fill="#FFFFFF" />
                {/* 3D Nose & Smile */}
                <ellipse cx="50" cy="52.5" rx="4" ry="2.6" fill="#2A1610" />
                <ellipse cx="49" cy="51.8" rx="1.4" ry="0.7" fill="rgba(255,255,255,0.45)" />
                <path d="M50,55 L50,58 M46,58.5 Q50,62 54,58.5" fill="none" stroke="#2A1610" strokeWidth="1.5" strokeLinecap="round" />
                {/* Raised Dancing Arms */}
                <ellipse cx="21" cy="68" rx="7.5" ry="15" transform="rotate(-35 21 68)" fill={`url(#furBody-${idx})`} />
                <ellipse cx="14" cy="57" rx="4.5" ry="4" fill={teddy.belly} opacity="0.85" />
                <ellipse cx="79" cy="68" rx="7.5" ry="15" transform="rotate(35 79 68)" fill={`url(#furBody-${idx})`} />
                <ellipse cx="86" cy="57" rx="4.5" ry="4" fill={teddy.belly} opacity="0.85" />
                {/* Body */}
                <ellipse cx="50" cy="88" rx="20" ry="23" fill={`url(#furBody-${idx})`} />
                <ellipse cx="50" cy="89" rx="13" ry="16" fill={teddy.belly} />
                {/* Cute Bow Tie */}
                <polygon points="50,70 42,66 42,74" fill={teddy.cap} />
                <polygon points="50,70 58,66 58,74" fill={teddy.cap} />
                <circle cx="50" cy="70" r="2.2" fill="#F5E6C8" />
                {/* Legs with Paw Pads */}
                <ellipse cx="37" cy="113" rx="9" ry="11" fill={`url(#furBody-${idx})`} />
                <ellipse cx="37" cy="115" rx="5" ry="6" fill={teddy.belly} />
                <ellipse cx="63" cy="113" rx="9" ry="11" fill={`url(#furBody-${idx})`} />
                <ellipse cx="63" cy="115" rx="5" ry="6" fill={teddy.belly} />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* Permanent Teddy Guide — always visible in viewport */}
      <div className={`${styles.teddyAnchor} ${cakeCut ? styles.teddyNearCake : ''}`}>
        <TeddyDialogueBubble
          dialogue={teddyDialogue}
          onDismiss={dismissDialogue}
          align="left"
        />
        <div className={styles.teddyWrap}>
          <TeddyBear
            pose={teddyPose}
            size="md"
            lite={isLite}
            label="Teddy bear celebrating in the Birthday Room"
          />
        </div>
      </div>
    </div>
  );
}
