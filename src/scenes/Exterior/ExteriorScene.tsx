'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useHouse } from '@/store/HouseContext';
import { TeddyBear } from '@/components/teddy/TeddyBear';
import { TeddyDialogueBubble } from '@/components/dialogue/TeddyDialogueBubble';
import { PinKeypad } from '@/components/auth/PinKeypad';
import styles from './ExteriorScene.module.css';

export function ExteriorScene() {
  const {
    setAuthenticated,
    navigateToRoom,
    qualityMode,
    prefersReducedMotion,
    teddyPose,
    setTeddyPose,
    teddyDialogue,
    sayDialogue,
    dismissDialogue,
  } = useHouse();

  const [doorOpen, setDoorOpen] = useState(false);
  const [showKeypad, setShowKeypad] = useState(false);
  const [enteringFoyer, setEnteringFoyer] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const sceneRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const teddyWrapRef = useRef<HTMLDivElement>(null);

  const isLite = qualityMode === 'lite' || prefersReducedMotion;

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!isLite && cameraRef.current) {
        gsap.fromTo(
          cameraRef.current,
          { scale: 1.08, y: 12 },
          { scale: 1, y: 0, duration: 2.2, ease: 'power2.out' }
        );
      }

      const t1 = window.setTimeout(() => {
        setDoorOpen(true);
        setTeddyPose('opening-door');
      }, isLite ? 250 : 900);

      const t2 = window.setTimeout(() => {
        setTeddyPose('waving');
        sayDialogue(
          "Hello! I've been waiting for you. Welcome to this little house of surprises!"
        );
      }, isLite ? 500 : 1850);

      const t3 = window.setTimeout(() => {
        setTeddyPose('talking');
        sayDialogue('But before we enter, may I ask for a little secret?');
        setShowKeypad(true);
      }, isLite ? 900 : 4100);

      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
      };
    }, sceneRef);

    return () => ctx.revert();
  }, [isLite, sayDialogue, setTeddyPose]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isLite) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 14, y: ny * 8 });
  };

  const handlePinSuccess = () => {
    setAuthenticated(true);
    setShowKeypad(false);
    setEnteringFoyer(true);
    setTeddyPose('celebrating');
    sayDialogue("Yay! You're here. Come on, let me show you around!");

    if (!isLite && cameraRef.current) {
      gsap.to(cameraRef.current, {
        scale: 1.24,
        y: -18,
        duration: 1.5,
        ease: 'power2.inOut',
      });
    }

    window.setTimeout(
      () => {
        setTeddyPose('waving');
        navigateToRoom('foyer', 'Entering the Royal Foyer');
      },
      isLite ? 450 : 1650
    );
  };

  return (
    <main
      ref={sceneRef}
      className={styles.scene}
      onMouseMove={handleMouseMove}
      aria-label="Royal Mansion Exterior"
    >
      <div
        ref={cameraRef}
        className={styles.cameraLayer}
        style={
          isLite
            ? undefined
            : {
                transform: `translate3d(${-parallax.x}px, ${-parallax.y}px, 0)`,
              }
        }
      >
        {/* Palace Entrance Doorway Overlay */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '10%',
            transform: 'translateX(-50%)',
            zIndex: 4,
          }}
          aria-hidden="true"
        >
          <div className={styles.doorFrame}>
            <div className={styles.foyerGlow} />
            <div
              className={`${styles.doorPanel} ${styles.doorLeft} ${
                doorOpen ? styles.doorLeftOpen : ''
              }`}
            />
            <div
              className={`${styles.doorPanel} ${styles.doorRight} ${
                doorOpen ? styles.doorRightOpen : ''
              }`}
            />
          </div>
        </div>
      </div>

      {/* Interactive Foreground: Teddy + Dialogue + Password Keypad */}
      <div className={styles.interactiveStage}>
        <div
          ref={teddyWrapRef}
          className={`${styles.teddyContainer} ${
            enteringFoyer ? styles.teddyStepIn : ''
          }`}
        >
          <div className={styles.dialogueAnchor}>
            <TeddyDialogueBubble
              dialogue={teddyDialogue}
              onDismiss={dismissDialogue}
              align="center"
            />
          </div>
          <TeddyBear
            pose={teddyPose}
            size="lg"
            lite={isLite}
            label="Teddy bear welcoming you at the mansion entrance"
          />
        </div>

        {showKeypad && (
          <div className={styles.keypadAnchor}>
            <PinKeypad onSuccess={handlePinSuccess} />
          </div>
        )}
      </div>
    </main>
  );
}
