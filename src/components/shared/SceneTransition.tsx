'use client';

import React from 'react';
import { useHouse } from '@/store/HouseContext';
import styles from './SceneTransition.module.css';

export function SceneTransition() {
  const { isTransitioning, transitionLabel } = useHouse();

  return (
    <div
      className={`${styles.overlay} ${isTransitioning ? styles.active : ''}`}
      aria-hidden={!isTransitioning}
    >
      <div className={styles.inner}>
        <div className={styles.crest} aria-hidden="true">
          ✦
        </div>
        {transitionLabel && <p className={styles.label}>{transitionLabel}</p>}
      </div>
    </div>
  );
}
