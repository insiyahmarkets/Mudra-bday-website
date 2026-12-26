# MUDRA 019 — The Birthday Unlock

A cinematic, voice-narrated 19th birthday experience built for **Mudra Tandel** with React, Vite, Framer Motion, Web Audio sound design, and a consistent expressive female AI narrator.

## Features

- **Intro Screen** — Glowing interactive cake, cinematic background score, narrator greeting, and vault-opening reveal.
- **Mission Dashboard** — Four locked dossier files with sequential unlock logic, progress tracker, and curious lock-tap reactions.
- **Chamber 1: The Roast Department** — Interactive shayari exhibits with post-read roast reaction and verification quiz.
- **Chamber 2: The Cinematic Vault** — Theater screening player (supports a real MP4 or plays a built-in animated birthday title reel), automatic narration/music suspension during playback, and quiz.
- **Chamber 3: Classified Memories** — Polaroid memory vault with lightbox modal, varied heartfelt photo reactions, and friendship quiz.
- **Chamber 4: The Secret Letter** — Wax-sealed envelope opening into a quiet, un-interrupted reading experience with emotional intro/closing narration.
- **Final Cake Celebration** — Buildup narration, 19-candle interactive cake, wish prompt, blow-out smoke effect, confetti celebration, and finale narration.
- **Persistent Narrator HUD** — Replay speaker button, mute/unmute toggle, and live subtitles/captions (works even when muted).

## Customize Content

- **Shayaris, Quizzes, Photo Metadata, Letter, Video/Music paths:** Edit `src/data/birthdayConfig.js`
- **All Spoken Narrator Lines:** Edit `src/data/narrationScript.js`

## Drop In Your Real Media Assets (Optional)

- **Birthday Video:** `public/assets/video/birthday-film.mp4`
- **Memory Photos:** `public/assets/photos/memory-1.jpg` through `memory-6.jpg`
- **Custom Background Music:** `public/assets/audio/bg-music.mp3`

If these optional files are not present, the site gracefully displays artistic fallbacks and plays a built-in dreamy Web Audio score.

## Regenerate Female Voice-Over Audio Clips

Pre-generated MP3 clips live in `public/assets/audio/<line-id>.mp3`. To regenerate them after editing `src/data/narrationScript.js`:

```bash
node scripts/generate-voiceovers.mjs
```

If any MP3 file is missing, the narrator automatically falls back to a consistent female browser `SpeechSynthesis` voice while keeping captions displayed.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
