import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, MailOpen, Sparkles } from 'lucide-react';
import { SECRET_LETTER } from '../data/birthdayConfig.js';
import { NARRATION_SEQUENCES } from '../data/narrationScript.js';
import { narrationEngine } from '../utils/narrationEngine.js';
import { musicEngine } from '../utils/musicEngine.js';
import { playChime } from '../utils/soundEffects.js';
import { fireUnlockConfetti } from '../utils/confetti.js';

export default function LetterChamber({ isCompleted, onComplete, onBack, onOpenFinale }) {
  const [opened, setOpened] = useState(isCompleted);
  const [finishedReading, setFinishedReading] = useState(isCompleted);

  useEffect(() => {
    musicEngine.setMood('letter');
    narrationEngine.preloadLikelyClips([
      'letter_intro_01',
      'letter_intro_02',
      'letter_intro_03',
      'letter_intro_04',
      'letter_open_01',
      'letter_after_01',
      'letter_after_02',
    ]);
    if (!isCompleted) {
      narrationEngine.playSequence(NARRATION_SEQUENCES.letterIntro);
    }
  }, [isCompleted]);

  const handleOpenLetter = async () => {
    playChime('letter');
    setOpened(true);
    // Say "Opening your personal birthday letter..." and then leave silence so she can read calmly!
    await narrationEngine.playSequence(NARRATION_SEQUENCES.letterOpen, {
      keepCaptionMs: 1400,
    });
  };

  const handleFinishedReading = () => {
    setFinishedReading(true);
    playChime('unlock');
    fireUnlockConfetti();
    onComplete();
    narrationEngine.playSequence(NARRATION_SEQUENCES.letterAfterRead);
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
        style={{ textAlign: 'center', marginBottom: '2.2rem' }}
      >
        <span className="stamp-badge" style={{ marginBottom: '0.85rem' }}>
          <Heart size={12} />
          File 004 • Eyes Only
        </span>
        <h2
          className="font-display rose-gold-text"
          style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3rem)', marginBottom: '0.5rem' }}
        >
          The Secret Letter
        </h2>
        <p
          style={{
            color: 'var(--text-muted)',
            maxWidth: '560px',
            margin: '0 auto',
            lineHeight: 1.65,
          }}
        >
          No jokes. No roasting. Just a quiet moment with words written from the heart.
        </p>
      </motion.div>

      {!opened ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          style={{
            maxWidth: '460px',
            margin: '2rem auto',
            textAlign: 'center',
          }}
        >
          {/* Wax-sealed vintage envelope */}
          <div
            className="float-slow"
            style={{
              position: 'relative',
              background: 'linear-gradient(155deg, #f8efe2 0%, #eadac2 100%)',
              borderRadius: '18px',
              padding: '3.2rem 2rem 2.6rem',
              boxShadow: '0 28px 70px rgba(0,0,0,0.6), 0 0 60px rgba(246,213,148,0.16)',
              border: '1px solid rgba(255,255,255,0.65)',
              color: '#3c2d26',
              marginBottom: '1.8rem',
            }}
          >
            {/* Subtle envelope flap triangle */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '86px',
                background:
                  'linear-gradient(180deg, rgba(196,162,120,0.3) 0%, rgba(234,218,194,0) 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                borderRadius: '18px 18px 0 0',
              }}
            />

            {/* Wax seal */}
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '999px',
                margin: '0 auto 1.25rem',
                background: 'radial-gradient(circle at 30% 30%, #c95f7b, #81253f)',
                boxShadow: '0 8px 22px rgba(129,37,63,0.5), inset 0 2px 4px rgba(255,255,255,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffe8ee',
                fontFamily: 'Playfair Display, serif',
                fontWeight: 700,
                fontSize: '1.15rem',
                position: 'relative',
                zIndex: 2,
              }}
            >
              M
            </div>

            <span
              className="font-mono"
              style={{ fontSize: '0.68rem', letterSpacing: '0.16em', color: '#8a6b59' }}
            >
              {SECRET_LETTER.dateStamp}
            </span>
            <h3
              className="font-display"
              style={{ fontSize: '1.65rem', marginTop: '0.45rem', color: '#3b242a' }}
            >
              For Mudra Tandel
            </h3>
          </div>

          <button type="button" onClick={handleOpenLetter} className="btn-gold">
            <MailOpen size={17} />
            OPEN YOUR LETTER
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            background: 'linear-gradient(165deg, #fbf4e8 0%, #f3e6d3 100%)',
            color: '#2d2224',
            borderRadius: '22px',
            padding: 'clamp(1.75rem, 4.5vw, 3.25rem)',
            boxShadow: '0 30px 90px rgba(0,0,0,0.68), 0 0 65px rgba(246,213,148,0.14)',
            border: '1px solid rgba(255,255,255,0.75)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              paddingBottom: '1rem',
              marginBottom: '1.5rem',
              borderBottom: '1px solid rgba(122, 86, 68, 0.22)',
            }}
          >
            <span
              className="font-mono"
              style={{ fontSize: '0.68rem', letterSpacing: '0.16em', color: '#8a6258' }}
            >
              {SECRET_LETTER.dateStamp}
            </span>
            <span className="font-mono" style={{ fontSize: '0.68rem', color: '#8a6258' }}>
              READ AT YOUR OWN PACE
            </span>
          </div>

          <h3
            className="font-hand"
            style={{
              fontSize: '2.25rem',
              color: '#7a2f46',
              marginBottom: '1rem',
              fontWeight: 700,
            }}
          >
            {SECRET_LETTER.salutation}
          </h3>

          <div style={{ display: 'grid', gap: '1.05rem' }}>
            {SECRET_LETTER.paragraphs.map((para) => (
              <p
                key={para.slice(0, 24)}
                style={{
                  fontSize: '1.02rem',
                  lineHeight: 1.82,
                  color: '#342628',
                }}
              >
                {para}
              </p>
            ))}
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'right' }}>
            <p style={{ fontSize: '0.96rem', color: '#6b4f4a', marginBottom: '0.2rem' }}>
              {SECRET_LETTER.closing}
            </p>
            <p
              className="font-hand"
              style={{ fontSize: '2.1rem', color: '#7a2f46', fontWeight: 700 }}
            >
              {SECRET_LETTER.signature}
            </p>
          </div>

          <div
            style={{
              marginTop: '2.2rem',
              paddingTop: '1.4rem',
              borderTop: '1px solid rgba(122, 86, 68, 0.2)',
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.85rem',
            }}
          >
            {!finishedReading ? (
              <button type="button" onClick={handleFinishedReading} className="btn-gold">
                <Heart size={16} />
                I’ve Finished Reading
              </button>
            ) : (
              <button type="button" onClick={onOpenFinale} className="btn-gold">
                <Sparkles size={17} />
                Proceed to Final Cake Celebration
              </button>
            )}
          </div>
        </motion.div>
      )}
    </section>
  );
}
