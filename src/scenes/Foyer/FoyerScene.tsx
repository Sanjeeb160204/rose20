'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HOUSE_ROOMS } from '@/config/rooms';
import { RoomMetadata } from '@/types';
import { useHouse } from '@/store/HouseContext';
import { HouseControls } from '@/components/navigation/HouseControls';
import { RoyalDoor } from '@/components/doors/RoyalDoor';
import { TeddyBear } from '@/components/teddy/TeddyBear';
import { TeddyDialogueBubble } from '@/components/dialogue/TeddyDialogueBubble';
import styles from './FoyerScene.module.css';

export function FoyerScene() {
  const {
    navigateToRoom,
    visitedRooms,
    qualityMode,
    prefersReducedMotion,
    teddyPose,
    setTeddyPose,
    teddyDialogue,
    sayDialogue,
    dismissDialogue,
  } = useHouse();

  const [openingDoorId, setOpeningDoorId] = useState<string | null>(null);
  const [teddyOffsetX, setTeddyOffsetX] = useState<number>(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const foyerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLElement>(null);

  const isLite = qualityMode === 'lite' || prefersReducedMotion;

  useEffect(() => {
    setTeddyPose('waving');
    sayDialogue(
      'Welcome inside! Six special doors wait for you here. Which room would you like to visit first?',
      5200
    );

    if (!isLite && gridRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.foyer-door-card',
          { opacity: 0, y: 18, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
          }
        );
      }, gridRef);
      return () => ctx.revert();
    }
  }, [isLite, sayDialogue, setTeddyPose]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isLite) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 10, y: ny * 6 });
  };

  const handleHoverDoor = (room: RoomMetadata | null, index: number) => {
    if (openingDoorId) return;
    if (!room) {
      setTeddyPose('idle');
      return;
    }
    setTeddyPose(index % 3 === 0 ? 'looking-around' : 'pointing-right');
  };

  const handleSelectDoor = (room: RoomMetadata, index: number) => {
    if (openingDoorId) return;
    setOpeningDoorId(room.id);

    const horizontalStep = (index % 3) * 28;
    setTeddyOffsetX(horizontalStep);
    setTeddyPose('walking');
    sayDialogue(`Let's step into ${room.title}!`, 2400);

    window.setTimeout(
      () => {
        setTeddyPose('pointing-right');
      },
      isLite ? 120 : 420
    );

    if (!isLite && foyerRef.current) {
      gsap.to(foyerRef.current, {
        scale: 1.04,
        duration: 1.1,
        ease: 'power2.inOut',
      });
    }

    window.setTimeout(
      () => {
        navigateToRoom(room.id, `Opening ${room.title}`);
      },
      isLite ? 380 : 1150
    );
  };

  return (
    <div ref={foyerRef} className={styles.scene} onMouseMove={handleMouseMove}>
      <HouseControls
        roomNumber="FOYER"
        roomTitle="The Grand Royal Hall"
        showReturnToFoyer={false}
      />

      {/* Architectural Backdrop: Chandelier, Sconces, Grand Staircase & Marble Floor */}
      <div
        className={styles.architecture}
        style={
          isLite
            ? undefined
            : {
                transform: `translate3d(${-parallax.x * 0.5}px, ${-parallax.y * 0.5}px, 0)`,
              }
        }
        aria-hidden="true"
      >
        <div className={`${styles.chandelier} ${!isLite ? styles.chandelierSway : ''}`}>
          <div className={styles.chandelierChain} />
          <div className={styles.chandelierGlow} />
          <div className={styles.chandelierRing} />
        </div>

        <div className={styles.wallSconceLeft} />
        <div className={styles.wallSconceRight} />

        <div className={styles.staircase}>
          <div className={styles.stairLanding} />
          <div className={styles.stairSteps} />
        </div>

        <div className={styles.marbleFloor} />
      </div>

      {/* Floating Ambient Golden Motes */}
      {!isLite && (
        <div className={styles.motesLayer} aria-hidden="true">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className={styles.mote}
              style={{
                left: `${14 + i * 7.8}%`,
                top: `${16 + ((i * 23) % 62)}%`,
                animationDelay: `${i * 0.6}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className={styles.contentWrap}>
        <div className={styles.headerBlock}>
          <p className={styles.kicker}>Choose any door in any order</p>
          <h1 className={styles.heading}>The Royal Foyer</h1>
        </div>

        <section
          ref={gridRef}
          className={styles.doorsGrid}
          aria-label="Six Mansion Doors"
        >
          {HOUSE_ROOMS.map((room, index) => (
            <RoyalDoor
              key={room.id}
              room={room}
              isOpen={openingDoorId === room.id}
              isVisited={visitedRooms.includes(room.id)}
              disabled={Boolean(openingDoorId)}
              onHover={(hovered) => handleHoverDoor(hovered, index)}
              onSelect={(selected) => handleSelectDoor(selected, index)}
            />
          ))}
        </section>

        {/* Permanent Teddy Guide — always visible in viewport */}
        <div
          className={styles.teddyStage}
          style={{
            transform: isLite ? undefined : `translateX(${teddyOffsetX}px)`,
          }}
        >
          <TeddyDialogueBubble
            dialogue={teddyDialogue}
            onDismiss={dismissDialogue}
            align="left"
          />
          <TeddyBear
            pose={teddyPose}
            size="md"
            lite={isLite}
            label="Teddy bear guiding you in the Royal Foyer"
          />
        </div>
      </div>
    </div>
  );
}
