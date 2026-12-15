export type RoomId =
  | 'exterior'
  | 'foyer'
  | 'rose-garden'
  | 'gallery'
  | 'dance-room'
  | 'diary-room'
  | 'birthday-room'
  | 'theatre-room';

export type QualityMode = 'high' | 'balanced' | 'lite';

export type TeddyPose =
  | 'opening-door'
  | 'waving'
  | 'idle'
  | 'walking'
  | 'pointing-left'
  | 'pointing-right'
  | 'looking-around'
  | 'talking'
  | 'clapping'
  | 'sitting'
  | 'celebrating'
  | 'offering-cake'
  | 'farewell';

export interface TeddyDialogue {
  id: string;
  text: string;
  autoHideMs?: number;
}

export interface RoomMetadata {
  id: Exclude<RoomId, 'exterior' | 'foyer'>;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  doorMotif: 'roses' | 'gallery' | 'dance' | 'diary' | 'birthday' | 'theatre';
  teddyIntro: string;
}

export interface RoseMessageSlot {
  id: string;
  color: 'red' | 'white' | 'mixed';
  size: 'sm' | 'md' | 'lg';
  bloomState: 'full' | 'bud';
  xPercent: number;
  yPercent: number;
  rotationDeg: number;
  title: string;
  label?: string;
  message: string;
}

export type PoemLanguage = 'english' | 'hindi' | 'mixed';

export interface PoemFrameSlot {
  id: string;
  title: string;
  author?: string;
  language: PoemLanguage;
  orientation: 'portrait' | 'landscape' | 'square';
  size: 'sm' | 'md' | 'lg';
  frameStyle: 'ornate-gold' | 'walnut-gold' | 'burgundy-velvet';
  lines: string[];
  handwrittenImageKey?: string;
  xPercent: number;
  yPercent: number;
}

export interface DiaryPageSlot {
  id: string;
  pageNumber: number;
  dateLabel: string;
  photoMediaKey?: string;
  photoCaption: string;
  heading: string;
  language: PoemLanguage;
  lines: string[];
}

export interface DanceVideoConfig {
  title: string;
  subtitle: string;
  mediaKey: string;
  posterMediaKey?: string;
}

export interface BirthdayConfig {
  greetingHeading: string;
  greetingMessage: string;
  wishPrompt: string;
  musicMediaKey?: string;
  candleCount: number;
}

export interface TheatreVideoSlot {
  id: string;
  title: string;
  description: string;
  durationLabel: string;
  mediaKey: string;
  thumbnailMediaKey?: string;
}
