/**
 * ============================================================================
 * MUDRA 019 — CENTRAL BIRTHDAY CONTENT CONFIG
 * ============================================================================
 * Edit this file to customize Mudra's shayaris, quiz questions, memory photos,
 * birthday video path, and the personal letter.
 *
 * Drop optional real media files into:
 *   - public/assets/video/birthday-film.mp4
 *   - public/assets/photos/memory-1.jpg ... memory-6.jpg
 *   - public/assets/audio/bg-music.mp3
 * ============================================================================
 */

export const BIRTHDAY_CONFIG = {
  codename: 'MUDRA 019',
  subtitle: 'The Birthday Unlock',
  fullName: 'Mudra Tandel',
  shortName: 'Mudra',
  age: 19,
  tagline: 'Small Package. Big Dhamaka!',
  customBgMusicPath: '/assets/audio/bg-music.mp3',
  birthdayVideoPath: '/assets/video/birthday-film.mp4',
  birthdayVideoPoster: null,
  fromLine: 'With love, laughter & endless cheering',
};

export const CHAMBERS = [
  {
    id: 'roast',
    number: '01',
    code: 'FILE-001',
    title: 'The Roast Department',
    subtitle: 'Friendly roasting, innocent looks & Marathi alerts',
    badge: 'CONFIDENTIAL',
    accent: 'from-rose-400/25 via-amber-300/15 to-transparent',
    icon: 'flame',
  },
  {
    id: 'vault',
    number: '02',
    code: 'FILE-002',
    title: 'The Cinematic Vault',
    subtitle: 'A birthday film starring the main character',
    badge: 'RESTRICTED',
    accent: 'from-amber-300/25 via-purple-400/15 to-transparent',
    icon: 'film',
  },
  {
    id: 'memories',
    number: '03',
    code: 'FILE-003',
    title: 'Classified Memories',
    subtitle: 'Snapshots that deserve a permanent vault',
    badge: 'ARCHIVED',
    accent: 'from-pink-300/25 via-indigo-400/15 to-transparent',
    icon: 'camera',
  },
  {
    id: 'letter',
    number: '04',
    code: 'FILE-004',
    title: 'The Secret Letter',
    subtitle: 'No jokes. Just words straight from the heart',
    badge: 'EYES ONLY',
    accent: 'from-amber-200/25 via-rose-300/15 to-transparent',
    icon: 'mail',
  },
];

export const ROAST_SHAYARIS = [
  {
    id: 'shayari-1',
    label: 'Exhibit A — Innocent Face Syndrome',
    lines: [
      'Chehre pe itni masoomiyat rakhti hai,',
      'Jaise kuch kiya hi na ho kabhi...',
      'Par asli dhamaka tab samajh aata hai,',
      'Jab silent mode mein bhi tabahi macha deti hai!',
    ],
    note: 'Filed under: Unexplained Phenomena',
  },
  {
    id: 'shayari-2',
    label: 'Exhibit B — Legendary Silence',
    lines: [
      'Shant rehkar bhi sab kuch sun leti hai,',
      'Har ek reaction aankhon se bayaan kar deti hai...',
      'Log sochte hain "kitni quiet hai yeh ladki",',
      'Asli plot twist toh sirf hum hi jaante hain!',
    ],
    note: 'Status: Quiet ≠ Harmless',
  },
  {
    id: 'shayari-3',
    label: 'Exhibit C — The Marathi Warning System',
    lines: [
      'English mein polite, Hindi mein sweet,',
      'Par jaise hi aaye Marathi mode ki heat...',
      'Samajh jaao waqt aa gaya hai chup rehne ka,',
      'Kyunki chhota packet ab bada dhamaka karne wala hai!',
    ],
    note: 'Alert Level: Handle With Respect',
  },
  {
    id: 'shayari-4',
    label: 'Exhibit D — Official Birthday Verdict',
    lines: [
      'Unnees saal ki ho gayi, phir bhi height pe suspense hai,',
      'Par dil aur dimaag dono 100% upgraded defense hai...',
      'Duniya ko lagta hai sirf cute si hai Mudra,',
      'Hum jaante hain: Small Package, Big Dhamaka!',
    ],
    note: 'Verdict: Verified Icon ✓',
  },
];

export const QUIZZES = {
  roast: {
    question:
      'According to the Roast Department dossier, what triggers Mudra’s legendary warning system?',
    options: [
      'A sudden drop in Wi-Fi speed',
      'Her iconic Marathi warning mode',
      'Running out of birthday cake',
      'Forgetting her favorite playlist',
    ],
    correctIndex: 1,
    hint: 'Think Exhibit C — when politeness quietly shifts gears!',
  },
  vault: {
    question:
      'In the birthday film, who is undeniably the main character sitting right in front of the screen?',
    options: [
      'A mystery guest from another galaxy',
      'The background music composer',
      'Mudra Tandel — the birthday star herself',
      'The secret file vault guard',
    ],
    correctIndex: 2,
    hint: 'Look at the reflection on your screen, birthday girl!',
  },
  memories: {
    question:
      'What makes the simplest friendship beginnings turn into the best memories?',
    options: [
      'Carefully scripted plans from day one',
      'Unfiltered laughter, tiny moments & staying genuine',
      'Never taking a single bad candid photo',
      'Always agreeing on where to eat',
    ],
    correctIndex: 1,
    hint: 'It’s never about perfection — it’s about the people and the laughs.',
  },
};

export const MEMORY_PHOTOS = [
  {
    id: 'mem-1',
    src: '/assets/photos/memory-1.jpg',
    title: 'Platform Selfie Crew',
    date: 'LOCAL TRAIN DIARIES',
    caption: 'Proof that even a hectic station rush turns into a core memory with the right people.',
    palette: ['#312142', '#7d4160', '#e3a668'],
    tag: 'COMMUTE',
    objectPosition: 'center 25%',
  },
  {
    id: 'mem-2',
    src: '/assets/photos/memory-2.jpg',
    title: 'History, Caves & Us',
    date: 'CAVE EXPEDITION',
    caption: 'Came for the ancient sculptures, stayed for the squad photo we’ll laugh about forever.',
    palette: ['#1d2842', '#524b80', '#f3c681'],
    tag: 'TRIP',
    objectPosition: 'center 68%',
  },
  {
    id: 'mem-3',
    src: '/assets/photos/memory-3.jpg',
    title: 'Smiles & Thumbs Up',
    date: 'TRIO VIBES',
    caption: 'No fancy backdrop needed — just good vibes, warm smiles, and instant mood boosters.',
    palette: ['#2c1c29', '#7d394f', '#f0a6b9'],
    tag: 'COZY',
    objectPosition: 'center 35%',
  },
  {
    id: 'mem-4',
    src: '/assets/photos/memory-4.jpg',
    title: 'Corridor Chaos Squad',
    date: 'CAMPUS EDITION',
    caption: 'Lanyards on, peace signs up, and somehow the whole gang actually fit in one frame!',
    palette: ['#162630', '#2e5d6b', '#ecc98c'],
    tag: 'COLLEGE',
    objectPosition: 'center 35%',
  },
  {
    id: 'mem-5',
    src: '/assets/photos/memory-5.jpg',
    title: 'The Real Jewel',
    date: 'NAVI MUMBAI',
    caption: 'Jewel of Navi Mumbai in the back, panda bag on point, and the brightest smile in the frame.',
    palette: ['#251c3d', '#5c3f7a', '#f2b89a'],
    tag: 'SOLO',
    objectPosition: 'center 42%',
  },
  {
    id: 'mem-6',
    src: '/assets/photos/memory-6.jpg',
    title: 'Mandatory Mirror Check',
    date: 'GIRL GANG',
    caption: 'Because no hangout officially ends until everyone squeezes into the mirror selfie.',
    palette: ['#2d1b24', '#854e45', '#f6d594'],
    tag: 'MIRROR',
    objectPosition: 'center 30%',
  },
];

export const SECRET_LETTER = {
  salutation: 'Dearest Mudra,',
  dateStamp: 'EDITION 019 • SPECIAL RELEASE',
  paragraphs: [
    'Happy 19th Birthday to someone who manages to be quiet, observant, endlessly kind, and secretly hilarious all at the exact same time.',
    'Today we wanted to pause the jokes, the roasting, and the little surprises just to tell you something simple: you genuinely make the people around you feel lighter just by being yourself.',
    'There is something really rare about the warmth you carry — the way you listen, the way you care without needing to announce it, and the quiet strength behind every smile.',
    'As you step into nineteen, we hope this year brings you bold dreams, peaceful mornings, unforgettable adventures, proud milestones, and friendships that feel like home.',
    'Never doubt how bright your story is going to be. Keep being effortlessly you — small package, unstoppable energy, and a heart that deserves the very best.',
  ],
  closing: 'Always cheering for you,',
  signature: 'Your Birthday Crew',
};
