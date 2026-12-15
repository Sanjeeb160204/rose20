'use client';

import React, { useCallback, useEffect, useState } from 'react';
import styles from './PinKeypad.module.css';

interface PinKeypadProps {
  onSuccess: () => void;
}

const DIGIT_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

export function PinKeypad({ onSuccess }: PinKeypadProps) {
  const [digits, setDigits] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [shake, setShake] = useState(false);

  const submitPin = useCallback(
    async (pin: string) => {
      if (isVerifying) return;
      setIsVerifying(true);
      setErrorMessage('');

      try {
        const idempotencyKey =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

        const res = await fetch('/api/auth/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pin, idempotencyKey }),
        });

        const data = (await res.json()) as { ok?: boolean; error?: string };

        if (res.ok && data.ok) {
          onSuccess();
          return;
        }

        setErrorMessage(
          data.error || 'That is not quite the secret. Please try again.'
        );
        setShake(true);
        window.setTimeout(() => {
          setShake(false);
          setDigits('');
          setIsVerifying(false);
        }, 520);
      } catch {
        setErrorMessage('Could not reach the doorway lock. Please try again.');
        setIsVerifying(false);
      }
    },
    [isVerifying, onSuccess]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isVerifying) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        setDigits((prev) => {
          if (prev.length >= 8) return prev;
          const next = prev + e.key;
          if (next.length === 8) {
            void submitPin(next);
          }
          return next;
        });
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        setDigits((prev) => prev.slice(0, -1));
      } else if (e.key === 'Enter' && digits.length === 8) {
        e.preventDefault();
        void submitPin(digits);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [digits, isVerifying, submitPin]);

  const handleDigit = (d: string) => {
    if (isVerifying || digits.length >= 8) return;
    setErrorMessage('');
    const next = digits + d;
    setDigits(next);
    if (next.length === 8) {
      void submitPin(next);
    }
  };

  const handleClear = () => {
    if (isVerifying) return;
    setDigits('');
    setErrorMessage('');
  };

  const handleBackspace = () => {
    if (isVerifying || digits.length === 0) return;
    setDigits((prev) => prev.slice(0, -1));
    setErrorMessage('');
  };

  return (
    <section
      className={`${styles.card} ${shake ? styles.shake : ''} fx-blur`}
      aria-label="Doorway Secret Keypad"
    >
      <h2 className={styles.heading}>May I Have the Secret?</h2>
      <p className={styles.subtext}>Enter your CBSE 10th roll number</p>

      {/* Eight circular password indicators */}
      <div
        className={styles.indicators}
        role="status"
        aria-label={`${digits.length} of 8 numbers entered`}
      >
        {Array.from({ length: 8 }).map((_, idx) => {
          const filled = idx < digits.length;
          return (
            <span
              key={idx}
              className={`${styles.dot} ${filled ? styles.dotFilled : ''}`}
            />
          );
        })}
      </div>

      {errorMessage && (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      )}

      {isVerifying && !errorMessage && (
        <p className={styles.status}>Listening to the lock…</p>
      )}

      {/* On-screen keypad only */}
      <div className={styles.keypad}>
        {DIGIT_ROWS.map((row, rIdx) => (
          <div key={rIdx} className={styles.row}>
            {row.map((num) => (
              <button
                key={num}
                type="button"
                className={styles.keyBtn}
                onClick={() => handleDigit(num)}
                disabled={isVerifying}
                aria-label={`Digit ${num}`}
              >
                {num}
              </button>
            ))}
          </div>
        ))}

        <div className={styles.row}>
          <button
            type="button"
            className={`${styles.keyBtn} ${styles.actionBtn}`}
            onClick={handleClear}
            disabled={isVerifying}
            aria-label="Clear digits"
          >
            CLEAR
          </button>
          <button
            type="button"
            className={styles.keyBtn}
            onClick={() => handleDigit('0')}
            disabled={isVerifying}
            aria-label="Digit 0"
          >
            0
          </button>
          <button
            type="button"
            className={`${styles.keyBtn} ${styles.actionBtn}`}
            onClick={handleBackspace}
            disabled={isVerifying}
            aria-label="Backspace"
          >
            BACKSPACE
          </button>
        </div>
      </div>
    </section>
  );
}
