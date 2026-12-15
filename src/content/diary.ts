import { DiaryPageSlot } from '@/types';

/**
 * Editable Diary Room pages.
 * Left page is reserved for creator-provided photographs (Supabase private key).
 * Right page is reserved for creator-provided written messages (English or Hindi).
 * Intentionally left blank until content is supplied.
 */
export const DIARY_PAGES: DiaryPageSlot[] = [
  {
    id: 'page-01',
    pageNumber: 1,
    dateLabel: 'Page I',
    photoMediaKey: '',
    photoCaption: '',
    heading: '',
    language: 'english',
    lines: [],
  },
  {
    id: 'page-02',
    pageNumber: 2,
    dateLabel: 'Page II',
    photoMediaKey: '',
    photoCaption: '',
    heading: '',
    language: 'hindi',
    lines: [],
  },
  {
    id: 'page-03',
    pageNumber: 3,
    dateLabel: 'Page III',
    photoMediaKey: '',
    photoCaption: '',
    heading: '',
    language: 'mixed',
    lines: [],
  },
];
