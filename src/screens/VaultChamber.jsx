import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Film, Pause, Play } from 'lucide-react';
import QuizCard from '../components/QuizCard.jsx';
import { BIRTHDAY_CONFIG, QUIZZES } from '../data/birthdayConfig.js';
import { NARRATION_SEQUENCES } from '../data/narrationScript.js';
import { narrationEngine } from '../utils/narrationEngine.js';
import { musicEngine } from '../utils/musicEngine.js';
import { fireUnlockConfetti } from '../utils/confetti.js';
import { playChime, playGentleWrong } from '../utils/soundEffects.js';

const REEL_SLIDES = [
  { tag: 'OPENING TITLE', title: 'A FILM FOR MUDRA TANDEL', sub: 'Edition 019 • Special Premiere' },
  { tag: 'ACT I', title: 'Quiet Presence. Unforgettable Vibe.', sub: 'Somehow calming & chaotic at the same time' },
  { tag: 'ACT II', title: 'Small Package. Big Dhamaka.', sub: 'Approved by everyone who knows her' },
  { tag: 'FINALE', title: 'Happy 19th Birthday, Mudraaa!', sub: 'The best chapters are still ahead ✨' },
];

export default function VaultChamber({ isCompleted, onComplete, onBack, onNext }) {
  const videoRef = useRef(null);
  const [hasRealVideo, setHasRealVideo] = useState(true);
  const [videoMeta, setVideoMeta] = useState({ width: 1080, height: 1920 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoEnded, setVideoEnded] = useState(isCompleted);
  const [reelIndex, setReelIndex] = useState(0);
  const [reelProgress, setReelProgress] = useState(0);
  const [quizRevealed, setQuizRevealed] = useState(isCompleted);

  const isPortrait =
    videoMeta.width > 0 && videoMeta.height > 0 && videoMeta.height > videoMeta.width;
  const videoAspect =
    videoMeta.width > 0 && videoMeta.height > 0
      ? `${videoMeta.width} / ${videoMeta.height}`
      : '9 / 16';

  useEffect(() => {
    musicEngine.setMood('vault');
    narrationEngine.preloadLikelyClips([
      'vault_intro_01',
      'vault_intro_02',
      'vault_after_01',
      'vault_after_02',
      'vault_quiz_01',
      'vault_wrong_01',
      'vault_correct_01',
    ]);

    if (!isCompleted) {
      narrationEngine.playSequence(NARRATION_SEQUENCES.vaultBeforeVideo);
    }

    return () => {
      musicEngine.setPausedForVideo(false);
    };
  }, [isCompleted]);

  // Built-in animated tribute reel timer if no custom MP4 is present
  useEffect(() => {
    if (hasRealVideo || !isPlaying) return undefined;

    const totalMs = 14000;
    const stepMs = 100;
    const timer = setInterval(() => {
      setReelProgress((prev) => {
        const next = prev + (stepMs / totalMs) * 100;
        const slideIdx = Math.min(
          REEL_SLIDES.length - 1,
          Math.floor((next / 100) * REEL_SLIDES.length),
        );
        setReelIndex(slideIdx);
        if (next >= 100) {
          clearInterval(timer);
          setIsPlaying(false);
          musicEngine.setPausedForVideo(false);
          handleFilmEnded();
          return 100;
        }
        return next;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [hasRealVideo, isPlaying]);

  const handleStartFilm = () => {
    // Do NOT overlap narration or bg music with the birthday film!
    narrationEngine.stop();
    musicEngine.setPausedForVideo(true);
    setVideoEnded(false);

    if (hasRealVideo && videoRef.current) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
      return;
    }

    if (reelProgress >= 100) {
      setReelProgress(0);
      setReelIndex(0);
    }
    setIsPlaying(true);
  };

  const handlePauseFilm = () => {
    if (hasRealVideo && videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    musicEngine.setPausedForVideo(false);
  };

  const handleFilmEnded = () => {
    setIsPlaying(false);
    setVideoEnded(true);
    musicEngine.setPausedForVideo(false);
    playChime('soft');
    narrationEngine.playSequence(NARRATION_SEQUENCES.vaultAfterVideo);
  };

  const handleShowQuiz = () => {
    setQuizRevealed(true);
    playChime('soft');
    if (!isCompleted) {
      narrationEngine.playSequence(NARRATION_SEQUENCES.vaultBeforeQuiz);
    }
  };

  const handleWrong = () => {
    playGentleWrong();
    narrationEngine.playSequence(NARRATION_SEQUENCES.vaultWrong);
  };

  const handleCorrect = () => {
    playChime('unlock');
    fireUnlockConfetti();
    onComplete();
    narrationEngine.playSequence(NARRATION_SEQUENCES.vaultCorrect);
  };

  return (
    <section className="page-container">
      <button type="button" onClick={onBack} className="btn-ghost" style={{ marginBottom: '1.35rem' }}>
        <ArrowLeft size={15} />
        Back to Dashboard
      </button>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '1.8rem' }}
      >
        <span className="stamp-badge" style={{ marginBottom: '0.8rem' }}>
          <Film size={12} />
          File 002 • Restricted Screening
        </span>
        <h2
          className="font-display gold-text"
          style={{ fontSize: 'clamp(1.9rem, 4.4vw, 2.9rem)', marginBottom: '0.5rem' }}
        >
          The Cinematic Vault
        </h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '620px', lineHeight: 1.65 }}>
          Lights dimmed, background music paused, narration standing by — enjoy the birthday
          screening made just for you.
        </p>
      </motion.div>

      {/* Theater Screening Frame — adapts to exact video ratio with zero cropping */}
      <div
        className="glass-panel"
        style={{
          borderRadius: '26px',
          overflow: 'hidden',
          margin: '0 auto',
          width: '100%',
          maxWidth: isPortrait ? '390px' : '960px',
          borderColor: isPlaying ? 'rgba(246,213,148,0.52)' : 'rgba(246,213,148,0.28)',
          background: '#05060b',
          boxShadow: isPlaying
            ? '0 26px 90px rgba(0,0,0,0.8), 0 0 70px rgba(246,213,148,0.16)'
            : '0 24px 80px rgba(0,0,0,0.72), 0 0 40px rgba(246,213,148,0.08)',
        }}
      >
        <div
          style={{
            position: 'relative',
            aspectRatio: hasRealVideo ? videoAspect : '16 / 9',
            width: '100%',
            maxHeight: isPortrait ? '70vh' : '72vh',
            margin: '0 auto',
            background: '#05060b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {hasRealVideo ? (
            <video
              ref={videoRef}
              src={BIRTHDAY_CONFIG.birthdayVideoPath}
              controls
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => {
                const v = e.currentTarget;
                if (v.videoWidth && v.videoHeight) {
                  setVideoMeta({ width: v.videoWidth, height: v.videoHeight });
                }
              }}
              onError={() => setHasRealVideo(false)}
              onPlay={() => {
                narrationEngine.stop();
                musicEngine.setPausedForVideo(true);
                setIsPlaying(true);
              }}
              onPause={() => {
                setIsPlaying(false);
                musicEngine.setPausedForVideo(false);
              }}
              onEnded={handleFilmEnded}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
                background: '#05060b',
              }}
            />
          ) : (
            <div style={{ textAlign: 'center', padding: '1.5rem', maxWidth: '580px' }}>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  color: '#f6d594',
                  display: 'block',
                  marginBottom: '0.75rem',
                }}
              >
                {REEL_SLIDES[reelIndex].tag}
              </span>
              <motion.h3
                key={reelIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display rose-gold-text"
                style={{
                  fontSize: 'clamp(1.6rem, 4vw, 2.7rem)',
                  lineHeight: 1.15,
                  marginBottom: '0.65rem',
                }}
              >
                {REEL_SLIDES[reelIndex].title}
              </motion.h3>
              <p style={{ color: 'rgba(251,246,238,0.75)', fontSize: '0.96rem' }}>
                {REEL_SLIDES[reelIndex].sub}
              </p>

              <p
                className="font-mono"
                style={{
                  marginTop: '1.4rem',
                  fontSize: '0.66rem',
                  color: 'rgba(251,246,238,0.38)',
                }}
              >
                Drop a real video at public/assets/video/birthday-film.mp4 anytime to replace this reel
              </p>
            </div>
          )}
        </div>

        {/* Theater Controls Bar (for built-in reel) */}
        {!hasRealVideo && (
          <div
            style={{
              padding: '0.95rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(10, 11, 20, 0.92)',
            }}
          >
            <button
              type="button"
              onClick={isPlaying ? handlePauseFilm : handleStartFilm}
              className="btn-gold"
              style={{ width: 'auto', padding: '0.6rem 1.2rem', fontSize: '0.84rem' }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
              {isPlaying ? 'Pause Film' : videoEnded ? 'Replay Film' : 'Play Birthday Film'}
            </button>

            <div
              style={{
                flex: 1,
                height: '6px',
                borderRadius: '99px',
                background: 'rgba(255,255,255,0.1)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${reelProgress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #f7bfd0, #f6d594)',
                  transition: 'width 0.1s linear',
                }}
              />
            </div>

            <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
              {Math.round(reelProgress)}%
            </span>
          </div>
        )}
      </div>

      {!quizRevealed ? (
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <button type="button" onClick={handleShowQuiz} className="btn-gold">
            {videoEnded ? 'Continue to Next Question' : 'Skip Ahead to Quiz'}
            <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <QuizCard
          quiz={QUIZZES.vault}
          alreadySolved={isCompleted}
          onWrong={handleWrong}
          onCorrect={handleCorrect}
          successLabel="File 002 Verified — Classified Memories is now unlocked!"
        />
      )}

      {isCompleted && (
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" onClick={onNext} className="btn-gold">
            Enter File 003: Classified Memories
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
