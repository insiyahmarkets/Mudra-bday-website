import { useState } from 'react';
import { motion } from 'framer-motion';
import { Headphones, Play, Sparkles } from 'lucide-react';
import BirthdayCakeSVG from '../components/BirthdayCakeSVG.jsx';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig.js';
import { NARRATION_SEQUENCES } from '../data/narrationScript.js';
import { narrationEngine } from '../utils/narrationEngine.js';
import { musicEngine } from '../utils/musicEngine.js';
import { playChime, playWhoosh } from '../utils/soundEffects.js';

export default function IntroScreen({ onEnterDashboard, onFirstInteraction }) {
  const [introStarted, setIntroStarted] = useState(false);
  const [openingVault, setOpeningVault] = useState(false);

  const handleBeginWithSound = async () => {
    onFirstInteraction();
    musicEngine.setMood('intro');
    await musicEngine.start(BIRTHDAY_CONFIG.customBgMusicPath);
    playChime('soft');
    setIntroStarted(true);
    narrationEngine.preloadLikelyClips([
      'intro_click_01',
      'intro_click_02',
      'dash_01',
      'dash_02',
      'dash_03',
    ]);
    await narrationEngine.playSequence(NARRATION_SEQUENCES.introWelcome);
  };

  const handleCakeClick = async () => {
    if (openingVault) return;
    onFirstInteraction();
    musicEngine.setMood('intro');
    musicEngine.start(BIRTHDAY_CONFIG.customBgMusicPath);
    setOpeningVault(true);
    setIntroStarted(true);
    playWhoosh(0.75);
    playChime('unlock');

    // Play the cake-click lines, then smoothly transition to the Dashboard
    await narrationEngine.playSequence(NARRATION_SEQUENCES.introCakeClick, {
      keepCaptionMs: 900,
    });
    onEnterDashboard();
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5.5rem 1.25rem 8.5rem',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: '720px',
          width: '100%',
        }}
      >
        <span className="stamp-badge" style={{ marginBottom: '1.1rem' }}>
          <Sparkles size={12} />
          A Birthday Film Experience
        </span>

        <h1
          className="font-display rose-gold-text"
          style={{
            fontSize: 'clamp(2.5rem, 6.2vw, 4.6rem)',
            lineHeight: 1.05,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: '0.65rem',
          }}
        >
          {BIRTHDAY_CONFIG.codename}
        </h1>

        <p
          className="font-display"
          style={{
            fontSize: 'clamp(1.05rem, 2.4vw, 1.38rem)',
            fontStyle: 'italic',
            color: 'rgba(251, 246, 238, 0.82)',
            marginBottom: '1.6rem',
          }}
        >
          {BIRTHDAY_CONFIG.subtitle}
        </p>

        {/* Glowing Cake Centerpiece */}
        <motion.div
          className="float-slow"
          animate={openingVault ? { scale: 1.08, opacity: 0.9 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '1rem' }}
        >
          <BirthdayCakeSVG
            candleCount={3}
            lit={!openingVault}
            onClick={handleCakeClick}
            size={310}
          />
        </motion.div>

        <p
          style={{
            fontSize: '0.92rem',
            color: 'var(--text-muted)',
            marginBottom: '1.5rem',
            maxWidth: '460px',
            lineHeight: 1.6,
          }}
        >
          {openingVault
            ? 'Unlocking your secret birthday mission...'
            : introStarted
              ? 'Whenever you’re ready, tap the glowing cake to open your surprise.'
              : 'Best experienced with sound on. Tap below to hear your narrator, or tap the cake to dive right in.'}
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.85rem',
          }}
        >
          {!introStarted && !openingVault && (
            <button
              type="button"
              onClick={handleBeginWithSound}
              className="btn-ghost"
            >
              <Headphones size={16} color="#f6d594" />
              Play Intro Narration
            </button>
          )}

          <button
            type="button"
            onClick={handleCakeClick}
            disabled={openingVault}
            className="btn-gold"
          >
            <Play size={16} fill="currentColor" />
            {openingVault ? 'Opening MUDRA 019...' : 'Open the Cake'}
          </button>
        </div>

        <p
          className="font-hand"
          style={{
            marginTop: '1.75rem',
            fontSize: '1.45rem',
            color: 'rgba(246, 213, 148, 0.72)',
          }}
        >
          Turning {BIRTHDAY_CONFIG.age} • {BIRTHDAY_CONFIG.fullName}
        </p>
      </motion.div>
    </section>
  );
}
