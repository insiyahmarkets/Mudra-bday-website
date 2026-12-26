import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AmbientBackdrop from './components/AmbientBackdrop.jsx';
import NarratorHUD from './components/NarratorHUD.jsx';
import IntroScreen from './screens/IntroScreen.jsx';
import DashboardScreen from './screens/DashboardScreen.jsx';
import RoastChamber from './screens/RoastChamber.jsx';
import VaultChamber from './screens/VaultChamber.jsx';
import MemoriesChamber from './screens/MemoriesChamber.jsx';
import LetterChamber from './screens/LetterChamber.jsx';
import FinalCelebration from './screens/FinalCelebration.jsx';
import { BIRTHDAY_CONFIG } from './data/birthdayConfig.js';
import { narrationEngine } from './utils/narrationEngine.js';
import { musicEngine } from './utils/musicEngine.js';
import { setSfxMuted } from './utils/soundEffects.js';

export default function App() {
  const [screen, setScreen] = useState('intro'); // 'intro' | 'dashboard' | 'roast' | 'vault' | 'memories' | 'letter' | 'finale'
  const [completedChambers, setCompletedChambers] = useState([]);
  const [hasNarratedDashboard, setHasNarratedDashboard] = useState(false);
  const [muted, setMuted] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [narrationState, setNarrationState] = useState({
    isSpeaking: false,
    currentLine: null,
    captionText: '',
    emotion: 'warm',
    muted: false,
    unlocked: false,
    source: 'idle',
  });

  useEffect(() => {
    const unsubscribe = narrationEngine.subscribe(setNarrationState);
    return unsubscribe;
  }, []);

  const handleFirstInteraction = useCallback(() => {
    narrationEngine.unlock();
    musicEngine.start(BIRTHDAY_CONFIG.customBgMusicPath);
  }, []);

  const handleToggleMute = () => {
    handleFirstInteraction();
    const next = !muted;
    setMuted(next);
    narrationEngine.setMuted(next);
    musicEngine.setMuted(next);
    setSfxMuted(next);
  };

  const handleReplay = () => {
    handleFirstInteraction();
    narrationEngine.replayCurrent();
  };

  const markChamberComplete = useCallback((chamberId) => {
    setCompletedChambers((prev) => (prev.includes(chamberId) ? prev : [...prev, chamberId]));
  }, []);

  const navigateTo = useCallback((nextScreen) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScreen(nextScreen);
  }, []);

  return (
    <div className="app-shell">
      <AmbientBackdrop />

      <NarratorHUD
        narrationState={narrationState}
        muted={muted}
        captionsEnabled={captionsEnabled}
        onToggleMute={handleToggleMute}
        onToggleCaptions={() => setCaptionsEnabled((v) => !v)}
        onReplay={handleReplay}
        onGoHome={() => navigateTo('dashboard')}
        showHomeButton={screen !== 'intro'}
        unlockedCount={completedChambers.length}
      />

      <main style={{ position: 'relative', zIndex: 10 }}>
        <AnimatePresence mode="wait">
          {screen === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <IntroScreen
                onFirstInteraction={handleFirstInteraction}
                onEnterDashboard={() => navigateTo('dashboard')}
              />
            </motion.div>
          )}

          {screen === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <DashboardScreen
                completedChambers={completedChambers}
                hasNarratedDashboard={hasNarratedDashboard}
                onMarkDashboardNarrated={() => setHasNarratedDashboard(true)}
                onOpenChamber={(id) => navigateTo(id)}
                onOpenFinale={() => navigateTo('finale')}
              />
            </motion.div>
          )}

          {screen === 'roast' && (
            <motion.div
              key="roast"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <RoastChamber
                isCompleted={completedChambers.includes('roast')}
                onComplete={() => markChamberComplete('roast')}
                onBack={() => navigateTo('dashboard')}
                onNext={() => navigateTo('vault')}
              />
            </motion.div>
          )}

          {screen === 'vault' && (
            <motion.div
              key="vault"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <VaultChamber
                isCompleted={completedChambers.includes('vault')}
                onComplete={() => markChamberComplete('vault')}
                onBack={() => navigateTo('dashboard')}
                onNext={() => navigateTo('memories')}
              />
            </motion.div>
          )}

          {screen === 'memories' && (
            <motion.div
              key="memories"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <MemoriesChamber
                isCompleted={completedChambers.includes('memories')}
                onComplete={() => markChamberComplete('memories')}
                onBack={() => navigateTo('dashboard')}
                onNext={() => navigateTo('letter')}
              />
            </motion.div>
          )}

          {screen === 'letter' && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <LetterChamber
                isCompleted={completedChambers.includes('letter')}
                onComplete={() => markChamberComplete('letter')}
                onBack={() => navigateTo('dashboard')}
                onOpenFinale={() => navigateTo('finale')}
              />
            </motion.div>
          )}

          {screen === 'finale' && (
            <motion.div
              key="finale"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <FinalCelebration onBack={() => navigateTo('dashboard')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
