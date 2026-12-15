'use client';

import React from 'react';
import { TeddyPose } from '@/types';
import styles from './TeddyBear.module.css';

interface TeddyBearProps {
  pose: TeddyPose;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  lite?: boolean;
  label?: string;
}

/**
 * Consistent, multi-layered plush brown teddy bear with burgundy satin bow.
 * Maintains identical proportions, fur palette, and lighting across all scenes
 * and supports all 12 required character poses.
 */
export function TeddyBear({
  pose,
  size = 'md',
  className = '',
  lite = false,
  label = 'Teddy bear guide',
}: TeddyBearProps) {
  const isSitting = pose === 'sitting';
  const isWalking = pose === 'walking';
  const isWaving = pose === 'waving' || pose === 'farewell';
  const isPointingLeft = pose === 'pointing-left';
  const isPointingRight = pose === 'pointing-right';
  const isClapping = pose === 'clapping';
  const isCelebrating = pose === 'celebrating';
  const isOfferingCake = pose === 'offering-cake';
  const isOpeningDoor = pose === 'opening-door';
  const isTalking = pose === 'talking';
  const isLooking = pose === 'looking-around';

  const sizeClass =
    size === 'sm' ? styles.sizeSm : size === 'lg' ? styles.sizeLg : styles.sizeMd;

  const poseClass = [
    styles.teddyRoot,
    sizeClass,
    !lite && isWalking ? styles.animWalk : '',
    !lite && isCelebrating ? styles.animCelebrate : '',
    !lite && (pose === 'idle' || isSitting) ? styles.animIdle : '',
    !lite && isLooking ? styles.animLook : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={poseClass}
      role="img"
      aria-label={label}
      data-pose={pose}
    >
      <svg
        viewBox="0 -20 220 290"
        className={styles.teddySvg}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Soft warm plush fur gradients */}
          <radialGradient id="teddyFurHead" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#B07D52" />
            <stop offset="55%" stopColor="#8A5A36" />
            <stop offset="100%" stopColor="#5C371E" />
          </radialGradient>
          <radialGradient id="teddyFurBody" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#A67248" />
            <stop offset="60%" stopColor="#7F512E" />
            <stop offset="100%" stopColor="#523018" />
          </radialGradient>
          <radialGradient id="teddyMuzzle" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ECCFB0" />
            <stop offset="70%" stopColor="#D5AD86" />
            <stop offset="100%" stopColor="#B58963" />
          </radialGradient>
          <radialGradient id="teddyBelly" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#DFBC99" />
            <stop offset="100%" stopColor="#B98D67" />
          </radialGradient>
          <linearGradient id="burgundyBow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8C2643" />
            <stop offset="50%" stopColor="#641D31" />
            <stop offset="100%" stopColor="#3F101E" />
          </linearGradient>
          <linearGradient id="birthdayCapGrad" x1="20%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#A63250" />
            <stop offset="55%" stopColor="#641D31" />
            <stop offset="100%" stopColor="#3B0E1B" />
          </linearGradient>
          <radialGradient id="capPomPom" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF4D6" />
            <stop offset="55%" stopColor="#E6C78B" />
            <stop offset="100%" stopColor="#B89149" />
          </radialGradient>
          <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(5, 8, 18, 0.65)" />
            <stop offset="100%" stopColor="rgba(5, 8, 18, 0)" />
          </radialGradient>
          <filter id="plushSoftShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="5"
              floodColor="#060913"
              floodOpacity="0.48"
            />
          </filter>
        </defs>

        {/* Ground contact shadow */}
        <ellipse
          cx="110"
          cy={isSitting ? 242 : 254}
          rx={isSitting ? 62 : 52}
          ry="12"
          fill="url(#floorShadow)"
        />

        {/* Legs */}
        {isSitting ? (
          <g filter="url(#plushSoftShadow)">
            {/* Left seated leg */}
            <ellipse
              cx="74"
              cy="224"
              rx="24"
              ry="18"
              transform="rotate(-18 74 224)"
              fill="url(#teddyFurBody)"
            />
            <ellipse
              cx="67"
              cy="226"
              rx="13"
              ry="10"
              transform="rotate(-18 67 226)"
              fill="url(#teddyMuzzle)"
            />
            {/* Right seated leg */}
            <ellipse
              cx="146"
              cy="224"
              rx="24"
              ry="18"
              transform="rotate(18 146 224)"
              fill="url(#teddyFurBody)"
            />
            <ellipse
              cx="153"
              cy="226"
              rx="13"
              ry="10"
              transform="rotate(18 153 226)"
              fill="url(#teddyMuzzle)"
            />
          </g>
        ) : (
          <g filter="url(#plushSoftShadow)">
            <g className={!lite && isWalking ? styles.legLeftWalk : ''}>
              <rect
                x="74"
                y="196"
                width="28"
                height="48"
                rx="14"
                fill="url(#teddyFurBody)"
              />
              <ellipse cx="88" cy="242" rx="16" ry="11" fill="url(#teddyFurBody)" />
              <ellipse cx="88" cy="244" rx="10" ry="6" fill="url(#teddyMuzzle)" />
            </g>
            <g className={!lite && isWalking ? styles.legRightWalk : ''}>
              <rect
                x="118"
                y="196"
                width="28"
                height="48"
                rx="14"
                fill="url(#teddyFurBody)"
              />
              <ellipse cx="132" cy="242" rx="16" ry="11" fill="url(#teddyFurBody)" />
              <ellipse cx="132" cy="244" rx="10" ry="6" fill="url(#teddyMuzzle)" />
            </g>
          </g>
        )}

        {/* Torso */}
        <g filter="url(#plushSoftShadow)">
          <ellipse
            cx="110"
            cy={isSitting ? 182 : 172}
            rx="46"
            ry="52"
            fill="url(#teddyFurBody)"
          />
          <ellipse
            cx="110"
            cy={isSitting ? 185 : 176}
            rx="28"
            ry="34"
            fill="url(#teddyBelly)"
            opacity="0.92"
          />
          {/* Stitched Name Patch: Sanjeeb */}
          <g transform={`translate(110, ${isSitting ? 186 : 177})`}>
            <rect
              x="-30"
              y="-10"
              width="60"
              height="20"
              rx="6"
              fill="#F5F0E8"
              fillOpacity="0.92"
              stroke="#B58963"
              strokeWidth="1.2"
            />
            <rect
              x="-27.5"
              y="-7.5"
              width="55"
              height="15"
              rx="4"
              fill="none"
              stroke="#D8B77A"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#4E1324"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="Georgia, 'Times New Roman', serif"
              letterSpacing="0.4"
            >
              Sanjeeb
            </text>
          </g>
        </g>

        {/* Left Arm */}
        <g
          className={
            !lite && isWaving
              ? styles.armWave
              : !lite && isClapping
              ? styles.armClapLeft
              : !lite && isWalking
              ? styles.armWalkLeft
              : ''
          }
          style={{ transformOrigin: '72px 146px' }}
        >
          <g
            transform={
              isPointingLeft
                ? 'rotate(58 72 146)'
                : isCelebrating
                ? 'rotate(128 72 146)'
                : isOpeningDoor
                ? 'rotate(44 72 146)'
                : isWaving
                ? 'rotate(118 72 146)'
                : isClapping
                ? 'rotate(-36 72 146)'
                : 'rotate(14 72 146)'
            }
          >
            <rect
              x="48"
              y="138"
              width="24"
              height="52"
              rx="12"
              fill="url(#teddyFurBody)"
            />
            <circle cx="60" cy="186" r="10" fill="url(#teddyMuzzle)" opacity="0.88" />
          </g>
        </g>

        {/* Right Arm */}
        <g
          className={
            !lite && isClapping
              ? styles.armClapRight
              : !lite && isWalking
              ? styles.armWalkRight
              : ''
          }
          style={{ transformOrigin: '148px 146px' }}
        >
          <g
            transform={
              isPointingRight
                ? 'rotate(-62 148 146)'
                : isOfferingCake
                ? 'rotate(-48 148 146)'
                : isCelebrating
                ? 'rotate(-128 148 146)'
                : isClapping
                ? 'rotate(36 148 146)'
                : 'rotate(-14 148 146)'
            }
          >
            <rect
              x="148"
              y="138"
              width="24"
              height="52"
              rx="12"
              fill="url(#teddyFurBody)"
            />
            <circle cx="160" cy="186" r="10" fill="url(#teddyMuzzle)" opacity="0.88" />
          </g>
        </g>

        {/* Porcelain Plate with Dark Chocolate Cake Slice offered toward viewer */}
        {isOfferingCake && (
          <g transform="translate(174, 154)" filter="url(#plushSoftShadow)">
            <ellipse
              cx="0"
              cy="20"
              rx="28"
              ry="7.5"
              fill="#F5F0E8"
              stroke="#D8B77A"
              strokeWidth="1.2"
            />
            <polygon points="-15,17 17,17 8,-5 -15,1" fill="#3B1A11" />
            <polygon points="-15,8 12,8 10,5 -15,5" fill="#180805" />
            <polygon points="-15,13 15,13 14,10 -15,10" fill="#180805" />
            <polygon points="-15,1 8,-5 1,-9 -15,-3" fill="#1C0906" />
            <circle cx="-4" cy="-5" r="3.4" fill="#9E2438" />
          </g>
        )}

        {/* Burgundy Satin Bow */}
        <g transform={`translate(110, ${isSitting ? 137 : 128})`}>
          <path
            d="M -2,-2 C -18,-14 -30,-10 -28,2 C -26,12 -14,12 -2,3 Z"
            fill="url(#burgundyBow)"
            stroke="#D8B77A"
            strokeWidth="0.8"
          />
          <path
            d="M 2,-2 C 18,-14 30,-10 28,2 C 26,12 14,12 2,3 Z"
            fill="url(#burgundyBow)"
            stroke="#D8B77A"
            strokeWidth="0.8"
          />
          <path d="M -5,4 L -12,20 L -2,16 Z" fill="#4E1324" />
          <path d="M 5,4 L 12,20 L 2,16 Z" fill="#4E1324" />
          <circle
            cx="0"
            cy="1"
            r="6"
            fill="#641D31"
            stroke="#D8B77A"
            strokeWidth="1"
          />
        </g>

        {/* Head */}
        <g
          className={!lite && isTalking ? styles.headTalk : ''}
          transform={`translate(0, ${isSitting ? 8 : 0})`}
          filter="url(#plushSoftShadow)"
        >
          {/* Ears */}
          <circle cx="66" cy="46" r="20" fill="url(#teddyFurHead)" />
          <circle cx="66" cy="46" r="11" fill="url(#teddyMuzzle)" />
          <circle cx="154" cy="46" r="20" fill="url(#teddyFurHead)" />
          <circle cx="154" cy="46" r="11" fill="url(#teddyMuzzle)" />

          {/* Main Head */}
          <ellipse cx="110" cy="80" rx="52" ry="47" fill="url(#teddyFurHead)" />

          {/* Soft stitched seam on forehead */}
          <path
            d="M 110 35 L 110 56"
            stroke="#54321A"
            strokeWidth="1"
            strokeDasharray="2 3"
            opacity="0.45"
          />

          {/* Muzzle */}
          <ellipse cx="110" cy="94" rx="24" ry="18" fill="url(#teddyMuzzle)" />

          {/* Glossy Eyes with Catchlights */}
          <g className={!lite ? styles.eyesBlink : ''}>
            <circle cx="88" cy="74" r="6.2" fill="#17100E" />
            <circle cx="86" cy="71.8" r="2.1" fill="#FFFDF9" />
            <circle cx="90" cy="75.5" r="0.9" fill="#FFFDF9" opacity="0.7" />

            <circle cx="132" cy="74" r="6.2" fill="#17100E" />
            <circle cx="130" cy="71.8" r="2.1" fill="#FFFDF9" />
            <circle cx="134" cy="75.5" r="0.9" fill="#FFFDF9" opacity="0.7" />
          </g>

          {/* Soft Eyebrows */}
          <path
            d="M 80 63 Q 88 59 95 63"
            fill="none"
            stroke="#4A2B16"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 125 63 Q 132 59 140 63"
            fill="none"
            stroke="#4A2B16"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Velvety Nose */}
          <path
            d="M 102 88 Q 110 83 118 88 Q 116 96 110 97 Q 104 96 102 88 Z"
            fill="#2B1914"
          />
          <ellipse cx="108" cy="88" rx="3.2" ry="1.4" fill="#6F4C42" opacity="0.55" />

          {/* Friendly Smile */}
          {isTalking ? (
            <ellipse cx="110" cy="104" rx="6" ry="4.5" fill="#4B2027" />
          ) : (
            <path
              d="M 110 97 L 110 102 M 101 102 Q 110 108 119 102"
              fill="none"
              stroke="#3B2118"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          )}

          {/* Subtle Warm Cheek Blush */}
          <ellipse cx="75" cy="90" rx="7.5" ry="4.2" fill="#9E2438" opacity="0.22" />
          <ellipse cx="145" cy="90" rx="7.5" ry="4.2" fill="#9E2438" opacity="0.22" />

          {/* Birthday Cone Cap */}
          <g>
            <path
              d="M 85 40 L 110 -12 L 135 40 Q 110 47 85 40 Z"
              fill="url(#birthdayCapGrad)"
              stroke="#D8B77A"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Decorative gold stripes & dots on cone */}
            <path
              d="M 96 18 Q 110 22 124 18"
              fill="none"
              stroke="#D8B77A"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M 103 4 Q 110 7 117 4"
              fill="none"
              stroke="#F5F0E8"
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity="0.75"
            />
            <circle cx="101" cy="29" r="2.2" fill="#F5F0E8" opacity="0.88" />
            <circle cx="112" cy="31" r="2.2" fill="#D8B77A" opacity="0.92" />
            <circle cx="122" cy="28" r="2.2" fill="#F5F0E8" opacity="0.88" />
            <circle cx="109" cy="12" r="1.9" fill="#D8B77A" opacity="0.9" />
            {/* Gold trim along cap brim */}
            <path
              d="M 84 40 Q 110 47 136 40"
              fill="none"
              stroke="#E6C78B"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Fluffy Pom-Pom at cone tip */}
            <circle
              cx="110"
              cy="-13"
              r="6.2"
              fill="url(#capPomPom)"
              stroke="#D8B77A"
              strokeWidth="0.8"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
