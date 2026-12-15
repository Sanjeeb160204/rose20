'use client';

import React from 'react';
import { RoomMetadata } from '@/types';
import styles from './RoyalDoor.module.css';

interface RoyalDoorProps {
  room: RoomMetadata;
  isOpen: boolean;
  isVisited: boolean;
  disabled: boolean;
  onSelect: (room: RoomMetadata) => void;
  onHover?: (room: RoomMetadata | null) => void;
}

function DoorMotifSvg({ motif }: { motif: RoomMetadata['doorMotif'] }) {
  switch (motif) {
    case 'roses':
      return (
        <svg viewBox="0 0 64 40" className={styles.motifSvg} aria-hidden="true">
          <path
            d="M8 26 Q32 10 56 26"
            fill="none"
            stroke="#344C3D"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="20" cy="20" r="6" fill="#9E2438" />
          <circle cx="32" cy="16" r="7" fill="#F5F0E8" />
          <circle cx="44" cy="20" r="6" fill="#9E2438" />
        </svg>
      );
    case 'gallery':
      return (
        <svg viewBox="0 0 64 40" className={styles.motifSvg} aria-hidden="true">
          <rect
            x="16"
            y="7"
            width="32"
            height="26"
            rx="2"
            fill="rgba(245,240,232,0.12)"
            stroke="#D8B77A"
            strokeWidth="2"
          />
          <rect
            x="20"
            y="11"
            width="24"
            height="18"
            fill="none"
            stroke="#F5F0E8"
            strokeWidth="1"
            opacity="0.7"
          />
          <path d="M22 27 L29 19 L35 24 L39 20 L42 27 Z" fill="#D8B77A" opacity="0.85" />
          <circle cx="26" cy="15" r="2" fill="#F5F0E8" />
        </svg>
      );
    case 'dance':
      return (
        <svg viewBox="0 0 64 40" className={styles.motifSvg} aria-hidden="true">
          <path d="M12 6 Q24 22 12 34 L12 6 Z" fill="#641D31" />
          <path d="M52 6 Q40 22 52 34 L52 6 Z" fill="#641D31" />
          <polygon points="32,8 22,34 42,34" fill="rgba(216,183,122,0.28)" />
          <circle cx="32" cy="10" r="3" fill="#D8B77A" />
        </svg>
      );
    case 'diary':
      return (
        <svg viewBox="0 0 64 40" className={styles.motifSvg} aria-hidden="true">
          <path
            d="M14 10 Q23 8 32 12 Q41 8 50 10 L50 32 Q41 29 32 33 Q23 29 14 32 Z"
            fill="rgba(245,240,232,0.9)"
            stroke="#D8B77A"
            strokeWidth="1.4"
          />
          <line x1="32" y1="12" x2="32" y2="33" stroke="#641D31" strokeWidth="1.4" />
          <path d="M40 24 L52 8" stroke="#D8B77A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'birthday':
      return (
        <svg viewBox="0 0 64 40" className={styles.motifSvg} aria-hidden="true">
          <circle cx="32" cy="21" r="11" fill="none" stroke="#D8B77A" strokeWidth="2" />
          <circle cx="24" cy="14" r="3.5" fill="#9E2438" />
          <circle cx="40" cy="14" r="3.5" fill="#F5F0E8" />
          <circle cx="32" cy="10" r="3.5" fill="#D8B77A" />
          <line x1="32" y1="18" x2="32" y2="25" stroke="#D8B77A" strokeWidth="2" />
        </svg>
      );
    case 'theatre':
      return (
        <svg viewBox="0 0 64 40" className={styles.motifSvg} aria-hidden="true">
          <rect
            x="14"
            y="9"
            width="36"
            height="22"
            rx="2"
            fill="rgba(217,220,232,0.18)"
            stroke="#D8B77A"
            strokeWidth="1.8"
          />
          <polygon points="29,15 29,25 38,20" fill="#D8B77A" />
        </svg>
      );
  }
}

export function RoyalDoor({
  room,
  isOpen,
  isVisited,
  disabled,
  onSelect,
  onHover,
}: RoyalDoorProps) {
  return (
    <button
      type="button"
      className={`foyer-door-card ${styles.doorCard} ${styles[room.doorMotif]}`}
      onClick={() => onSelect(room)}
      onMouseEnter={() => onHover?.(room)}
      onMouseLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(room)}
      onBlur={() => onHover?.(null)}
      disabled={disabled}
      aria-label={`Enter ${room.title}`}
    >
      <div className={styles.doorArch}>
        {isVisited && <span className={styles.visitedTag}>Visited</span>}

        <div className={styles.doorFrame}>
          <div className={styles.innerGlow} />
          <div className={`${styles.doorLeaf} ${isOpen ? styles.doorLeafOpen : ''}`}>
            <div className={styles.motifWrap}>
              <DoorMotifSvg motif={room.doorMotif} />
            </div>
            <div className={styles.panelTop} />
            <div className={styles.panelBottom} />
            <div className={styles.brassHandle} />
          </div>
        </div>
      </div>

      <div className={styles.plaque}>
        <h3 className={styles.title}>{room.title}</h3>
      </div>
    </button>
  );
}
