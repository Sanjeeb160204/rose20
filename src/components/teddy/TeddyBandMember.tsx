'use client';

import React from 'react';
import { BandRole } from '@/content/bandManifest';
import styles from './TeddyBandMember.module.css';

interface TeddyBandMemberProps {
  role: Exclude<BandRole, 'vocalist'>;
  isPlaying?: boolean;
  lite?: boolean;
  label?: string;
}

/**
 * Supporting Teddy Band Member (Guitarist, Keyboardist, Drummer).
 * Shares the exact same plush fur palette, proportions, muzzle, and burgundy
 * satin bow as the lead `TeddyBear` component for seamless character consistency.
 */
export function TeddyBandMember({
  role,
  isPlaying = false,
  lite = false,
  label,
}: TeddyBandMemberProps) {
  const animClass =
    !lite && isPlaying
      ? role === 'drummer'
        ? styles.playingBounce
        : styles.playingSway
      : '';

  return (
    <div
      className={`${styles.bandMember} ${animClass}`}
      role="img"
      aria-label={label || `Teddy ${role}`}
      style={{ width: 'clamp(115px, 13vw, 175px)' }}
    >
      <svg
        viewBox="0 -10 220 280"
        className={styles.memberSvg}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="bandFurHead" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#B07D52" />
            <stop offset="55%" stopColor="#8A5A36" />
            <stop offset="100%" stopColor="#5C371E" />
          </radialGradient>
          <radialGradient id="bandFurBody" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#A67248" />
            <stop offset="60%" stopColor="#7F512E" />
            <stop offset="100%" stopColor="#523018" />
          </radialGradient>
          <radialGradient id="bandMuzzle" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ECCFB0" />
            <stop offset="70%" stopColor="#D5AD86" />
            <stop offset="100%" stopColor="#B58963" />
          </radialGradient>
          <radialGradient id="bandBelly" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#DFBC99" />
            <stop offset="100%" stopColor="#B98D67" />
          </radialGradient>
          <linearGradient id="bandBow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8C2643" />
            <stop offset="50%" stopColor="#641D31" />
            <stop offset="100%" stopColor="#3F101E" />
          </linearGradient>
          <linearGradient id="goldBrass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DDA0" />
            <stop offset="55%" stopColor="#C89B54" />
            <stop offset="100%" stopColor="#8E672B" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="110" cy="252" rx="68" ry="14" fill="rgba(5, 8, 18, 0.55)" />

        {/* Ears */}
        <circle cx="64" cy="40" r="24" fill="url(#bandFurHead)" />
        <circle cx="64" cy="42" r="13" fill="url(#bandMuzzle)" />
        <circle cx="156" cy="40" r="24" fill="url(#bandFurHead)" />
        <circle cx="156" cy="42" r="13" fill="url(#bandMuzzle)" />

        {/* Legs */}
        <ellipse cx="82" cy="226" rx="22" ry="26" fill="url(#bandFurBody)" />
        <ellipse cx="138" cy="226" rx="22" ry="26" fill="url(#bandFurBody)" />
        <ellipse cx="82" cy="236" rx="14" ry="10" fill="url(#bandMuzzle)" />
        <ellipse cx="138" cy="236" rx="14" ry="10" fill="url(#bandMuzzle)" />

        {/* Torso */}
        <ellipse cx="110" cy="176" rx="50" ry="56" fill="url(#bandFurBody)" />
        <ellipse cx="110" cy="180" rx="33" ry="40" fill="url(#bandBelly)" />

        {/* Head */}
        <ellipse cx="110" cy="82" rx="52" ry="48" fill="url(#bandFurHead)" />

        {/* Muzzle */}
        <ellipse cx="110" cy="96" rx="26" ry="20" fill="url(#bandMuzzle)" />
        {/* Nose */}
        <ellipse cx="110" cy="88" rx="9" ry="6.5" fill="#2A160B" />
        <ellipse cx="107" cy="86" rx="3" ry="1.8" fill="rgba(255,255,255,0.35)" />
        {/* Smile */}
        <path
          d="M 101 99 Q 110 107 119 99"
          fill="none"
          stroke="#3B2010"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <circle cx="88" cy="72" r="6.5" fill="#1C0F08" />
        <circle cx="86" cy="69.5" r="2.2" fill="#FFFFFF" />
        <circle cx="132" cy="72" r="6.5" fill="#1C0F08" />
        <circle cx="130" cy="69.5" r="2.2" fill="#FFFFFF" />

        {/* Burgundy Satin Bow */}
        <path d="M 110 132 L 86 120 L 86 144 Z" fill="url(#bandBow)" />
        <path d="M 110 132 L 134 120 L 134 144 Z" fill="url(#bandBow)" />
        <circle cx="110" cy="132" r="7" fill="#7D203B" />

        {/* Instrument-specific layers */}
        {role === 'guitarist' && (
          <g>
            {/* Left arm holding neck */}
            <ellipse
              cx="56"
              cy="152"
              rx="15"
              ry="26"
              transform="rotate(32 56 152)"
              fill="url(#bandFurBody)"
            />
            {/* Larger Royal Acoustic Guitar centered on torso */}
            <g transform="translate(110, 164) rotate(-16) scale(1.16) translate(-110, -174)">
              <rect x="34" y="167" width="76" height="11" rx="4" fill="#4A2511" />
              <ellipse cx="128" cy="174" rx="36" ry="29" fill="#7A1D34" stroke="#D9B066" strokeWidth="2.5" />
              <ellipse cx="104" cy="174" rx="25" ry="21" fill="#7A1D34" stroke="#D9B066" strokeWidth="2" />
              <circle cx="118" cy="174" r="10" fill="#2A0D14" stroke="#E6C78B" strokeWidth="1.5" />
              <rect x="138" y="166" width="7" height="16" rx="2" fill="#E6C78B" />
            </g>
            {/* Right strumming arm */}
            <g className={!lite && isPlaying ? styles.strumArm : ''}>
              <ellipse
                cx="154"
                cy="158"
                rx="15"
                ry="26"
                transform="rotate(-24 154 158)"
                fill="url(#bandFurBody)"
              />
            </g>
          </g>
        )}

        {role === 'keyboardist' && (
          <g>
            {/* Larger Grand Keyboard Stand & Body */}
            <rect x="6" y="158" width="208" height="32" rx="6" fill="#2E1119" stroke="#C89B54" strokeWidth="2.5" />
            <rect x="16" y="163" width="188" height="14" rx="2" fill="#FAF3E3" />
            {/* Black keys */}
            {[26, 42, 58, 78, 94, 114, 130, 146, 166, 182].map((kx) => (
              <rect key={kx} x={kx} y="163" width="7" height="8" rx="1" fill="#1C1418" />
            ))}
            <rect x="32" y="190" width="10" height="64" fill="#3C1A24" />
            <rect x="178" y="190" width="10" height="64" fill="#3C1A24" />

            {/* Paws on keys */}
            <g className={!lite && isPlaying ? styles.keyPawLeft : ''}>
              <ellipse cx="74" cy="154" rx="14" ry="18" transform="rotate(15 74 154)" fill="url(#bandFurBody)" />
            </g>
            <g className={!lite && isPlaying ? styles.keyPawRight : ''}>
              <ellipse cx="146" cy="154" rx="14" ry="18" transform="rotate(-15 146 154)" fill="url(#bandFurBody)" />
            </g>
          </g>
        )}

        {role === 'drummer' && (
          <g>
            {/* Cymbal on stand */}
            <line x1="192" y1="110" x2="192" y2="252" stroke="#C89B54" strokeWidth="4" />
            <ellipse cx="192" cy="110" rx="34" ry="8" fill="url(#goldBrass)" />
            {/* Larger Bass drum */}
            <circle cx="110" cy="208" r="46" fill="#5D1628" stroke="#D9B066" strokeWidth="4.5" />
            <circle cx="110" cy="208" r="32" fill="#F2E4C8" />
            <circle cx="110" cy="208" r="10" fill="#7A1D34" />
            {/* Side toms */}
            <rect x="28" y="164" width="44" height="30" rx="6" fill="#6E1B30" stroke="#D9B066" strokeWidth="2.5" />
            <rect x="148" y="164" width="40" height="28" rx="6" fill="#6E1B30" stroke="#D9B066" strokeWidth="2.5" />
            {/* Drumsticks & Paws */}
            <g className={!lite && isPlaying ? styles.drumStickLeft : ''}>
              <ellipse cx="72" cy="152" rx="13" ry="18" transform="rotate(25 72 152)" fill="url(#bandFurBody)" />
              <line x1="68" y1="154" x2="96" y2="180" stroke="#E8C988" strokeWidth="4" strokeLinecap="round" />
            </g>
            <g className={!lite && isPlaying ? styles.drumStickRight : ''}>
              <ellipse cx="148" cy="152" rx="13" ry="18" transform="rotate(-25 148 152)" fill="url(#bandFurBody)" />
              <line x1="152" y1="154" x2="124" y2="180" stroke="#E8C988" strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
