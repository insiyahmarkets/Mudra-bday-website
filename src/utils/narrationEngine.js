/**
 * ============================================================================
 * MUDRA 019 — CINEMATIC FEMALE NARRATION ENGINE
 * ============================================================================
 * Features:
 * - Plays pre-generated AI female voice MP3s from `/assets/audio/<id>.mp3`
 * - Seamless fallback to a single consistent female SpeechSynthesis voice
 * - Zero overlap: cleanly cancels/queues lines with natural emotional pauses
 * - Automatic background music ducking & gentle resume
 * - Always emits live captions/subtitles even when audio is muted
 * - Supports Replay, Mute/Unmute, Video suspension, and dynamic reactions
 * ============================================================================
 */

import {
  ALL_NARRATION_LINES,
  DYNAMIC_REACTIONS,
  EMOTION_STYLES,
  VOICE_PROFILE,
} from '../data/narrationScript.js';
import { musicEngine } from './musicEngine.js';

class NarrationEngine {
  constructor() {
    this.listeners = new Set();
    this.audioAvailability = new Map(); // id -> boolean
    this.audioCache = new Map(); // id -> HTMLAudioElement
    this.selectedBrowserVoice = null;
    this.voiceSearchDone = false;
    this.currentAudio = null;
    this.muted = false;
    this.unlocked = false;
    this.runToken = 0;
    this.activeTimeout = null;
    this.lastSequence = [];
    this.lastLine = null;
    this.lastDynamicByPool = new Map();
    this.lastReactionTime = 0;
    this.state = {
      isSpeaking: false,
      currentLine: null,
      captionText: '',
      emotion: 'warm',
      muted: false,
      unlocked: false,
      source: 'idle', // 'mp3' | 'speech' | 'caption' | 'idle'
    };

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        this.voiceSearchDone = false;
        this.pickConsistentFemaleVoice();
      });
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => this.listeners.delete(listener);
  }

  emit(patch) {
    this.state = { ...this.state, ...patch };
    const snapshot = { ...this.state };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  unlock() {
    if (!this.unlocked) {
      this.unlocked = true;
      this.emit({ unlocked: true });
      this.pickConsistentFemaleVoice();
      // Gently warm up preload check in background
      this.preloadLikelyClips(['intro_01', 'intro_02', 'intro_03', 'intro_04', 'intro_05']);
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.currentAudio) {
      this.currentAudio.muted = this.muted;
    }
    if (this.muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.muted) {
      musicEngine.setDucked(false);
    }
    this.emit({ muted: this.muted });
  }

  pickConsistentFemaleVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    if (this.voiceSearchDone && this.selectedBrowserVoice) return this.selectedBrowserVoice;

    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    // 1. Exact preferred names first
    for (const preferred of VOICE_PROFILE.preferredBrowserVoices) {
      const exact = voices.find((v) => v.name.toLowerCase().includes(preferred.toLowerCase()));
      if (exact) {
        this.selectedBrowserVoice = exact;
        this.voiceSearchDone = true;
        return exact;
      }
    }

    // 2. Any Indian English female voice
    const inFemale = voices.find(
      (v) =>
        /en-in/i.test(v.lang) &&
        /(neerja|heera|priya|ananya|kavya|female|woman|zira|aria)/i.test(v.name),
    );
    if (inFemale) {
      this.selectedBrowserVoice = inFemale;
      this.voiceSearchDone = true;
      return inFemale;
    }

    // 3. Any Indian English voice
    const enIn = voices.find((v) => /en-in/i.test(v.lang));
    if (enIn) {
      this.selectedBrowserVoice = enIn;
      this.voiceSearchDone = true;
      return enIn;
    }

    // 4. Any natural female English voice
    const female = voices.find(
      (v) =>
        /^en/i.test(v.lang) &&
        /(female|zira|aria|jenny|sonia|samantha|karen|moira|tessa|hazel|susan|veena|raveena)/i.test(
          v.name,
        ),
    );
    this.selectedBrowserVoice = female || voices.find((v) => /^en/i.test(v.lang)) || voices[0];
    this.voiceSearchDone = true;
    return this.selectedBrowserVoice;
  }

  async checkAudioAvailable(line) {
    if (!line?.audioFile) return false;
    if (this.audioAvailability.has(line.id)) {
      return this.audioAvailability.get(line.id);
    }

    // Optimistically assume MP3 exists and preload via HTMLAudioElement to avoid redundant HEAD probes.
    // If playback fails, playMp3() marks it unavailable and falls back seamlessly to SpeechSynthesis.
    if (!this.audioCache.has(line.id)) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.src = `${line.audioFile}?v=2`;
      audio.onerror = () => {
        this.audioAvailability.set(line.id, false);
      };
      this.audioCache.set(line.id, audio);
    }
    this.audioAvailability.set(line.id, true);
    return true;
  }

  preloadLikelyClips(ids = []) {
    ids.forEach((id) => {
      const found = ALL_NARRATION_LINES.find((entry) => entry.id === id);
      if (found) {
        this.checkAudioAvailable(found).catch(() => {});
      }
    });
  }

  stop() {
    this.runToken += 1;
    if (this.activeTimeout) {
      clearTimeout(this.activeTimeout);
      this.activeTimeout = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    musicEngine.setDucked(false);
    this.emit({ isSpeaking: false, source: 'idle' });
  }

  /**
   * Plays an ordered array of line objects (or a single line object).
   * Returns a Promise that resolves when the sequence finishes or is cancelled.
   */
  async playSequence(linesInput, options = {}) {
    const lines = Array.isArray(linesInput) ? linesInput.filter(Boolean) : [linesInput].filter(Boolean);
    if (lines.length === 0) return;

    this.stop();
    const token = this.runToken;
    this.lastSequence = lines;
    const keepCaptionMs = options.keepCaptionMs ?? 2400;

    // Pre-check availability of upcoming clips in parallel
    if (this.unlocked && !this.muted) {
      await Promise.all(lines.map((l) => this.checkAudioAvailable(l)));
    }
    if (token !== this.runToken) return;

    for (let i = 0; i < lines.length; i += 1) {
      if (token !== this.runToken) return;
      const line = lines[i];
      this.lastLine = line;

      const emotion = line.emotion || 'warm';
      const emotionStyle = EMOTION_STYLES[emotion] || EMOTION_STYLES.warm;

      this.emit({
        isSpeaking: true,
        currentLine: line,
        captionText: line.text,
        emotion,
      });

      if (this.unlocked && !this.muted) {
        musicEngine.setDucked(true);
        const hasMp3 = await this.checkAudioAvailable(line);
        if (token !== this.runToken) return;

        if (hasMp3) {
          await this.playMp3(line, token);
        } else {
          await this.playSpeechSynthesis(line, emotionStyle, token);
        }
      } else {
        // Muted or before first click: still display readable cinematic captions!
        this.emit({ source: 'caption' });
        const readingMs = Math.max(2100, Math.min(5400, line.text.length * 46));
        await this.wait(readingMs, token);
      }

      if (token !== this.runToken) return;

      // Natural pause between sentences
      const pauseMs = i < lines.length - 1 ? line.pauseAfterMs || emotionStyle.pauseAfterMs : 120;
      await this.wait(pauseMs, token);
    }

    if (token !== this.runToken) return;
    musicEngine.setDucked(false);
    this.emit({ isSpeaking: false, source: 'idle' });

    if (keepCaptionMs > 0) {
      this.activeTimeout = setTimeout(() => {
        if (token === this.runToken) {
          this.emit({ captionText: '' });
        }
      }, keepCaptionMs);
    }
  }

  playMp3(line, token) {
    return new Promise((resolve) => {
      if (token !== this.runToken) {
        resolve();
        return;
      }

      let audio = this.audioCache.get(line.id);
      if (!audio) {
        audio = new Audio(`${line.audioFile}?v=2`);
        this.audioCache.set(line.id, audio);
      }
      try {
        audio.currentTime = 0;
      } catch {
        // ignore seek errors before metadata
      }
      audio.volume = 0.96;
      audio.muted = this.muted;
      this.currentAudio = audio;
      this.emit({ source: 'mp3' });

      const finish = () => {
        audio.onended = null;
        audio.onerror = null;
        if (this.currentAudio === audio) this.currentAudio = null;
        resolve();
      };

      audio.onended = finish;
      audio.onerror = async () => {
        // If asset fails at playback time, seamlessly fall back to SpeechSynthesis
        this.audioAvailability.set(line.id, false);
        audio.onended = null;
        audio.onerror = null;
        if (this.currentAudio === audio) this.currentAudio = null;
        const emotionStyle = EMOTION_STYLES[line.emotion] || EMOTION_STYLES.warm;
        await this.playSpeechSynthesis(line, emotionStyle, token);
        resolve();
      };

      audio.play().catch(async () => {
        audio.onended = null;
        audio.onerror = null;
        if (this.currentAudio === audio) this.currentAudio = null;
        const emotionStyle = EMOTION_STYLES[line.emotion] || EMOTION_STYLES.warm;
        await this.playSpeechSynthesis(line, emotionStyle, token);
        resolve();
      });
    });
  }

  playSpeechSynthesis(line, emotionStyle, token) {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || token !== this.runToken) {
        resolve();
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(line.text);
        const voice = this.pickConsistentFemaleVoice();
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang || 'en-IN';
        } else {
          utterance.lang = 'en-IN';
        }
        utterance.rate = emotionStyle.rate ?? 0.95;
        utterance.pitch = emotionStyle.pitch ?? 1.04;
        utterance.volume = 0.95;

        this.emit({ source: 'speech' });

        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          resolve();
        };

        // Safety timer in case some browsers never fire onend
        const safetyMs = Math.max(4000, line.text.length * 105);
        const timer = setTimeout(done, safetyMs);

        utterance.onend = () => {
          clearTimeout(timer);
          done();
        };
        utterance.onerror = () => {
          clearTimeout(timer);
          done();
        };

        window.speechSynthesis.speak(utterance);
      } catch {
        resolve();
      }
    });
  }

  wait(ms, token) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        resolve();
      }, ms);
      if (token !== this.runToken) {
        clearTimeout(timer);
        resolve();
      }
    });
  }

  replayCurrent() {
    this.unlock();
    if (this.lastLine) {
      this.playSequence([this.lastLine]);
    } else if (this.lastSequence.length > 0) {
      this.playSequence(this.lastSequence);
    }
  }

  /**
   * Context-aware dynamic narrator line with cooldown & non-repeating variety.
   */
  triggerDynamicReaction(poolKey, { cooldownMs = 5500, chance = 1 } = {}) {
    const pool = DYNAMIC_REACTIONS[poolKey];
    if (!pool || pool.length === 0) return false;
    const now = Date.now();
    if (now - this.lastReactionTime < cooldownMs) return false;
    if (Math.random() > chance) return false;

    const prevId = this.lastDynamicByPool.get(poolKey);
    const candidates = pool.length > 1 ? pool.filter((item) => item.id !== prevId) : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];

    this.lastDynamicByPool.set(poolKey, chosen.id);
    this.lastReactionTime = now;
    this.playSequence([chosen]);
    return true;
  }

  /**
   * Plays one non-repeating line from a custom pool (e.g., memory photo clicks)
   */
  triggerFromPool(pool, poolKey = 'custom', { cooldownMs = 2800, chance = 0.72 } = {}) {
    if (!pool || pool.length === 0) return false;
    const now = Date.now();
    if (now - this.lastReactionTime < cooldownMs) return false;
    if (Math.random() > chance) return false;

    const prevId = this.lastDynamicByPool.get(poolKey);
    const candidates = pool.length > 1 ? pool.filter((item) => item.id !== prevId) : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];

    this.lastDynamicByPool.set(poolKey, chosen.id);
    this.lastReactionTime = now;
    this.playSequence([chosen]);
    return true;
  }
}

export const narrationEngine = new NarrationEngine();
