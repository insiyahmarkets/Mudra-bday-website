import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  ChevronRight,
  Film,
  Flame,
  Lock,
  Mail,
  Sparkles,
} from 'lucide-react';
import { BIRTHDAY_CONFIG, CHAMBERS } from '../data/birthdayConfig.js';
import { NARRATION_SEQUENCES } from '../data/narrationScript.js';
import { narrationEngine } from '../utils/narrationEngine.js';
import { musicEngine } from '../utils/musicEngine.js';
import { playChime, playLockTap } from '../utils/soundEffects.js';

const ICONS = {
  flame: Flame,
  film: Film,
  camera: Camera,
  mail: Mail,
};

export default function DashboardScreen({
  completedChambers,
  hasNarratedDashboard,
  onMarkDashboardNarrated,
  onOpenChamber,
  onOpenFinale,
}) {
  const completedCount = completedChambers.length;
  const allCompleted = completedCount === CHAMBERS.length;

  useEffect(() => {
    musicEngine.setMood('dashboard');
    if (!hasNarratedDashboard) {
      onMarkDashboardNarrated();
      narrationEngine.preloadLikelyClips([
        'roast_intro_01',
        'roast_intro_02',
        'roast_intro_03',
        'dyn_01',
        'dyn_02',
      ]);
      narrationEngine.playSequence(NARRATION_SEQUENCES.dashboardEnter);
    } else if (allCompleted) {
      narrationEngine.triggerDynamicReaction('beforeFinale', { cooldownMs: 12000 });
    }
  }, [allCompleted, hasNarratedDashboard, onMarkDashboardNarrated]);

  const isChamberUnlocked = (index) => {
    if (index === 0) return true;
    const prevId = CHAMBERS[index - 1].id;
    return completedChambers.includes(prevId);
  };

  const handleCardClick = (chamber, index) => {
    const unlocked = isChamberUnlocked(index);
    if (!unlocked) {
      playLockTap();
      narrationEngine.triggerDynamicReaction('curiousLocked', {
        cooldownMs: 3200,
        chance: 1,
      });
      return;
    }
    playChime('soft');
    onOpenChamber(chamber.id);
  };

  return (
    <section className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        style={{ textAlign: 'center', marginBottom: '1.15rem' }}
      >
        <span className="stamp-badge" style={{ marginBottom: '0.55rem' }}>
          Agent Dossier • Active Mission
        </span>
        <h2
          className="font-display gold-text"
          style={{
            fontSize: 'clamp(1.85rem, 4.2vw, 2.75rem)',
            lineHeight: 1.08,
            marginBottom: '0.45rem',
          }}
        >
          Welcome, Agent {BIRTHDAY_CONFIG.shortName}
        </h2>
        <p
          style={{
            color: 'var(--text-muted)',
            maxWidth: '580px',
            margin: '0 auto 0.9rem',
            lineHeight: 1.5,
            fontSize: '0.92rem',
          }}
        >
          Four classified files stand between you and your grand finale. Complete each
          little challenge in order to unlock the next surprise.
        </p>

        {/* Progress meter */}
        <div
          className="glass-pill"
          style={{
            maxWidth: '420px',
            margin: '0 auto',
            padding: '0.75rem 1.1rem',
            borderRadius: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '0.45rem',
              fontSize: '0.74rem',
            }}
            className="font-mono"
          >
            <span style={{ color: 'rgba(251,246,238,0.65)' }}>MISSION PROGRESS</span>
            <span style={{ color: '#f6d594' }}>{completedCount} / 4 FILES</span>
          </div>
          <div
            style={{
              height: '7px',
              borderRadius: '99px',
              background: 'rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / CHAMBERS.length) * 100}%` }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              style={{
                height: '100%',
                borderRadius: '99px',
                background: 'linear-gradient(90deg, #f7bfd0, #f6d594)',
                boxShadow: '0 0 18px rgba(246,213,148,0.55)',
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Four Classified Files Grid */}
      <div
        className="dashboard-grid"
        style={{
          display: 'grid',
          gap: '1.1rem',
        }}
      >
        {CHAMBERS.map((chamber, index) => {
          const Icon = ICONS[chamber.icon] || Sparkles;
          const unlocked = isChamberUnlocked(index);
          const done = completedChambers.includes(chamber.id);

          return (
            <motion.button
              key={chamber.id}
              type="button"
              onClick={() => handleCardClick(chamber, index)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={unlocked ? { y: -5, scale: 1.015 } : { scale: 0.99 }}
              className="glass-panel"
              style={{
                textAlign: 'left',
                borderRadius: '20px',
                padding: '1.05rem 1.3rem',
                cursor: unlocked ? 'pointer' : 'not-allowed',
                opacity: unlocked ? 1 : 0.68,
                position: 'relative',
                overflow: 'hidden',
                borderColor: done
                  ? 'rgba(134, 239, 172, 0.42)'
                  : unlocked
                    ? 'rgba(246, 213, 148, 0.36)'
                    : 'rgba(255, 255, 255, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '158px',
                justifyContent: 'space-between',
                color: '#fbf6ee',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.7rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.68rem',
                      letterSpacing: '0.16em',
                      color: done ? '#86efac' : '#f6d594',
                    }}
                  >
                    {chamber.code} • {chamber.badge}
                  </span>

                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      background: done
                        ? 'rgba(34,197,94,0.16)'
                        : unlocked
                          ? 'rgba(246,213,148,0.14)'
                          : 'rgba(255,255,255,0.06)',
                      border: `1px solid ${
                        done
                          ? 'rgba(134,239,172,0.4)'
                          : unlocked
                            ? 'rgba(246,213,148,0.34)'
                            : 'rgba(255,255,255,0.12)'
                      }`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {done ? (
                      <CheckCircle2 size={19} color="#86efac" />
                    ) : unlocked ? (
                      <Icon size={19} color="#f6d594" />
                    ) : (
                      <Lock size={18} color="rgba(251,246,238,0.55)" />
                    )}
                  </div>
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: '1.38rem',
                    lineHeight: 1.24,
                    marginBottom: '0.5rem',
                    color: '#fff8ee',
                  }}
                >
                  {chamber.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.55,
                  }}
                >
                  {chamber.subtitle}
                </p>
              </div>

              <div
                style={{
                  marginTop: '0.85rem',
                  paddingTop: '0.65rem',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: done ? '#86efac' : unlocked ? '#f6d594' : 'rgba(251,246,238,0.48)',
                }}
              >
                <span>
                  {done
                    ? 'Completed • Revisit'
                    : unlocked
                      ? 'Open Classified File'
                      : `Unlock File ${CHAMBERS[index - 1]?.number} first`}
                </span>
                {unlocked ? <ChevronRight size={16} /> : <Lock size={14} />}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Grand Finale CTA once all 4 are solved */}
      {allCompleted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          style={{
            marginTop: '2.4rem',
            textAlign: 'center',
          }}
        >
          <div
            className="glass-panel"
            style={{
              borderRadius: '26px',
              padding: '2rem 1.5rem',
              borderColor: 'rgba(246,213,148,0.48)',
              maxWidth: '620px',
              margin: '0 auto',
            }}
          >
            <span className="stamp-badge" style={{ marginBottom: '0.85rem' }}>
              All 4 Files Verified
            </span>
            <h3
              className="font-display rose-gold-text"
              style={{
                fontSize: 'clamp(1.6rem, 3.6vw, 2.2rem)',
                marginBottom: '0.65rem',
              }}
            >
              Ready for the Grand Finale?
            </h3>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.94rem',
                marginBottom: '1.35rem',
                lineHeight: 1.6,
              }}
            >
              Every challenge is unlocked. One last celebration — with nineteen glowing
              candles — is waiting for you.
            </p>
            <button type="button" onClick={onOpenFinale} className="btn-gold">
              <Sparkles size={17} />
              Enter Final Cake Celebration
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
}
