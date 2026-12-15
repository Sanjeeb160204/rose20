'use client';

import React from 'react';
import { TeddyDialogue } from '@/types';
import styles from './TeddyDialogueBubble.module.css';

interface TeddyDialogueBubbleProps {
  dialogue: TeddyDialogue | null;
  onDismiss: () => void;
  align?: 'left' | 'right' | 'center';
}

export function TeddyDialogueBubble({
  dialogue,
  onDismiss,
  align = 'center',
}: TeddyDialogueBubbleProps) {
  if (!dialogue) return null;

  return (
    <div
      className={`${styles.bubble} ${styles[align]} fx-blur`}
      role="status"
      aria-live="polite"
    >
      <p className={styles.text}>{dialogue.text}</p>
      <button
        type="button"
        onClick={onDismiss}
        className={styles.dismissBtn}
        aria-label="Dismiss teddy message"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}
