'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getRoomMeta } from '@/config/rooms';
import { SONGS_MANIFEST, STAGE_BACKGROUND, SongTrack } from '@/content/songsManifest';
import { TEDDY_BAND_MANIFEST } from '@/content/bandManifest';
import { useHouse } from '@/store/HouseContext';
import { HouseControls } from '@/components/navigation/HouseControls';
import { TeddyBear } from '@/components/teddy/TeddyBear';
import { TeddyBandMember } from '@/components/teddy/TeddyBandMember';
import { TeddyDialogueBubble } from '@/components/dialogue/TeddyDialogueBubble';
import styles from './DanceRoomScene.module.css';

const WELCOME_LINE =
  "Welcome to my little music hall! Today, I'm the singer and my friends are the band. But you're the one choosing the music!";
const PROMPT_LINE = 'Which song shall I sing for you today?';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function DanceRoomScene() {
  const room = getRoomMeta('dance-room');
  const {
    qualityMode,
    prefersReducedMotion,
    teddyPose,
    setTeddyPose,
    teddyDialogue,
    sayDialogue,
    dismissDialogue,
  } = useHouse();

  const [hasEntered, setHasEntered] = useState(false);
  const [stageLit, setStageLit] = useState(false);
  const [selectedSong, setSelectedSong] = useState<SongTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const isLite = qualityMode === 'lite' || prefersReducedMotion;

  // Entry sequence: dim stage -> teddy walks to center -> welcome -> song prompt
  useEffect(() => {
    setTeddyPose('walking');
    const tWalk = window.setTimeout(
      () => {
        setHasEntered(true);
        setStageLit(true);
        setTeddyPose('talking');
        sayDialogue(WELCOME_LINE, 6000);
      },
      isLite ? 200 : 1200
    );

    const tPrompt = window.setTimeout(
      () => {
        setTeddyPose('idle');
        sayDialogue(PROMPT_LINE, 6500);
      },
      isLite ? 800 : 7500
    );

    return () => {
      window.clearTimeout(tWalk);
      window.clearTimeout(tPrompt);
    };
  }, [isLite, sayDialogue, setTeddyPose]);

  const handleSelectSong = (song: SongTrack) => {
    setSelectedSong(song);
    setCurrentTime(0);
    setTeddyPose('celebrating');
    dismissDialogue();

    window.setTimeout(() => {
      setTeddyPose('talking');
    }, 900);

    const audio = audioRef.current;
    if (audio) {
      audio.src = song.mediaPath;
      audio.load();
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  const handleTogglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio || !selectedSong) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setTeddyPose('idle');
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setTeddyPose('talking');
        })
        .catch(() => setIsPlaying(false));
    }
  };

  const supportingBand = TEDDY_BAND_MANIFEST.filter((m) => m.role !== 'vocalist');

  return (
    <div className={styles.scene}>
      <HouseControls
        roomNumber={room.number}
        roomTitle="The Teddy Bear Music Hall"
        showReturnToFoyer
      />

      {/* Existing stage.png background */}
      <div
        className={`${styles.stageBackground} ${
          stageLit ? styles.stageBackgroundLit : ''
        }`}
        style={{ backgroundImage: `url(${STAGE_BACKGROUND.path})` }}
        aria-hidden="true"
      />

      {/* Warm golden lighting & theatrical spotlights */}
      <div className={styles.lightingOverlay} aria-hidden="true" />
      <div
        className={`${styles.spotlightBeams} ${
          stageLit ? styles.spotlightBeamsOn : ''
        }`}
        aria-hidden="true"
      >
        <div className={styles.beamLeft} />
        <div className={styles.beamCenter} />
        <div className={styles.beamRight} />
      </div>

      {/* Stage & Teddy Band */}
      <section className={styles.stageArea} aria-label="Teddy Bear Music Hall Stage">
        {supportingBand.map((member) => (
          <div
            key={member.id}
            className={styles.bandMemberSlot}
            style={{
              left: member.stagePosition.left,
              bottom: member.stagePosition.bottom,
              zIndex: member.stagePosition.zIndex,
              transform: `translateX(-50%) scale(${member.scale})`,
            }}
          >
            <TeddyBandMember
              role={member.role as 'guitarist' | 'keyboardist' | 'drummer'}
              isPlaying={isPlaying}
              lite={isLite}
              label={`${member.name} playing ${member.instrument}`}
            />
          </div>
        ))}

        {/* Lead Vocalist Teddy */}
        <div
          className={`${styles.leadSingerSlot} ${
            !hasEntered ? styles.leadSingerEntering : ''
          } ${!isLite && isPlaying ? styles.leadSingerSinging : ''}`}
        >
          <TeddyBear
            pose={teddyPose}
            size="lg"
            lite={isLite}
            label="Lead vocalist teddy bear with microphone"
          />
          <div className={styles.micProp} aria-hidden="true">
            <div className={styles.micHead} />
            <div className={styles.micStem} />
            <div className={styles.micStandPole} />
            <div className={styles.micStandBase} />
          </div>
        </div>

        {/* Speech Bubble */}
        <div className={styles.dialogueAnchor}>
          <TeddyDialogueBubble
            dialogue={teddyDialogue}
            onDismiss={dismissDialogue}
            align="center"
          />
        </div>
      </section>

      {/* Song Selection & Player Dock */}
      <section
        className={styles.musicDock}
        aria-label="Song Selection"
      >
        <div className={styles.dockInner}>
          {selectedSong && (
            <div className={styles.playerBar}>
              <div className={styles.nowPlayingInfo}>
                <span className={styles.nowPlayingBadge}>
                  {isPlaying ? 'Now Performing' : 'Paused'}
                </span>
                <span className={styles.nowPlayingTitle}>
                  {selectedSong.title}
                </span>
              </div>
              <div className={styles.playerControls}>
                <input
                  type="range"
                  min={0}
                  max={duration || selectedSong.durationSeconds || 0}
                  value={currentTime}
                  onChange={(e) => {
                    const nextTime = Number(e.target.value);
                    setCurrentTime(nextTime);
                    if (audioRef.current) {
                      audioRef.current.currentTime = nextTime;
                    }
                  }}
                  aria-label="Seek song position"
                  style={{ width: '130px', accentColor: '#d8b77a', cursor: 'pointer' }}
                />
                <span className={styles.timeText}>
                  {formatTime(currentTime)} /{' '}
                  {formatTime(duration || selectedSong.durationSeconds || 0)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const idx = SONGS_MANIFEST.findIndex((s) => s.id === selectedSong.id);
                    const prev = SONGS_MANIFEST[(idx - 1 + SONGS_MANIFEST.length) % SONGS_MANIFEST.length];
                    if (prev) handleSelectSong(prev);
                  }}
                  className={styles.playPauseBtn}
                  aria-label="Previous song"
                >
                  ⏮
                </button>
                <button
                  type="button"
                  onClick={handleTogglePlayPause}
                  className={styles.playPauseBtn}
                >
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = SONGS_MANIFEST.findIndex((s) => s.id === selectedSong.id);
                    const next = SONGS_MANIFEST[(idx + 1) % SONGS_MANIFEST.length];
                    if (next) handleSelectSong(next);
                  }}
                  className={styles.playPauseBtn}
                  aria-label="Next song"
                >
                  ⏭
                </button>
              </div>
            </div>
          )}

          <div className={styles.songGrid}>
            {SONGS_MANIFEST.map((song) => {
              const isSelected = selectedSong?.id === song.id;
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => handleSelectSong(song)}
                  className={`${styles.songCard} ${
                    isSelected ? styles.songCardSelected : ''
                  }`}
                  aria-pressed={isSelected}
                >
                  <span
                    className={`${styles.vinylArt} ${
                      !isLite && isSelected && isPlaying ? styles.vinylSpinning : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span className={styles.songMeta}>
                    <span className={styles.songNumber}>
                      Track {String(song.trackNumber).padStart(2, '0')}
                    </span>
                    <span className={styles.songTitle}>{song.title}</span>
                    {song.durationFormatted && (
                      <span className={styles.songDuration}>
                        {song.durationFormatted}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <audio
        crossOrigin="anonymous"
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => {
          setIsPlaying(false);
          setTeddyPose('celebrating');
          sayDialogue('Thank you for listening! Would you like another song?', 5000);
        }}
      />
    </div>
  );
}
