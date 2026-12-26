/**
 * Generates consistent AI female Indian English voice-over MP3 clips for
 * MUDRA 019 directly into `public/assets/audio/<id>.mp3`.
 *
 * Uses `msedge-tts` with `en-IN-NeerjaExpressiveNeural` (falls back to
 * `en-IN-NeerjaNeural` if needed) so every line sounds warm, natural, and
 * expressive with one consistent female narrator voice.
 *
 * Run: node scripts/generate-voiceovers.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { ALL_NARRATION_LINES, VOICE_PROFILE } from '../src/data/narrationScript.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/assets/audio');

const EMOTION_PROSODY = {
  warm: { rate: '+14%', pitch: '+3Hz' },
  playful: { rate: '+18%', pitch: '+8Hz' },
  suspense: { rate: '+8%', pitch: '-2Hz' },
  emotional: { rate: '+4%', pitch: '-1Hz' },
  excited: { rate: '+20%', pitch: '+10Hz' },
  gentle: { rate: '+6%', pitch: '+1Hz' },
};

async function createTTS(voiceName) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  return tts;
}

async function generateOne(tts, entry) {
  const outPath = path.join(OUT_DIR, `${entry.id}.mp3`);
  const prosody = EMOTION_PROSODY[entry.emotion] || EMOTION_PROSODY.warm;
  const escaped = entry.text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const { audioStream } = tts.toStream(escaped, {
    rate: prosody.rate,
    pitch: prosody.pitch,
  });

  await new Promise((resolve, reject) => {
    const chunks = [];
    audioStream.on('data', (chunk) => chunks.push(chunk));
    audioStream.on('end', () => {
      fs.writeFileSync(outPath, Buffer.concat(chunks));
      resolve();
    });
    audioStream.on('error', reject);
  });

  return outPath;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let voiceName = VOICE_PROFILE.preferredEdgeVoice;
  let tts;
  try {
    console.log(`Initializing voice: ${voiceName}`);
    tts = await createTTS(voiceName);
  } catch (err) {
    console.warn(`Voice ${voiceName} unavailable (${err.message}), trying fallback...`);
    voiceName = VOICE_PROFILE.fallbackEdgeVoice;
    tts = await createTTS(voiceName);
  }

  const onlyIds = process.argv.slice(2);
  const targets =
    onlyIds.length > 0
      ? ALL_NARRATION_LINES.filter((entry) => onlyIds.includes(entry.id))
      : ALL_NARRATION_LINES;

  console.log(`Generating ${targets.length} clips using ${voiceName}...`);
  let ok = 0;
  for (const entry of targets) {
    try {
      await generateOne(tts, entry);
      ok += 1;
      console.log(`  [${ok}/${targets.length}] ${entry.id}.mp3`);
    } catch (err) {
      console.error(`  FAILED ${entry.id}: ${err.message}`);
    }
  }

  console.log(`Done! Generated ${ok}/${targets.length} audio files in ${OUT_DIR}`);
  process.exit(0);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
