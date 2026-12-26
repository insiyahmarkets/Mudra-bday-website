import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Camera, Heart, X } from 'lucide-react';
import QuizCard from '../components/QuizCard.jsx';
import { MEMORY_PHOTOS, QUIZZES } from '../data/birthdayConfig.js';
import {
  MEMORY_PHOTO_REACTIONS,
  NARRATION_SEQUENCES,
} from '../data/narrationScript.js';
import { narrationEngine } from '../utils/narrationEngine.js';
import { musicEngine } from '../utils/musicEngine.js';
import { fireUnlockConfetti } from '../utils/confetti.js';
import { playChime, playGentleWrong } from '../utils/soundEffects.js';

function PhotoVisual({ photo, large = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          background: '#12101a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Soft blurred ambient backdrop fills empty space so portrait & landscape both look framed */}
        <img
          src={photo.src}
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-10%',
            width: '120%',
            height: '120%',
            objectFit: 'cover',
            filter: 'blur(18px) brightness(0.55) saturate(1.1)',
            transform: 'scale(1.05)',
            pointerEvents: 'none',
          }}
        />
        <img
          src={photo.src}
          alt={photo.title}
          onError={() => setImgFailed(true)}
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center center',
            display: 'block',
          }}
        />
      </div>
    );
  }

  // Graceful cinematic gradient card until user places real photos in public/assets/photos/
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(145deg, ${photo.palette[0]} 0%, ${photo.palette[1]} 58%, ${photo.palette[2]} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      <Camera
        size={large ? 44 : 30}
        color="rgba(255,248,236,0.82)"
        style={{ marginBottom: '0.6rem' }}
      />
      <span
        className="font-mono"
        style={{
          fontSize: large ? '0.78rem' : '0.66rem',
          letterSpacing: '0.16em',
          color: 'rgba(255,248,236,0.85)',
        }}
      >
        {photo.tag}
      </span>
      <span
        style={{
          marginTop: '0.45rem',
          fontSize: large ? '0.82rem' : '0.72rem',
          color: 'rgba(255,248,236,0.68)',
        }}
      >
        Add {photo.src.split('/').pop()}
      </span>
    </div>
  );
}

export default function MemoriesChamber({ isCompleted, onComplete, onBack, onNext }) {
  const [activePhoto, setActivePhoto] = useState(null);
  const [openedCount, setOpenedCount] = useState(0);
  const [quizRevealed, setQuizRevealed] = useState(isCompleted);

  useEffect(() => {
    musicEngine.setMood('memories');
    narrationEngine.preloadLikelyClips([
      'mem_intro_01',
      'mem_intro_02',
      'mem_intro_03',
      'mem_intro_04',
      'mem_photo_01',
      'mem_photo_02',
      'mem_photo_03',
      'mem_quiz_01',
      'mem_correct_01',
      'mem_correct_02',
    ]);
    if (!isCompleted) {
      narrationEngine.playSequence(NARRATION_SEQUENCES.memoriesIntro);
    }
  }, [isCompleted]);

  const handleOpenPhoto = (photo) => {
    setActivePhoto(photo);
    const nextCount = openedCount + 1;
    setOpenedCount(nextCount);
    playChime('soft');

    // Occasionally trigger short heartfelt photo reactions (first open guaranteed, then varied)
    narrationEngine.triggerFromPool(MEMORY_PHOTO_REACTIONS, 'memoryPhotos', {
      cooldownMs: 3200,
      chance: nextCount === 1 ? 1 : 0.65,
    });
  };

  const handleShowQuiz = () => {
    setQuizRevealed(true);
    playChime('soft');
    if (!isCompleted) {
      narrationEngine.playSequence(NARRATION_SEQUENCES.memoriesBeforeQuiz);
    }
  };

  const handleWrong = () => {
    playGentleWrong();
    narrationEngine.playSequence(NARRATION_SEQUENCES.memoriesWrong);
  };

  const handleCorrect = () => {
    playChime('unlock');
    fireUnlockConfetti();
    onComplete();
    narrationEngine.playSequence(NARRATION_SEQUENCES.memoriesCorrect);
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
        style={{ marginBottom: '2rem' }}
      >
        <span className="stamp-badge" style={{ marginBottom: '0.8rem' }}>
          <Heart size={12} />
          File 003 • Permanent Archive
        </span>
        <h2
          className="font-display rose-gold-text"
          style={{ fontSize: 'clamp(1.9rem, 4.4vw, 2.9rem)', marginBottom: '0.5rem' }}
        >
          Classified Memories
        </h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '620px', lineHeight: 1.65 }}>
          Take your time with each snapshot. Tap any frame to enlarge it inside the memory
          vault.
        </p>
      </motion.div>

      {/* Polaroid Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.35rem',
        }}
      >
        {MEMORY_PHOTOS.map((photo, idx) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => handleOpenPhoto(photo)}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            whileHover={{ y: -6, rotate: idx % 2 === 0 ? -1.2 : 1.2 }}
            style={{
              background: '#f8f2e8',
              color: '#261f24',
              borderRadius: '10px',
              padding: '0.7rem 0.7rem 1.25rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 18px 42px rgba(0,0,0,0.48)',
              textAlign: 'left',
              transform: `rotate(${idx % 2 === 0 ? -0.9 : 0.9}deg)`,
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                borderRadius: '6px',
                overflow: 'hidden',
                marginBottom: '0.75rem',
              }}
            >
              <PhotoVisual photo={photo} />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                padding: '0 0.15rem',
              }}
            >
              <span className="font-hand" style={{ fontSize: '1.32rem', fontWeight: 700 }}>
                {photo.title}
              </span>
              <span
                className="font-mono"
                style={{ fontSize: '0.62rem', color: '#7e6a6e', letterSpacing: '0.08em' }}
              >
                {photo.date}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: 'rgba(5, 6, 12, 0.84)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
              style={{
                width: '100%',
                maxWidth: '520px',
                borderRadius: '22px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close memory photo"
                style={{
                  position: 'absolute',
                  top: '0.8rem',
                  right: '0.8rem',
                  zIndex: 10,
                  width: '36px',
                  height: '36px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.22)',
                  background: 'rgba(8,9,16,0.7)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              <div style={{ width: '100%', aspectRatio: '4 / 3' }}>
                <PhotoVisual photo={activePhoto} large />
              </div>

              <div style={{ padding: '1.25rem 1.4rem' }}>
                <span
                  className="font-mono"
                  style={{ fontSize: '0.68rem', color: '#f6d594', letterSpacing: '0.14em' }}
                >
                  {activePhoto.date}
                </span>
                <h3
                  className="font-display"
                  style={{ fontSize: '1.5rem', margin: '0.25rem 0 0.45rem' }}
                >
                  {activePhoto.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                  {activePhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!quizRevealed ? (
        <div style={{ marginTop: '2.2rem', textAlign: 'center' }}>
          <button type="button" onClick={handleShowQuiz} className="btn-gold">
            Unlock Final Memory Question
            <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <QuizCard
          quiz={QUIZZES.memories}
          alreadySolved={isCompleted}
          onWrong={handleWrong}
          onCorrect={handleCorrect}
          successLabel="Memory File Unlocked — File 004: The Secret Letter is ready!"
        />
      )}

      {isCompleted && (
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" onClick={onNext} className="btn-gold">
            Open File 004: The Secret Letter
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
