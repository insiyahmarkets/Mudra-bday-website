import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Home, RotateCcw, Sparkles, Wind } from 'lucide-react';
import BirthdayCakeSVG from '../components/BirthdayCakeSVG.jsx';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig.js';
import { NARRATION_SEQUENCES } from '../data/narrationScript.js';
import { narrationEngine } from '../utils/narrationEngine.js';
import { musicEngine } from '../utils/musicEngine.js';
import { fireGrandCelebration } from '../utils/confetti.js';
import { playCandleBlow, playChime, playWhoosh } from '../utils/soundEffects.js';

export default function FinalCelebration({ onBack }) {
  const [stage, setStage] = useState('buildup'); // 'buildup' | 'cake' | 'celebrated'
  const [candlesLit, setCandlesLit] = useState(true);

  useEffect(() => {
    musicEngine.setMood('finale');
    narrationEngine.preloadLikelyClips([
      'final_build_01',
      'final_build_02',
      'final_build_03',
      'final_build_04',
      'final_cake_01',
      'final_cake_02',
      'final_cake_03',
      'final_blow_01',
      'final_blow_02',
      'final_blow_03',
      'final_blow_04',
    ]);

    let active = true;
    const runBuildup = async () => {
      await narrationEngine.playSequence(NARRATION_SEQUENCES.finalBuildup, {
        keepCaptionMs: 500,
      });
      if (!active) return;
      playWhoosh(0.65);
      playChime('sparkle');
      setStage('cake');
      narrationEngine.playSequence(NARRATION_SEQUENCES.finalCakeAppear);
    };

    runBuildup();
    return () => {
      active = false;
    };
  }, []);

  const handleRevealNow = () => {
    playWhoosh(0.6);
    playChime('sparkle');
    setStage('cake');
    narrationEngine.playSequence(NARRATION_SEQUENCES.finalCakeAppear);
  };

  const handleBlowOut = () => {
    if (!candlesLit) return;
    playCandleBlow();
    setCandlesLit(false);
    setStage('celebrated');
    setTimeout(() => {
      playChime('finale');
      fireGrandCelebration();
    }, 350);
    narrationEngine.playSequence(NARRATION_SEQUENCES.finalBlowOut, {
      keepCaptionMs: 4200,
    });
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setStage('cake');
    playChime('soft');
    narrationEngine.playSequence(NARRATION_SEQUENCES.finalCakeAppear);
  };

  return (
    <section
      className="page-container"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      {stage === 'buildup' ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel"
          style={{
            maxWidth: '620px',
            borderRadius: '28px',
            padding: '3rem 2rem',
            borderColor: 'rgba(246,213,148,0.4)',
          }}
        >
          <span className="stamp-badge" style={{ marginBottom: '1rem' }}>
            <Sparkles size={12} />
            Mission Complete • 4 / 4 Files
          </span>
          <h2
            className="font-display rose-gold-text"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              lineHeight: 1.12,
              marginBottom: '0.8rem',
            }}
          >
            Wait… one last surprise
          </h2>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1rem',
              lineHeight: 1.65,
              marginBottom: '1.8rem',
            }}
          >
            Preparing your nineteen-candle birthday celebration...
          </p>
          <button type="button" onClick={handleRevealNow} className="btn-gold">
            <Flame size={17} />
            Reveal the 19-Candle Cake Now
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65 }}
          style={{
            maxWidth: '720px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <span className="stamp-badge" style={{ marginBottom: '0.9rem' }}>
            {stage === 'celebrated' ? 'HAPPY 19TH BIRTHDAY' : 'MAKE A WISH • 19 CANDLES'}
          </span>

          <h2
            className="font-display rose-gold-text"
            style={{
              fontSize: 'clamp(2.2rem, 5.4vw, 3.9rem)',
              lineHeight: 1.08,
              marginBottom: '0.55rem',
            }}
          >
            {stage === 'celebrated'
              ? `Happy 19th Birthday, ${BIRTHDAY_CONFIG.shortName}!`
              : 'Your 19-Candle Cake'}
          </h2>

          <p
            style={{
              color: 'var(--text-muted)',
              maxWidth: '520px',
              marginBottom: '1.4rem',
              lineHeight: 1.65,
            }}
          >
            {stage === 'celebrated'
              ? 'May year nineteen bring you bold adventures, endless laughter, and every dream your heart quietly holds.'
              : 'Close your eyes for a second, make your sweetest wish, and blow out all nineteen candles.'}
          </p>

          <div style={{ marginBottom: '1.5rem' }}>
            <BirthdayCakeSVG candleCount={19} lit={candlesLit} size={360} />
          </div>

          {stage === 'cake' ? (
            <button type="button" onClick={handleBlowOut} className="btn-gold">
              <Wind size={17} />
              Blow Out the Candles
            </button>
          ) : (
            <>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-hand"
                style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  color: '#f6d594',
                  marginBottom: '1.6rem',
                }}
              >
                {BIRTHDAY_CONFIG.tagline}
              </motion.p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.8rem',
                  justifyContent: 'center',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    fireGrandCelebration();
                    playChime('finale');
                  }}
                  className="btn-gold"
                >
                  <Sparkles size={16} />
                  More Confetti!
                </button>
                <button type="button" onClick={handleRelight} className="btn-ghost">
                  <RotateCcw size={15} />
                  Relight Candles
                </button>
                <button type="button" onClick={onBack} className="btn-ghost">
                  <Home size={15} />
                  Revisit Files
                </button>
              </div>
            </>
          )}
        </motion.div>
      )}
    </section>
  );
}
