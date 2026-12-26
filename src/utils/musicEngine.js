/**
 * Cinematic background music engine for MUDRA 019.
 * Uses a custom `/assets/audio/bg-music.mp3` if present, otherwise renders a
 * warm dreamy ambient piano/music-box score via Web Audio API.
 * Supports smooth ducking during narration and clean pausing during video playback.
 */

const MOOD_SCALES = {
  intro: [261.63, 329.63, 392.0, 493.88, 523.25, 659.25], // Cmaj7 dreamy
  dashboard: [220.0, 261.63, 329.63, 392.0, 440.0, 523.25], // Am7 curious
  roast: [293.66, 349.23, 440.0, 523.25, 587.33], // Dm7 playful
  vault: [196.0, 246.94, 293.66, 369.99, 392.0], // Gmaj7 cinematic
  memories: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25], // warm pentatonic
  letter: [220.0, 246.94, 261.63, 329.63, 392.0, 440.0], // tender emotional
  finale: [261.63, 329.63, 392.0, 523.25, 659.25, 783.99], // uplifting bright
};

class CinematicMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.started = false;
    this.muted = false;
    this.pausedByVideo = false;
    this.ducked = false;
    this.mood = 'intro';
    this.intervalId = null;
    this.step = 0;
    this.customAudio = null;
    this.usingCustom = false;
    this.customChecked = false;
    this.baseVolume = 0.22;
    this.duckedVolume = 0.055;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getTargetVolume() {
    if (this.muted || this.pausedByVideo) return 0;
    return this.ducked ? this.duckedVolume : this.baseVolume;
  }

  applyGain(fadeSeconds = 0.55) {
    const target = this.getTargetVolume();

    if (this.usingCustom && this.customAudio) {
      const startVol = this.customAudio.volume;
      const steps = 12;
      const stepMs = (fadeSeconds * 1000) / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += 1;
        const ratio = Math.min(1, current / steps);
        const nextVol = startVol + (target - startVol) * ratio;
        this.customAudio.volume = Math.max(0, Math.min(1, nextVol));
        if (current >= steps) {
          clearInterval(timer);
          if (this.pausedByVideo) {
            this.customAudio.pause();
          }
        }
      }, stepMs);
      if (!this.pausedByVideo && !this.muted && this.customAudio.paused && this.started) {
        this.customAudio.play().catch(() => {});
      }
      return;
    }

    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const safeTarget = Math.max(0.0001, target);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(safeTarget, now + fadeSeconds);
  }

  async start(customPath = '/assets/audio/bg-music.mp3') {
    if (this.started) {
      this.applyGain(0.4);
      return;
    }
    this.started = true;

    if (!this.customChecked && customPath && typeof window !== 'undefined') {
      this.customChecked = true;
      try {
        const res = await fetch(customPath, { method: 'HEAD' });
        if (res.ok && (res.headers.get('content-type') || '').includes('audio')) {
          const audio = new Audio(customPath);
          audio.loop = true;
          audio.volume = 0;
          this.customAudio = audio;
          this.usingCustom = true;
          await audio.play();
          this.applyGain(1.0);
          return;
        }
      } catch {
        // Fallback silently to built-in Web Audio cinematic score
      }
    }

    this.startSynthesizedScore();
  }

  startSynthesizedScore() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.applyGain(1.1);
    const playNote = () => {
      if (!this.started || this.muted || this.pausedByVideo) return;
      if (ctx.state === 'suspended') return;

      const scale = MOOD_SCALES[this.mood] || MOOD_SCALES.intro;
      const now = ctx.currentTime;

      // Gentle bell/piano arpeggio note
      const pattern = [0, 2, 4, 3, 1, 4, 2, 5];
      const noteIdx = pattern[this.step % pattern.length] % scale.length;
      const freq = scale[noteIdx];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.24, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 2.75);

      // Soft warm pad root every 4 beats
      if (this.step % 4 === 0) {
        const pad = ctx.createOscillator();
        const padGain = ctx.createGain();
        pad.type = 'triangle';
        pad.frequency.setValueAtTime(scale[0] / 2, now);
        padGain.gain.setValueAtTime(0.0001, now);
        padGain.gain.exponentialRampToValueAtTime(0.11, now + 0.9);
        padGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
        pad.connect(padGain);
        padGain.connect(this.masterGain);
        pad.start(now);
        pad.stop(now + 4.6);
      }

      this.step += 1;
    };

    playNote();
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(playNote, 980);
  }

  setMood(mood) {
    if (MOOD_SCALES[mood]) {
      this.mood = mood;
    }
  }

  setDucked(ducked) {
    if (this.ducked === ducked) return;
    this.ducked = ducked;
    this.applyGain(ducked ? 0.35 : 0.75);
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    this.applyGain(0.3);
  }

  setPausedForVideo(paused) {
    this.pausedByVideo = Boolean(paused);
    this.applyGain(0.35);
  }
}

export const musicEngine = new CinematicMusicEngine();
