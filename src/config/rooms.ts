import { RoomMetadata } from '@/types';

export const HOUSE_ROOMS: RoomMetadata[] = [
  {
    id: 'rose-garden',
    number: '01',
    title: 'The Garden of Roses',
    shortTitle: 'Rose Garden',
    subtitle: 'Red and white blooms beneath the silver moon',
    doorMotif: 'roses',
    teddyIntro:
      'Look! There are so many beautiful roses here. I think every one of them has a little message for you.',
  },
  {
    id: 'gallery',
    number: '02',
    title: 'The Gallery of Her Art',
    shortTitle: 'Art Gallery',
    subtitle: 'A private royal exhibition of her paintings',
    doorMotif: 'gallery',
    teddyIntro:
      'Welcome to my favourite little gallery! I have something special to show you. Every painting here has its own little beauty.',
  },
  {
    id: 'dance-room',
    number: '03',
    title: 'The Teddy Bear Music Hall',
    shortTitle: 'Music Hall',
    subtitle: 'Velvet curtains, golden spotlights, and a live teddy band',
    doorMotif: 'dance',
    teddyIntro: 'Now this room is ready for a little performance!',
  },
  {
    id: 'diary-room',
    number: '04',
    title: 'A Room of Her Own',
    shortTitle: 'Her Study & Diary',
    subtitle: 'An open journal and a resting fountain pen',
    doorMotif: 'diary',
    teddyIntro: 'I think this little book has something special to show you.',
  },
  {
    id: 'birthday-room',
    number: '05',
    title: 'The Birthday Celebration Room',
    shortTitle: 'Birthday Room',
    subtitle: 'Candlelight, roses, and dark chocolate cake',
    doorMotif: 'birthday',
    teddyIntro:
      'Surprise! Make a wish whenever you are ready to blow out the candles.',
  },
  {
    id: 'theatre-room',
    number: '06',
    title: 'A Message From Me',
    shortTitle: 'Private Theatre',
    subtitle: 'Velvet seats and a quiet silver screen',
    doorMotif: 'theatre',
    teddyIntro: 'I have one last little surprise for you.',
  },
];

export function getRoomMeta(roomId: RoomMetadata['id']): RoomMetadata {
  const found = HOUSE_ROOMS.find((r) => r.id === roomId);
  if (!found) {
    throw new Error(`Unknown room id: ${roomId}`);
  }
  return found;
}
