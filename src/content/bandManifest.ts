export type BandRole = 'vocalist' | 'guitarist' | 'keyboardist' | 'drummer';

export interface BandMemberAsset {
  id: string;
  role: BandRole;
  name: string;
  instrument: string;
  stagePosition: {
    left: string;
    bottom: string;
    zIndex: number;
  };
  scale: number;
}

export const TEDDY_BAND_MANIFEST: BandMemberAsset[] = [
  {
    id: 'teddy-vocalist',
    role: 'vocalist',
    name: 'Lead Vocalist Teddy',
    instrument: 'Vintage Stage Microphone',
    stagePosition: { left: '50%', bottom: '1%', zIndex: 14 },
    scale: 1,
  },
  {
    id: 'teddy-guitarist',
    role: 'guitarist',
    name: 'Guitarist Teddy',
    instrument: 'Royal Acoustic Guitar',
    stagePosition: { left: '25%', bottom: '2%', zIndex: 12 },
    scale: 0.88,
  },
  {
    id: 'teddy-keyboardist',
    role: 'keyboardist',
    name: 'Keyboardist Teddy',
    instrument: 'Grand Ivory Keyboard',
    stagePosition: { left: '75%', bottom: '2%', zIndex: 12 },
    scale: 0.88,
  },
  {
    id: 'teddy-drummer',
    role: 'drummer',
    name: 'Drummer Teddy',
    instrument: 'Burgundy & Brass Drum Kit',
    stagePosition: { left: '36%', bottom: '6%', zIndex: 10 },
    scale: 0.82,
  },
];
