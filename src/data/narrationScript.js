/**
 * ============================================================================
 * MUDRA 019 — CENTRAL FEMALE NARRATOR SCRIPT
 * ============================================================================
 * Every spoken line across the entire experience lives here so dialogues can
 * be edited in one place.
 *
 * Audio files are loaded from `/assets/audio/<id>.mp3` when present.
 * If an audio file is missing, the narration engine seamlessly falls back to
 * a consistent female browser SpeechSynthesis voice (with captions always on).
 * ============================================================================
 */

export const VOICE_PROFILE = {
  label: 'Female AI Narrator',
  preferredEdgeVoice: 'en-IN-NeerjaExpressiveNeural',
  fallbackEdgeVoice: 'en-IN-NeerjaNeural',
  // Used only if pre-generated MP3 assets are unavailable
  preferredBrowserVoices: [
    'Microsoft Neerja Online (Natural) - English (India)',
    'Microsoft Neerja - English (India)',
    'Microsoft Heera - English (India)',
    'Google हिन्दी',
    'Google UK English Female',
    'Microsoft Zira - English (United States)',
    'Samantha',
    'Veena',
  ],
};

export const EMOTION_STYLES = {
  warm: { rate: 1.12, pitch: 1.04, pauseAfterMs: 260, label: 'Warm', color: '#f6d594' },
  playful: { rate: 1.16, pitch: 1.08, pauseAfterMs: 220, label: 'Playful', color: '#f7a8be' },
  suspense: { rate: 1.06, pitch: 0.98, pauseAfterMs: 320, label: 'Suspense', color: '#c4b5fd' },
  emotional: { rate: 1.02, pitch: 0.99, pauseAfterMs: 360, label: 'Heartfelt', color: '#fbcfe8' },
  excited: { rate: 1.18, pitch: 1.1, pauseAfterMs: 230, label: 'Celebratory', color: '#fde68a' },
  gentle: { rate: 1.05, pitch: 1.01, pauseAfterMs: 300, label: 'Gentle', color: '#e9d5ff' },
};

/**
 * Helper to keep every line consistently shaped
 */
function line(id, text, emotion = 'warm', pauseAfterMs = null) {
  return {
    id,
    text,
    emotion,
    audioFile: `/assets/audio/${id}.mp3`,
    // Cap per-line pause tightly so narration flows naturally and briskly
    pauseAfterMs: Math.min(pauseAfterMs ?? EMOTION_STYLES[emotion]?.pauseAfterMs ?? 280, 360),
  };
}

export const NARRATION_SEQUENCES = {
  // INTRO — BEFORE THE CAKE IS OPENED
  introWelcome: [
    line(
      'intro_01',
      "Hello, hello! Is this Mudra Tandel? If yes, then congratulations! You've officially been selected for something very special.",
      'warm',
      550,
    ),
    line(
      'intro_02',
      'Today is not an ordinary day. Because today, someone very special is turning nineteen!',
      'excited',
      450,
    ),
    line('intro_03', 'Happy Birthday, Mudraaa!', 'excited', 600),
    line(
      'intro_04',
      "Now, don't just stare at the cake. There's a whole world of surprises waiting for you.",
      'playful',
      450,
    ),
    line(
      'intro_05',
      "Come on, birthday girl. Let's unlock your special day!",
      'warm',
      300,
    ),
  ],

  introCakeClick: [
    line(
      'intro_click_01',
      'Ohooo! Someone finally decided to open it! Welcome to MUDRA 019 — The Birthday Unlock.',
      'playful',
      500,
    ),
    line(
      'intro_click_02',
      'Four secret files. Four little challenges. And a whole lot of love. Are you ready?',
      'suspense',
      350,
    ),
  ],

  // DASHBOARD — FOUR LOCKED FILES
  dashboardEnter: [
    line(
      'dash_01',
      'Welcome, Agent Mudra. Your birthday mission starts now.',
      'suspense',
      500,
    ),
    line(
      'dash_02',
      "Four files are waiting for you. But there's a little twist. You can't just open them. You'll have to earn every surprise!",
      'playful',
      480,
    ),
    line('dash_03', "Let's see how well you know yourself!", 'warm', 350),
  ],

  // CHAMBER 1 — THE ROAST DEPARTMENT
  roastIntro: [
    line(
      'roast_intro_01',
      "Alright, let's begin with the most confidential file of all.",
      'suspense',
      500,
    ),
    line(
      'roast_intro_02',
      'Subject: Mudra Tandel. Known for her innocent expressions, legendary silence, and occasional Marathi warning system!',
      'playful',
      520,
    ),
    line(
      'roast_intro_03',
      "Don't worry, Mudra. This file contains only friendly roasting. We promise!",
      'playful',
      350,
    ),
  ],
  roastAfterShayaris: [
    line(
      'roast_after_01',
      'Hahaha! Feeling personally attacked? Well, the evidence speaks for itself!',
      'playful',
      400,
    ),
  ],
  roastBeforeQuiz: [
    line(
      'roast_quiz_01',
      "Now, let's test your knowledge. One question stands between you and your next surprise.",
      'suspense',
      350,
    ),
  ],
  roastWrong: [
    line(
      'roast_wrong_01',
      'Oops! Not quite, birthday girl. Give it another try!',
      'playful',
      300,
    ),
  ],
  roastCorrect: [
    line(
      'roast_correct_01',
      "Yesss! That's correct! File one successfully verified. You're doing great!",
      'excited',
      350,
    ),
  ],

  // CHAMBER 2 — THE CINEMATIC VAULT
  vaultBeforeVideo: [
    line(
      'vault_intro_01',
      "Now, it's time to sit back, relax, and enjoy something made especially for you.",
      'warm',
      500,
    ),
    line(
      'vault_intro_02',
      "Lights dimmed? Sound ready? Then let's roll the birthday film!",
      'excited',
      350,
    ),
  ],
  vaultAfterVideo: [
    line(
      'vault_after_01',
      'Well, well! The star of the show is sitting right in front of the screen!',
      'playful',
      480,
    ),
    line(
      'vault_after_02',
      'How was that, Mudra? Ready for your next surprise?',
      'warm',
      350,
    ),
  ],
  vaultBeforeQuiz: [
    line(
      'vault_quiz_01',
      "One tiny question before we move ahead. Let's see if you were paying attention!",
      'playful',
      350,
    ),
  ],
  vaultWrong: [
    line(
      'vault_wrong_01',
      'Oops! Not quite, birthday girl. Give it another try!',
      'playful',
      300,
    ),
  ],
  vaultCorrect: [
    line(
      'vault_correct_01',
      'Perfect! The cinematic vault is officially unlocked. Moving on!',
      'excited',
      350,
    ),
  ],

  // CHAMBER 3 — CLASSIFIED MEMORIES
  memoriesIntro: [
    line('mem_intro_01', 'Some moments are too precious to be forgotten.', 'emotional', 650),
    line(
      'mem_intro_02',
      'Some photographs capture a smile. Some capture an entire chapter of life.',
      'emotional',
      650,
    ),
    line(
      'mem_intro_03',
      'And some memories remind us how lucky we are to have certain people around.',
      'emotional',
      700,
    ),
    line(
      'mem_intro_04',
      'So, Mudra, take your time. These little moments are waiting for you.',
      'gentle',
      400,
    ),
  ],
  memoriesBeforeQuiz: [
    line(
      'mem_quiz_01',
      "Now, let's travel back to where one beautiful friendship chapter began.",
      'gentle',
      400,
    ),
  ],
  memoriesWrong: [
    line(
      'mem_wrong_01',
      'Oops! Not quite, birthday girl. Give it another try!',
      'playful',
      300,
    ),
  ],
  memoriesCorrect: [
    line(
      'mem_correct_01',
      'Exactly! Some beginnings are simple, but they turn into unforgettable memories.',
      'warm',
      450,
    ),
    line('mem_correct_02', 'Memory file unlocked!', 'excited', 300),
  ],

  // CHAMBER 4 — THE SECRET LETTER
  letterIntro: [
    line(
      'letter_intro_01',
      "Okay, birthday girl. We've had our fun, our jokes, and our little adventures.",
      'gentle',
      650,
    ),
    line(
      'letter_intro_02',
      "But there's one last file. And this one is a little different.",
      'emotional',
      700,
    ),
    line(
      'letter_intro_03',
      'No jokes. No roasting. Just a few words from people who genuinely wish the best for you.',
      'emotional',
      750,
    ),
    line('letter_intro_04', "Take a deep breath. This one's for you.", 'emotional', 450),
  ],
  letterOpen: [
    line('letter_open_01', 'Opening your personal birthday letter...', 'gentle', 350),
  ],
  letterAfterRead: [
    line(
      'letter_after_01',
      "And that's something we hope you always remember.",
      'emotional',
      650,
    ),
    line(
      'letter_after_02',
      'Life will get busy. Things will change. New chapters will begin. But there will always be people cheering for you.',
      'emotional',
      500,
    ),
  ],

  // FINAL CAKE CELEBRATION
  finalBuildup: [
    line(
      'final_build_01',
      "Agent Mudra, congratulations! You've successfully completed all four birthday challenges.",
      'excited',
      520,
    ),
    line(
      'final_build_02',
      'But wait... did you really think that was the end?',
      'suspense',
      650,
    ),
    line(
      'final_build_03',
      'Of course not! Every birthday deserves a proper celebration.',
      'playful',
      500,
    ),
    line(
      'final_build_04',
      'Presenting... your very own nineteen-candle birthday cake!',
      'excited',
      450,
    ),
  ],
  finalCakeAppear: [
    line('final_cake_01', 'Come on, birthday girl! Make a beautiful wish.', 'warm', 600),
    line(
      'final_cake_02',
      'Take a moment. Think about everything you dream of achieving.',
      'gentle',
      700,
    ),
    line(
      'final_cake_03',
      "And when you're ready... blow out those candles!",
      'excited',
      350,
    ),
  ],
  finalBlowOut: [
    line(
      'final_blow_01',
      "THAT'S IT! Happy nineteenth birthday, Mudra Tandel!",
      'excited',
      550,
    ),
    line(
      'final_blow_02',
      'May this year bring you beautiful adventures, amazing opportunities, endless laughter, success in everything you work towards, and countless reasons to smile.',
      'warm',
      600,
    ),
    line(
      'final_blow_03',
      'And remember... this is just the beginning of your story.',
      'emotional',
      650,
    ),
    line(
      'final_blow_04',
      'Happy Birthday once again, Mudraaa! Small Package. Big Dhamaka!',
      'excited',
      400,
    ),
  ],
};

// Photo reactions for Chamber 3
export const MEMORY_PHOTO_REACTIONS = [
  line('mem_photo_01', 'Aww, look at that memory!', 'warm', 300),
  line(
    'mem_photo_02',
    'This one deserves a permanent place in the memory vault.',
    'gentle',
    300,
  ),
  line('mem_photo_03', 'Some moments never get old, do they?', 'emotional', 300),
];

// Extra context-aware dynamic reactions (never spammed or randomly dumped all at once)
export const DYNAMIC_REACTIONS = {
  curiousLocked: [
    line('dyn_01', "Oho! Someone's getting curious!", 'playful', 300),
    line(
      'dyn_02',
      'Wait, wait! Don’t rush. The best surprises deserve a little suspense.',
      'suspense',
      300,
    ),
  ],
  quizQuickCorrect: [
    line('dyn_03', 'Aha! I knew you could do it!', 'excited', 300),
    line('dyn_04', 'That was quick! Someone is clearly excited.', 'playful', 300),
  ],
  quizChoiceHoverOrRetry: [
    line('dyn_05', 'Hmm... interesting choice, birthday girl!', 'playful', 300),
  ],
  unlockNextFile: [
    line('dyn_06', 'One more surprise? Obviously!', 'playful', 300),
    line('dyn_07', 'And the plot gets even better!', 'suspense', 300),
  ],
  emotionalShift: [
    line('dyn_08', 'Okay, this is getting emotional now.', 'emotional', 350),
  ],
  beforeFinale: [
    line('dyn_09', 'Ready for the grand finale?', 'excited', 350),
  ],
};

/**
 * Flattened list of EVERY single narration line — used by:
 *  - Preloader in narrationEngine.js
 *  - TTS batch generator script (scripts/generate-voiceovers.mjs)
 */
export const ALL_NARRATION_LINES = [
  ...Object.values(NARRATION_SEQUENCES).flat(),
  ...MEMORY_PHOTO_REACTIONS,
  ...Object.values(DYNAMIC_REACTIONS).flat(),
];

export const getLineById = (id) => ALL_NARRATION_LINES.find((entry) => entry.id === id) || null;
