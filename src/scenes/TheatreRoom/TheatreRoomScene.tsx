'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getRoomMeta } from '@/config/rooms';
import { useHouse } from '@/store/HouseContext';
import { HouseControls } from '@/components/navigation/HouseControls';
import { TeddyBear } from '@/components/teddy/TeddyBear';
import { TeddyDialogueBubble } from '@/components/dialogue/TeddyDialogueBubble';
import styles from './TheatreRoomScene.module.css';

type SequenceStage = 'intro' | 'first' | 'transition' | 'second' | 'complete';

const VIDEOS = {
  first: {
    src: '/api/media/redirect?key=videos/1st.mp4',
    label: 'Your First Message ❤️',
  },
  second: {
    src: '/api/media/redirect?key=videos/2nd.mp4',
    label: 'Your Second Message 🤍',
  },
} as const;

function NormalTeddy({
  furColor = '#c98e5b',
  idSuffix = '1',
}: {
  furColor?: string;
  idSuffix?: string;
}) {
  const gradId = `teddyFur-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 130 155"
      className={styles.normalTeddySvg}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#e5b485" />
          <stop offset="60%" stopColor={furColor} />
          <stop offset="100%" stopColor="#8c5830" />
        </radialGradient>
      </defs>

      {/* Top-angled plush bear ears */}
      <circle cx="38" cy="24" r="13" fill={`url(#${gradId})`} />
      <circle cx="92" cy="24" r="13" fill={`url(#${gradId})`} />
      <circle cx="38" cy="25" r="7" fill="#ebd0b3" />
      <circle cx="92" cy="25" r="7" fill="#ebd0b3" />

      {/* Chubby plush arms raised up to hold the banner */}
      <path
        d="M36 74 C22 58 20 34 28 16"
        stroke={`url(#${gradId})`}
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M94 74 C108 58 110 34 102 16"
        stroke={`url(#${gradId})`}
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      {/* Soft paws */}
      <circle cx="28" cy="15" r="9.5" fill="#ebd0b3" />
      <circle cx="102" cy="15" r="9.5" fill="#ebd0b3" />

      {/* Chubby plush body */}
      <ellipse cx="65" cy="92" rx="31" ry="30" fill={`url(#${gradId})`} />
      <ellipse cx="65" cy="94" rx="19" ry="20" fill="#f0d7bc" />

      {/* Plush bear head */}
      <ellipse cx="65" cy="48" rx="29" ry="26" fill={`url(#${gradId})`} />

      {/* Soft muzzle */}
      <ellipse cx="65" cy="54" rx="13" ry="10.5" fill="#f4dfc6" />
      {/* Bear nose with shine */}
      <ellipse cx="65" cy="50" rx="5.5" ry="3.8" fill="#3b2114" />
      <ellipse cx="63.5" cy="48.8" rx="1.8" ry="1" fill="#7a5340" />

      {/* Glossy bear eyes with catchlights */}
      <circle cx="52" cy="43" r="3.8" fill="#1e100a" />
      <circle cx="78" cy="43" r="3.8" fill="#1e100a" />
      <circle cx="50.8" cy="41.6" r="1.3" fill="#ffffff" />
      <circle cx="76.8" cy="41.6" r="1.3" fill="#ffffff" />

      {/* Rosy cheeks */}
      <ellipse cx="45" cy="51" rx="4.5" ry="2.6" fill="#e69a8d" opacity="0.45" />
      <ellipse cx="85" cy="51" rx="4.5" ry="2.6" fill="#e69a8d" opacity="0.45" />

      {/* Gentle stitched bear mouth */}
      <path
        d="M65 54 L65 57 M59 57 Q65 62 71 57"
        stroke="#4a2a1a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Chubby standing legs and feet */}
      <rect x="34" y="108" width="22" height="30" rx="11" fill={`url(#${gradId})`} />
      <rect x="74" y="108" width="22" height="30" rx="11" fill={`url(#${gradId})`} />
      <ellipse cx="45" cy="140" rx="14" ry="9.5" fill={`url(#${gradId})`} />
      <ellipse cx="85" cy="140" rx="14" ry="9.5" fill={`url(#${gradId})`} />
      <ellipse cx="45" cy="140" rx="8.5" ry="5.5" fill="#ebd0b3" />
      <ellipse cx="85" cy="140" rx="8.5" ry="5.5" fill="#ebd0b3" />
    </svg>
  );
}

const APOLOGY_BANNERS = [
  {
    id: 'teddy-1',
    furColor: '#c99363',
    message: 'His intentions were never to hurt you.',
    delay: '0.2s',
  },
  {
    id: 'teddy-2',
    furColor: '#b88254',
    message:
      "You were his first and last. He made mistakes, sometimes simply because he didn't know how to express himself.",
    delay: '0.6s',
    wide: true,
  },
  {
    id: 'teddy-3',
    furColor: '#d19e70',
    message: "He isn't asking you to come back or even to talk.",
    delay: '1.0s',
  },
  {
    id: 'teddy-4',
    furColor: '#bf895b',
    message: "He only hopes you'll forgive him for the mistakes he made.",
    delay: '1.4s',
  },
] as const;

const DUST_PARTICLES = [
  { left: '14%', top: '28%', delay: '0s', duration: '6.5s', size: 3 },
  { left: '26%', top: '52%', delay: '1.1s', duration: '7.2s', size: 2 },
  { left: '38%', top: '34%', delay: '2.3s', duration: '5.8s', size: 3 },
  { left: '49%', top: '64%', delay: '0.6s', duration: '8.0s', size: 2 },
  { left: '58%', top: '40%', delay: '1.8s', duration: '6.2s', size: 3 },
  { left: '68%', top: '56%', delay: '2.9s', duration: '7.5s', size: 2 },
  { left: '78%', top: '32%', delay: '0.9s', duration: '6.9s', size: 3 },
  { left: '86%', top: '48%', delay: '1.5s', duration: '7.8s', size: 2 },
];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function TheatreRoomScene() {
  const room = getRoomMeta('theatre-room');
  const {
    navigateToRoom,
    qualityMode,
    prefersReducedMotion,
    teddyPose,
    setTeddyPose,
    teddyDialogue,
    sayDialogue,
    dismissDialogue,
  } = useHouse();

  const [stage, setStage] = useState<SequenceStage>('intro');
  const [activeVideo, setActiveVideo] = useState<'first' | 'second'>('first');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1.5); // 150% default boost via Web Audio GainNode
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [firstCompleted, setFirstCompleted] = useState(false);
  const [letterStage, setLetterStage] = useState<'closed' | 'opening' | 'revealed'>('closed');
  const [cardStage, setCardStage] = useState<'closed' | 'opening' | 'revealed'>('closed');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const connectedVideoRef = useRef<HTMLVideoElement | null>(null);
  const letterTimerRef = useRef<number | null>(null);
  const cardTimerRef = useRef<number | null>(null);
  const isLite = qualityMode === 'lite' || prefersReducedMotion;

  useEffect(() => {
    return () => {
      if (letterTimerRef.current) window.clearTimeout(letterTimerRef.current);
      if (cardTimerRef.current) window.clearTimeout(cardTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (letterStage === 'closed' && cardStage === 'closed') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (letterTimerRef.current) window.clearTimeout(letterTimerRef.current);
        if (cardTimerRef.current) window.clearTimeout(cardTimerRef.current);
        setLetterStage('closed');
        setCardStage('closed');
        setTeddyPose('idle');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [letterStage, cardStage, setTeddyPose]);

  const handleOpenRoyalEnvelope = () => {
    if (letterTimerRef.current) window.clearTimeout(letterTimerRef.current);
    setTeddyPose('celebrating');
    sayDialogue('A letter, sealed with all my heart…', 4500);
    if (isLite) {
      setLetterStage('revealed');
      return;
    }
    setLetterStage('opening');
    letterTimerRef.current = window.setTimeout(() => {
      setLetterStage('revealed');
    }, 1050);
  };

  const handleCloseRoyalLetter = () => {
    if (letterTimerRef.current) window.clearTimeout(letterTimerRef.current);
    setLetterStage('closed');
    setTeddyPose('idle');
  };

  const handleOpenRoyalCard = () => {
    if (cardTimerRef.current) window.clearTimeout(cardTimerRef.current);
    setLetterStage('closed');
    setTeddyPose('celebrating');
    sayDialogue('A keepsake card, just for you…', 4500);
    if (isLite) {
      setCardStage('revealed');
      return;
    }
    setCardStage('opening');
    cardTimerRef.current = window.setTimeout(() => {
      setCardStage('revealed');
    }, 1000);
  };

  const handleCloseRoyalCard = () => {
    if (cardTimerRef.current) window.clearTimeout(cardTimerRef.current);
    setCardStage('closed');
    setTeddyPose('idle');
  };

  const ensureAudioBoost = () => {
    const video = videoRef.current;
    if (!video || typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }

    if (connectedVideoRef.current !== video) {
      try {
        const source = audioCtxRef.current.createMediaElementSource(video);
        const gainNode = audioCtxRef.current.createGain();
        gainNode.gain.value = isMuted ? 0 : volume;
        source.connect(gainNode);
        gainNode.connect(audioCtxRef.current.destination);
        gainNodeRef.current = gainNode;
        connectedVideoRef.current = video;
      } catch {
        // Fallback to native video volume if already connected
        video.volume = Math.min(1, volume);
      }
    } else if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = isMuted ? 0 : volume;
    }
  };

  // Room entrance: Teddy welcomes Rimmi, gestures to projector then curtain
  useEffect(() => {
    setTeddyPose('pointing-left');
    sayDialogue(
      'Aapke liye Sanjeeb ki taraf se do chhote se messages hain... pehle pehla dekhiye, phir doosra. ❤️',
      9000
    );

    const gestureTimer = window.setTimeout(() => {
      setTeddyPose('pointing-right');
    }, 1800);

    const readyTimer = window.setTimeout(() => {
      setStage((prev) => (prev === 'intro' ? 'first' : prev));
    }, 2400);

    return () => {
      window.clearTimeout(gestureTimer);
      window.clearTimeout(readyTimer);
    };
  }, [sayDialogue, setTeddyPose]);

  const handlePlayPause = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      ensureAudioBoost();
      try {
        await video.play();
        setIsPlaying(true);
        if (stage === 'intro') setStage('first');
        if (stage === 'transition') setStage('second');
        setTeddyPose('sitting');
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleReplay = async () => {
    const video = videoRef.current;
    if (!video) return;
    ensureAudioBoost();
    video.currentTime = 0;
    setCurrentTime(0);
    try {
      await video.play();
      setIsPlaying(true);
      setTeddyPose('sitting');
    } catch {
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = nextMuted ? 0 : volume;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    const nextMuted = nextVol === 0;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      videoRef.current.volume = Math.min(1, nextVol);
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = nextVol;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const nextTime = Number(e.target.value);
    if (Number.isFinite(nextTime)) {
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (activeVideo === 'first') {
      setFirstCompleted(true);
      setStage('transition');
      setActiveVideo('second');
      setCurrentTime(0);
      setDuration(0);
      setTeddyPose('sitting');
      sayDialogue("And there's one more little message for you... 🤍", 8000);
    } else {
      setStage('complete');
      setTeddyPose('sitting');
      dismissDialogue();
    }
  };

  const handleSelectCompletedVideo = (which: 'first' | 'second') => {
    if (which === 'second' && !firstCompleted) return;
    setActiveVideo(which);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setStage(which);
    setTeddyPose('pointing-right');
  };

  const currentVideoMeta = VIDEOS[activeVideo];
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`${styles.scene} ${isPlaying ? styles.scenePlaying : ''}`}>
      <HouseControls
        roomNumber={room.number}
        roomTitle={room.title}
        showReturnToFoyer
      />

      {/* Warm ambient wall sconces */}
      <div className={styles.sconceLeft} aria-hidden="true" />
      <div className={styles.sconceRight} aria-hidden="true" />

      {/* Main Cinema Stage: Projector on Left, Light Beam, White Curtain on Right */}
      {stage !== 'complete' ? (
        <main className={styles.cinemaStage} aria-label="Private Vintage Cinema">
        {/* Vintage Film Projector on Stand */}
        <section
          className={`${styles.projectorRig} ${
            isPlaying ? styles.projectorActive : ''
          }`}
          aria-label="Vintage film projector"
        >
          <div className={styles.projectorGlow} aria-hidden="true" />
          <div className={styles.projectorBody}>
            {/* Top Film Reels */}
            <div className={styles.reelsRow} aria-hidden="true">
              <div
                className={`${styles.reel} ${
                  isPlaying && !isLite ? styles.reelSpinning : ''
                }`}
              >
                <span className={styles.reelHub} />
              </div>
              <div
                className={`${styles.reel} ${styles.reelSmall} ${
                  isPlaying && !isLite ? styles.reelSpinning : ''
                }`}
              >
                <span className={styles.reelHub} />
              </div>
            </div>

            {/* Projector Housing & Glowing Lens */}
            <div className={styles.projectorChassis}>
              <div className={styles.filmGate} />
              <div
                className={`${styles.projectorLens} ${
                  isPlaying ? styles.lensLit : ''
                }`}
              >
                <span className={styles.lensCore} />
              </div>
            </div>
          </div>

          {/* Vintage Wooden/Brass Stand */}
          <div className={styles.projectorStand} aria-hidden="true">
            <div className={styles.standTop} />
            <div className={styles.standPost} />
            <div className={styles.standBase} />
          </div>
        </section>

        {/* Volumetric Light Beam Travelling from Lens to Curtain */}
        <div
          className={`${styles.lightBeamWrap} ${
            isPlaying ? styles.beamIntensified : ''
          }`}
          aria-hidden="true"
        >
          <div className={styles.lightBeamOuter} />
          <div className={styles.lightBeamInner} />
          {!isLite &&
            DUST_PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className={styles.dustParticle}
                style={{
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
        </div>

        {/* White Cinema Projection Curtain */}
        <section
          className={styles.curtainArea}
          aria-label="White projection curtain"
        >
          <div className={styles.curtainRod} aria-hidden="true" />
          <div className={styles.curtainFabric}>
            {/* Subtle vertical fabric folds */}
            <div className={styles.curtainFolds} aria-hidden="true" />

            {/* Handwritten Label */}
            <div className={styles.handwrittenHeader}>
              <p className={styles.handwrittenLabel}>{currentVideoMeta.label}</p>
              {stage === 'transition' && (
                <p className={styles.handwrittenSub}>
                  And there&apos;s one more little message for you... 🤍
                </p>
              )}

            </div>

            {/* Portrait Video Projected Directly Onto Curtain */}
            <div
              className={`${styles.projectedFrame} ${
                isPlaying ? styles.projectedFrameLit : ''
              }`}
            >
              <video
                crossOrigin="anonymous"
                ref={videoRef}
                key={currentVideoMeta.src}
                src={currentVideoMeta.src}
                playsInline
                preload="auto"
                className={styles.projectedVideo}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onClick={handlePlayPause}
                onTimeUpdate={() =>
                  setCurrentTime(videoRef.current?.currentTime ?? 0)
                }
                onLoadedMetadata={() =>
                  setDuration(videoRef.current?.duration ?? 0)
                }
                onCanPlay={() =>
                  setDuration(videoRef.current?.duration ?? 0)
                }
                onDurationChange={() =>
                  setDuration(videoRef.current?.duration ?? 0)
                }
                onEnded={handleVideoEnded}
              />

              {!isPlaying && (
                <button
                  type="button"
                  className={styles.curtainPlayOverlay}
                  onClick={handlePlayPause}
                  aria-label={`Play ${currentVideoMeta.label}`}
                >
                  <span className={styles.playGlyph} aria-hidden="true">
                    ▶
                  </span>
                  <span className={styles.playText}>
                    {currentTime > 0 && currentTime < duration
                      ? 'Resume Message'
                      : 'Press Play'}
                  </span>
                </button>
              )}

            </div>

            {/* Custom Elegant Cinema Controls */}
            <div
              className={styles.cinemaControls}
              role="group"
              aria-label="Video playback controls"
            >
              <button
                type="button"
                className={styles.controlBtn}
                onClick={handlePlayPause}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? 'Pause' : 'Play'}
              </button>

              <div className={styles.progressWrap}>
                <input
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 100}
                  step={0.1}
                  value={duration > 0 ? currentTime : 0}
                  onChange={handleSeek}
                  disabled={duration <= 0}
                  className={styles.progressSlider}
                  aria-label="Seek video"
                  style={{
                    background: `linear-gradient(to right, #e6b86a ${progressPercent}%, rgba(255,255,255,0.22) ${progressPercent}%)`,
                  }}
                />
                <span className={styles.timeReadout}>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className={styles.volumeGroup}>
                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={() => setShowVolumeSlider((s) => !s)}
                  aria-label="Adjust volume"
                >
                  {isMuted || volume === 0
                    ? 'Vol 0%'
                    : `Vol ${Math.round(volume * 100)}%`}
                </button>
                {showVolumeSlider && (
                  <div className={styles.volumePopover}>
                    <input
                      type="range"
                      min={0}
                      max={2}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className={styles.volumeSlider}
                      aria-label="Volume level"
                    />
                    <button
                      type="button"
                      className={styles.muteMiniBtn}
                      onClick={handleToggleMute}
                    >
                      {isMuted ? 'Unmute' : 'Mute'}
                    </button>
                  </div>
                )}

              </div>

              <button
                type="button"
                className={styles.controlBtn}
                onClick={handleReplay}
                aria-label="Replay message"
              >
                Replay
              </button>
            </div>

            {/* Replay switcher only after first video is completed */}
            {firstCompleted && (
              <div className={styles.sequenceSwitcher}>
                <button
                  type="button"
                  className={`${styles.switchBtn} ${
                    activeVideo === 'first' ? styles.switchBtnActive : ''
                  }`}
                  onClick={() => handleSelectCompletedVideo('first')}
                >
                  1st Message ❤️
                </button>
                <button
                  type="button"
                  className={`${styles.switchBtn} ${
                    activeVideo === 'second' ? styles.switchBtnActive : ''
                  }`}
                  onClick={() => handleSelectCompletedVideo('second')}
                >
                  2nd Message 🤍
                </button>
              </div>
            )}

          </div>
        </section>
      </main>
      ) : (
        <section
          className={styles.apologyStage}
          aria-label="Four teddy bears presenting messages"
        >
          <div className={styles.apologyRow}>
            {APOLOGY_BANNERS.map((item) => (
              <div
                key={item.id}
                className={`${styles.apologyBearCard} ${
                  'wide' in item && item.wide ? styles.apologyBearCardWide : ''
                } ${isLite ? styles.apologyNoAnim : ''}`}
                style={{ animationDelay: item.delay }}
              >
                <div className={styles.whiteBanner}>
                  <p className={styles.bannerText}>{item.message}</p>
                </div>
                <div className={styles.apologyTeddyWrap}>
                  <NormalTeddy furColor={item.furColor} idSuffix={item.id} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}


      {stage === 'complete' && (
        <div className={styles.farewellBar}>
          <button
            type="button"
            className={styles.returnBtn}
            onClick={() => handleSelectCompletedVideo('first')}
          >
            Replay Messages
          </button>
          <button
            type="button"
            className={styles.returnBtn}
            onClick={() => navigateToRoom('foyer')}
          >
            Return to Grand Foyer
          </button>
        </div>
      )}


      {/* Teddy Guide */}
      <div className={styles.teddyWrap}>
        {teddyDialogue && (
          <div className={styles.dialoguePos}>
            <TeddyDialogueBubble
              dialogue={teddyDialogue}
              onDismiss={dismissDialogue}
            />
          </div>
        )}

        <div className={styles.sanjeebTeddyStage}>
          <TeddyBear
            pose={teddyPose}
            size="md"
            lite={isLite}
            label="Teddy guide in the private cinema"
          />
          <button
            type="button"
            className={styles.royalEnvelopeBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenRoyalEnvelope();
            }}
            aria-label="Open royal letter from Teddy's hand"
            title="Open Royal Letter"
          >
            <svg viewBox="0 0 120 86" className={styles.royalEnvelopeSvg} aria-hidden="true">
              <defs>
                <linearGradient id="theatreRoyalEnvBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6D0B22" />
                  <stop offset="55%" stopColor="#4A0616" />
                  <stop offset="100%" stopColor="#2B030C" />
                </linearGradient>
                <linearGradient id="theatreRoyalEnvFlap" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8A122E" />
                  <stop offset="100%" stopColor="#520819" />
                </linearGradient>
                <linearGradient id="theatreRoyalGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF0B8" />
                  <stop offset="45%" stopColor="#E5B95C" />
                  <stop offset="100%" stopColor="#A67624" />
                </linearGradient>
              </defs>
              <rect
                x="6"
                y="10"
                width="108"
                height="68"
                rx="6"
                fill="url(#theatreRoyalEnvBody)"
                stroke="url(#theatreRoyalGold)"
                strokeWidth="2.2"
              />
              <rect
                x="11"
                y="15"
                width="98"
                height="58"
                rx="3"
                fill="none"
                stroke="url(#theatreRoyalGold)"
                strokeWidth="0.8"
                strokeDasharray="3 2"
                opacity="0.8"
              />
              <path
                d="M8 76 L60 44 L112 76"
                fill="none"
                stroke="url(#theatreRoyalGold)"
                strokeWidth="1.2"
                opacity="0.7"
              />
              <path
                d="M7 12 L60 50 L113 12 Z"
                fill="url(#theatreRoyalEnvFlap)"
                stroke="url(#theatreRoyalGold)"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="60" cy="48" r="11" fill="#9E112D" stroke="url(#theatreRoyalGold)" strokeWidth="1.6" />
              <circle cx="60" cy="48" r="7.5" fill="none" stroke="#F8D882" strokeWidth="0.8" opacity="0.85" />
              <path
                d="M55 50 L56.5 45 L60 47.5 L63.5 45 L65 50 Z"
                fill="url(#theatreRoyalGold)"
              />
            </svg>
            <span className={styles.royalEnvelopeTag}>Open Letter</span>
          </button>

          {/* Royal Card beside the Envelope */}
          <button
            type="button"
            className={styles.royalCardBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenRoyalCard();
            }}
            aria-label="Open royal card video"
            title="Open Royal Card"
          >
            <svg viewBox="0 0 96 118" className={styles.royalCardSvg} aria-hidden="true">
              <defs>
                <linearGradient id="theatreCardBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5C091D" />
                  <stop offset="55%" stopColor="#380411" />
                  <stop offset="100%" stopColor="#1F0209" />
                </linearGradient>
                <linearGradient id="theatreCardGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF0B8" />
                  <stop offset="45%" stopColor="#E5B95C" />
                  <stop offset="100%" stopColor="#A67624" />
                </linearGradient>
              </defs>
              {/* Card base */}
              <rect
                x="8"
                y="6"
                width="80"
                height="106"
                rx="8"
                fill="url(#theatreCardBody)"
                stroke="url(#theatreCardGold)"
                strokeWidth="2.4"
              />
              {/* Inner ornate frame */}
              <rect
                x="14"
                y="12"
                width="68"
                height="94"
                rx="4"
                fill="none"
                stroke="url(#theatreCardGold)"
                strokeWidth="1"
                strokeDasharray="3 2"
                opacity="0.85"
              />
              {/* Corner flourishes */}
              <circle cx="20" cy="18" r="2.2" fill="url(#theatreCardGold)" />
              <circle cx="76" cy="18" r="2.2" fill="url(#theatreCardGold)" />
              <circle cx="20" cy="100" r="2.2" fill="url(#theatreCardGold)" />
              <circle cx="76" cy="100" r="2.2" fill="url(#theatreCardGold)" />
              {/* Crown emblem */}
              <path
                d="M36 42 L39 30 L48 37 L57 30 L60 42 Z"
                fill="url(#theatreCardGold)"
              />
              {/* Play / video medallion */}
              <circle cx="48" cy="64" r="15" fill="#7D0E26" stroke="url(#theatreCardGold)" strokeWidth="1.8" />
              <polygon points="44,57 56,64 44,71" fill="url(#theatreCardGold)" />
            </svg>
            <span className={styles.royalCardTag}>Open Card</span>
          </button>
        </div>
      </div>

      {/* Royal Envelope Opening & Letter Reveal Overlay */}
      {letterStage !== 'closed' && (
        <div
          className={styles.royalOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="A Royal Letter From Me"
          onClick={handleCloseRoyalLetter}
        >
          <div
            className={styles.royalStage}
            onClick={(e) => e.stopPropagation()}
          >
            {letterStage === 'opening' && (
              <div className={styles.openingEnvelopeWrap} aria-hidden="true">
                <div className={styles.openingEnvelope}>
                  <div className={styles.openingEnvelopeBack} />
                  <div className={styles.openingLetterPeek}>
                    <img
                      src="/api/media/redirect?key=images/letter.jpg"
                      alt=""
                      className={styles.openingLetterPeekImg}
                    />
                  </div>
                  <div className={styles.openingEnvelopeFront} />
                  <div className={styles.openingEnvelopeFlap}>
                    <div className={styles.openingWaxSeal}>
                      <span>✦</span>
                    </div>
                  </div>
                </div>
              </div>
            )}


            {letterStage === 'revealed' && (
              <div className={styles.revealedLetterCard}>
                <button
                  type="button"
                  className={styles.closeLetterBtn}
                  onClick={handleCloseRoyalLetter}
                  aria-label="Close letter"
                >
                  ✕
                </button>
                <div className={styles.letterFrame}>
                  <img
                    src="/api/media/redirect?key=images/letter.jpg"
                    alt="A heartfelt letter from me"
                    className={styles.letterImage}
                  />
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Royal Card 3D Opening & Video Visualization Overlay */}
      {cardStage !== 'closed' && (
        <div
          className={styles.royalOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="A Royal Card For You"
          onClick={handleCloseRoyalCard}
        >
          <div
            className={styles.royalStage}
            onClick={(e) => e.stopPropagation()}
          >
            {cardStage === 'opening' && (
              <div className={styles.openingCardWrap} aria-hidden="true">
                <div className={styles.openingCardBook}>
                  <div className={styles.openingCardInside}>
                    <span className={styles.openingCardSparkle}>✦</span>
                  </div>
                  <div className={styles.openingCardCover}>
                    <span className={styles.openingCardCrown}>♛</span>
                  </div>
                </div>
              </div>
            )}

            {cardStage === 'revealed' && (
              <div className={styles.revealedCardModal}>
                <button
                  type="button"
                  className={styles.closeLetterBtn}
                  onClick={handleCloseRoyalCard}
                  aria-label="Close card"
                >
                  ✕
                </button>
                <div className={styles.cardVideoFrame}>
                  <video
                    crossOrigin="anonymous"
                crossOrigin="anonymous"
                    src="/api/media/redirect?key=videos/card.mp4"
                    className={styles.cardVideo}
                    controls
                    autoPlay
                    playsInline
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
