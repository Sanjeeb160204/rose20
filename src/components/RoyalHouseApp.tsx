'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { HouseProvider, useHouse } from '@/store/HouseContext';
import { SceneTransition } from '@/components/shared/SceneTransition';
import { ExteriorScene } from '@/scenes/Exterior/ExteriorScene';

const LoadingFallback = () => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#10182B',
      color: '#D8B77A',
      fontFamily: 'var(--font-display)',
      fontSize: '1.3rem',
    }}
  >
    Opening the door…
  </div>
);

const FoyerScene = dynamic(
  () => import('@/scenes/Foyer/FoyerScene').then((m) => m.FoyerScene),
  { loading: LoadingFallback }
);
const RoseGardenScene = dynamic(
  () =>
    import('@/scenes/RoseGarden/RoseGardenScene').then(
      (m) => m.RoseGardenScene
    ),
  { loading: LoadingFallback }
);
const GalleryScene = dynamic(
  () =>
    import('@/scenes/Gallery/GalleryScene').then(
      (m) => m.GalleryScene
    ),
  { loading: LoadingFallback }
);
const DanceRoomScene = dynamic(
  () =>
    import('@/scenes/DanceRoom/DanceRoomScene').then((m) => m.DanceRoomScene),
  { loading: LoadingFallback }
);
const DiaryRoomScene = dynamic(
  () =>
    import('@/scenes/DiaryRoom/DiaryRoomScene').then((m) => m.DiaryRoomScene),
  { loading: LoadingFallback }
);
const BirthdayRoomScene = dynamic(
  () =>
    import('@/scenes/BirthdayRoom/BirthdayRoomScene').then(
      (m) => m.BirthdayRoomScene
    ),
  { loading: LoadingFallback }
);
const TheatreRoomScene = dynamic(
  () =>
    import('@/scenes/TheatreRoom/TheatreRoomScene').then(
      (m) => m.TheatreRoomScene
    ),
  { loading: LoadingFallback }
);

function ActiveScene() {
  const { currentRoom, isAuthenticated } = useHouse();

  if (!isAuthenticated || currentRoom === 'exterior') {
    return <ExteriorScene />;
  }

  switch (currentRoom) {
    case 'foyer':
      return <FoyerScene />;
    case 'rose-garden':
      return <RoseGardenScene />;
    case 'gallery':
      return <GalleryScene />;
    case 'dance-room':
      return <DanceRoomScene />;
    case 'diary-room':
      return <DiaryRoomScene />;
    case 'birthday-room':
      return <BirthdayRoomScene />;
    case 'theatre-room':
      return <TheatreRoomScene />;
    default:
      return <FoyerScene />;
  }
}

export function RoyalHouseApp({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  return (
    <HouseProvider initialAuthenticated={initialAuthenticated}>
      <ActiveScene />
      <SceneTransition />
    </HouseProvider>
  );
}
