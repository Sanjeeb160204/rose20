# Content Management Guide

All personal content is intentionally kept empty until you add it. No UI redesign is needed when adding content.

- **Room 01 (Rose Messages)**: Edit `src/content/roseMessages.ts` (`title`, `message` for each rose).
- **Room 02 (Poetry Corner)**: Edit `src/content/poems.ts`. Add `lines: ['line 1', '', 'stanza 2']` for English, Hindi (Devanagari), or mixed-language poems, or set `handwrittenImageKey` to a private Supabase object key.
- **Room 03 (Dance Video)**: Set `DANCE_VIDEO.mediaKey` in `src/content/videos.ts`.
- **Room 04 (Diary Pages)**: Edit `src/content/diary.ts` (`photoMediaKey`, `photoCaption`, `heading`, `language`, `lines`).
- **Room 05 (Birthday Greeting & Music)**: Edit `src/content/birthday.ts` (`greetingHeading`, `greetingMessage`, `musicMediaKey`).
- **Room 06 (Private Theatre Videos)**: Edit `THEATRE_VIDEOS` in `src/content/videos.ts`.
