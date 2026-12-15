import { DanceVideoConfig, TheatreVideoSlot } from '@/types';

/**
 * Room 03 — Dance Room video configuration.
 * Set `mediaKey` to the private Supabase object key (e.g. "dance/performance.mp4").
 */
export const DANCE_VIDEO: DanceVideoConfig = {
  title: 'A Dance Under the Stage Lights',
  subtitle: 'Prepared especially for this room',
  mediaKey: '',
  posterMediaKey: '',
};

/**
 * Room 06 — Private Theatre video gallery slots.
 * Add your private Supabase object keys when ready.
 */
export const THEATRE_VIDEOS: TheatreVideoSlot[] = [
  {
    id: 'theatre-01',
    title: 'Message I',
    description: 'First private screening slot',
    durationLabel: '—:—',
    mediaKey: '',
    thumbnailMediaKey: '',
  },
  {
    id: 'theatre-02',
    title: 'Message II',
    description: 'Second private screening slot',
    durationLabel: '—:—',
    mediaKey: '',
    thumbnailMediaKey: '',
  },
  {
    id: 'theatre-03',
    title: 'Message III',
    description: 'Third private screening slot',
    durationLabel: '—:—',
    mediaKey: '',
    thumbnailMediaKey: '',
  },
];
