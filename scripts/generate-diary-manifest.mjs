#!/usr/bin/env node
/**
 * Diary Manifest Generator
 *
 * Scans `pics/` for `diary_1st` .. `diary_9th` images (preserving originals),
 * copies them untouched to `public/diary/`, and generates `src/content/diaryManifest.ts`
 * with all 9 spreads and their exact personal writing entries.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PICS_DIR = path.join(ROOT_DIR, 'pics');
const PUBLIC_DIARY_DIR = path.join(ROOT_DIR, 'public', 'diary');
const OUTPUT_MANIFEST = path.join(ROOT_DIR, 'src', 'content', 'diaryManifest.ts');

const DIARY_ENTRIES = [
  {
    key: 'diary_1st',
    pageNumber: 1,
    title: 'A Little About You 🌷',
    lines: [
      'Aapko dekhkar kabhi-kabhi lagta hai',
      'jaise nature ne koi blueprint follow hi nahi kiya,',
      'bas dil se kuch khoobsurat bana diya.',
      'Aapki apni ek alag si simplicity hai,',
      'jo aapko aur bhi special banati hai. 🤍',
    ],
  },
  {
    key: 'diary_2nd',
    pageNumber: 2,
    title: 'Your Eyes 👀',
    lines: [
      'Mere laptop ka display kitna bhi high-resolution ho,',
      'aapki aankhon ki baat usmein kahaan.',
      'Camera ko focus lock karna padta hai,',
      'meri nazar toh aap par aate hi',
      'khud focus ho jaati hai. 🥹',
    ],
  },
  {
    key: 'diary_3rd',
    pageNumber: 3,
    title: 'Your Smile ☀️',
    lines: [
      'Aapki smile ka bhi alag hi effect hai.',
      'CSE mein itne systems aur algorithms samjhe,',
      'par ye ab tak samajh nahi aaya',
      'ki aapki ek smile kaise bina kisi effort ke',
      'mera mood itna achha kar deti hai. 💗',
    ],
  },
  {
    key: 'diary_4th',
    pageNumber: 4,
    title: 'A Little Morning Ritual 🌹',
    lines: [
      'Kabhi meri subah ka favourite routine tha,',
      'har roz ek gulaab chunna aur aapke haathon mein rakhna.',
      'Woh chhoti si aadat aaj bhi yaad hai;',
      'kaash woh routine kabhi khatam hi na hota. 🌸',
    ],
  },
  {
    key: 'diary_5th',
    pageNumber: 5,
    title: '10–12 Saal Baad... 🗺️',
    lines: [
      'Kabhi hum kitni pyaari, bilkul masoom si baatein kiya karte the,',
      'aur unhi baaton mein 10–12 saal baad ki trips bhi plan kar li thi.',
      'Kaafi door ke plans the, par un jagahon se zyada khoobsurat',
      'unhe saath explore karne ka khayal tha.',
      'Aaj bhi un baaton ko yaad karke ek alag si smile aa jaati hai. 🌿❤️',
    ],
  },
  {
    key: 'diary_6th',
    pageNumber: 6,
    title: 'RoSe 🌹',
    lines: [
      'Har jagah likha hua woh chhota sa "RoSe",',
      'do naam, aur unhe jodne wala sabse khoobsurat phool.',
      'Chhota sa word tha,',
      'par mere liye usmein bahut si pyaari yaadein judi hain. 🌹❤️',
    ],
    ps: 'P.S. Mere Insta par bhi "RoSe" kabse coded hai, bas shayad aapne kabhi notice nahi kiya. 🙈❤️',
  },
  {
    key: 'diary_7th',
    pageNumber: 7,
    title: 'Your Hair 🌷',
    lines: [
      'Aapke khule baal aur unki woh pyaari si jhulfein…',
      'sach kahun toh aapki khoobsurati mein chaar chaand laga deti hain.',
      'Kabhi lagta hai hawa ko bhi aapse thodi si dosti hai,',
      'jo baar-baar aakar aapke baalon se khelna chahti hai. 🤍',
    ],
  },
  {
    key: 'diary_8th',
    pageNumber: 8,
    title: 'Your Little Expressions 🙈',
    lines: [
      'Aapke woh alag-alag muh banana,',
      'chhote-chhote nakhre aur har baat par badalte expressions…',
      'sach mein, aapke paas toh emotions ki poori emoji library hai.',
      'Aur pata nahi kyun, aapka har expression',
      'apne aap mein ek alag hi cuteness lekar aata hai. 🥹💕',
    ],
  },
  {
    key: 'diary_9th',
    pageNumber: 9,
    title: 'Your Little Childlike Side 🧸',
    lines: [
      'Bas aapki ye chhoti-chhoti shararatein,',
      'pyaare se nakhre aur woh masoom sa bachpana',
      'hamesha aise hi bana rahe.',
      'Zindagi mein kitni bhi badi ho jao,',
      'aapka ye pyaara sa side kabhi na badle. 🤍',
    ],
  },
];

function main() {
  if (!fs.existsSync(PICS_DIR)) {
    console.error(`Pics directory not found: ${PICS_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(PUBLIC_DIARY_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(OUTPUT_MANIFEST), { recursive: true });

  const allFiles = fs
    .readdirSync(PICS_DIR, { withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => d.name);

  const spreads = DIARY_ENTRIES.map((entry) => {
    const matched = allFiles
      .filter((name) => name.toLowerCase().startsWith(entry.key.toLowerCase()))
      .sort((a, b) => a.localeCompare(b, 'en'));

    const photos = matched.map((filename) => {
      fs.copyFileSync(
        path.join(PICS_DIR, filename),
        path.join(PUBLIC_DIARY_DIR, filename)
      );
      return {
        filename,
        src: `/diary/${encodeURIComponent(filename)}`,
      };
    });

    return {
      ...entry,
      photos,
    };
  });

  const content = `// Auto-generated by scripts/generate-diary-manifest.mjs
// Do not edit manually; run \`npm run generate:diary\` to refresh.

export interface DiaryPhoto {
  filename: string;
  src: string;
}

export interface DiarySpread {
  key: string;
  pageNumber: number;
  title: string;
  photos: DiaryPhoto[];
  lines: string[];
  ps?: string;
}

export const DIARY_SPREADS: DiarySpread[] = ${JSON.stringify(spreads, null, 2)};
`;

  fs.writeFileSync(OUTPUT_MANIFEST, content, 'utf8');
  const totalPhotos = spreads.reduce((acc, s) => acc + s.photos.length, 0);
  console.log(
    `Generated diary manifest with ${spreads.length} spreads and ${totalPhotos} photographs.`
  );
}

main();
