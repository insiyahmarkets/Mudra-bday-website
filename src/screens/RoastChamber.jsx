import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Flame } from 'lucide-react';
import QuizCard from '../components/QuizCard.jsx';
import { QUIZZES, ROAST_SHAYARIS } from '../data/birthdayConfig.js';
import { NARRATION_SEQUENCES } from '../data/narrationScript.js';
import { narrationEngine } from '../utils/narrationEngine.js';
import { musicEngine } from '../utils/musicEngine.js';
import { fireUnlockConfetti } from '../utils/confetti.js';
import { playChime, playGentleWrong } from '../utils/soundEffects.js';

export default function RoastChamber({ isCompleted, onComplete, onBack, onNext }) {
  const [readIds, setReadIds] = useState(
    isCompleted ? ROAST_SHAYARIS.map((s) => s.id) : [],
  );
  const [quizRevealed, setQuizRevealed] = useState(isCompleted);
  const [attempts, setAttempts] = useState(0);
  const mountedAtRef = useRef(Date.now());
  const afterTriggeredRef = useRef(false);

  useEffect(() => {
    musicEngine.setMood('roast');
    mountedAtRef.current = Date.now();
    narrationEngine.preloadLikelyClips([
      'roast_after_01',
      'roast_quiz_01',
      'roast_wrong_01',
      'roast_correct_01',
    ]);
    if (!isCompleted) {
      narrationEngine.playSequence(NARRATION_SEQUENCES.roastIntro);
    }
  }, [isCompleted]);

  const handleMarkRead = (id) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === ROAST_SHAYARIS.length && !afterTriggeredRef.current && !isCompleted) {
        afterTriggeredRef.current = true;
        narrationEngine.playSequence(NARRATION_SEQUENCES.roastAfterShayaris);
      }
      return next;
    });
  };

  const handleShowQuiz = () => {
    setQuizRevealed(true);
    playChime('soft');
    if (!isCompleted) {
      narrationEngine.playSequence(NARRATION_SEQUENCES.roastBeforeQuiz);
    }
  };

  const handleWrong = () => {
    setAttempts((n) => n + 1);
    playGentleWrong();
    narrationEngine.playSequence(NARRATION_SEQUENCES.roastWrong);
  };

  const handleCorrect = () => {
    playChime('unlock');
    fireUnlockConfetti();
    onComplete();
    const solvedFast = attempts === 0 && Date.now() - mountedAtRef.current < 45000;
    const seq = solvedFast
      ? NARRATION_SEQUENCES.roastCorrect
      : NARRATION_SEQUENCES.roastCorrect;
    narrationEngine.playSequence(seq).then(() => {
      if (solvedFast) {
        narrationEngine.triggerDynamicReaction('unlockNextFile', {
          cooldownMs: 3000,
          chance: 0.65,
        });
      }
    });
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
          <Flame size={12} />
          File 001 • Confidential
        </span>
        <h2
          className="font-display rose-gold-text"
          style={{ fontSize: 'clamp(1.9rem, 4.4vw, 2.9rem)', marginBottom: '0.5rem' }}
        >
          The Roast Department
        </h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '620px', lineHeight: 1.65 }}>
          Tap each classified exhibit card to inspect the evidence. Friendly roasting only —
          we promise!
        </p>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.15rem',
        }}
      >
        {ROAST_SHAYARIS.map((card, i) => {
          const isOpen = readIds.includes(card.id);
          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => handleMarkRead(card.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="glass-panel"
              style={{
                textAlign: 'left',
                borderRadius: '20px',
                padding: '1.4rem',
                cursor: 'pointer',
                color: '#fbf6ee',
                borderColor: isOpen
                  ? 'rgba(247, 191, 208, 0.45)'
                  : 'rgba(246, 213, 148, 0.22)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '215px',
              }}
            >
              <div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.67rem',
                    letterSpacing: '0.13em',
                    color: '#f7bfd0',
                    marginBottom: '0.9rem',
                  }}
                >
                  {card.label.toUpperCase()}
                </div>

                {isOpen ? (
                  <div style={{ display: 'grid', gap: '0.32rem' }}>
                    {card.lines.map((ln) => (
                      <p
                        key={ln}
                        className="font-display"
                        style={{
                          fontSize: '1.08rem',
                          lineHeight: 1.5,
                          fontStyle: 'italic',
                          color: '#fff6ea',
                        }}
                      >
                        {ln}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      padding: '1.4rem 0',
                      color: 'rgba(251,246,238,0.56)',
                      fontSize: '0.9rem',
                    }}
                  >
                    Tap to unseal this friendly roast exhibit...
                  </div>
                )}
              </div>

              <div
                className="font-mono"
                style={{
                  marginTop: '1rem',
                  fontSize: '0.68rem',
                  color: isOpen ? 'rgba(246,213,148,0.85)' : 'rgba(251,246,238,0.4)',
                }}
              >
                {isOpen ? card.note : `Exhibit ${i + 1} of ${ROAST_SHAYARIS.length}`}
              </div>
            </motion.button>
          );
        })}
      </div>

      {!quizRevealed ? (
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <button type="button" onClick={handleShowQuiz} className="btn-gold">
            Proceed to Verification Quiz
            <ArrowRight size={16} />
          </button>
          {readIds.length < ROAST_SHAYARIS.length && (
            <p
              style={{
                marginTop: '0.6rem',
                fontSize: '0.82rem',
                color: 'var(--text-dim)',
              }}
            >
              Read all {ROAST_SHAYARIS.length} exhibits first for the narrator’s reaction!
            </p>
          )}
        </div>
      ) : (
        <QuizCard
          quiz={QUIZZES.roast}
          alreadySolved={isCompleted}
          onWrong={handleWrong}
          onCorrect={handleCorrect}
          successLabel="File 001 Verified — The Cinematic Vault is now unlocked!"
        />
      )}

      {isCompleted && (
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" onClick={onNext} className="btn-gold">
            Enter File 002: The Cinematic Vault
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
