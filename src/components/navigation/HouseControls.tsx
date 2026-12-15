'use client';

import React from 'react';
import { useHouse } from '@/store/HouseContext';
import styles from './HouseControls.module.css';

interface HouseControlsProps {
  roomTitle?: string;
  roomNumber?: string;
  showReturnToFoyer?: boolean;
  rightSlot?: React.ReactNode;
}

export function HouseControls({
  showReturnToFoyer = false,
  rightSlot,
}: HouseControlsProps) {
  const { navigateToRoom } = useHouse();

  return (
    <header className={`${styles.bar} fx-blur`} aria-label="House navigation">
      <div className={styles.left}>
        {showReturnToFoyer && (
          <button
            type="button"
            className={styles.foyerBtn}
            onClick={() => navigateToRoom('foyer', 'Returning to the Royal Foyer')}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span>Return to Foyer</span>
          </button>
        )}
      </div>

      {!showReturnToFoyer && (
        <div className={styles.center}>
          <span className={styles.brandTitle}>Where the Moon Keeps Her Roses</span>
        </div>
      )}

      <div className={styles.right}>{rightSlot}</div>
    </header>
  );
}
