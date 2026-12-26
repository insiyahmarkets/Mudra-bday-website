import { AnimatePresence, motion } from 'framer-motion';
import {
  Captions,
  Home,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { EMOTION_STYLES } from '../data/narrationScript.js';

export default function NarratorHUD({
  narrationState,
  muted,
  captionsEnabled,
  onToggleMute,
  onToggleCaptions,
  onReplay,
  onGoHome,
  showHomeButton,
  unlockedCount,
}) {
  const emotionStyle = EMOTION_STYLES[narrationState.emotion] || EMOTION_STYLES.warm;
  const showCaption = captionsEnabled && Boolean(narrationState.captionText);

  return (
    <>
      {/* Top persistent cinema bar */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          padding: '0.85rem 1.1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          pointerEvents: 'none',
        }}
      >
        <div
          className="glass-pill"
          style={{
            pointerEvents: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.45rem 0.9rem',
            borderRadius: '999px',
          }}
        >
          <Sparkles size={14} color="#f6d594" />
          <span
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.16em',
              color: '#f6d594',
              fontWeight: 600,
            }}
          >
            MUDRA 019
          </span>
          {showHomeButton && (
            <span
              className="font-mono"
              style={{
                fontSize: '0.66rem',
                color: 'rgba(251,246,238,0.55)',
                paddingLeft: '0.4rem',
                borderLeft: '1px solid rgba(246,213,148,0.22)',
              }}
            >
              {unlockedCount}/4
            </span>
          )}
        </div>

        <div
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          {showHomeButton && (
            <button
              type="button"
              onClick={onGoHome}
              className="glass-pill"
              title="Back to Mission Dashboard"
              aria-label="Back to Mission Dashboard"
              style={iconBtnStyle}
            >
              <Home size={16} />
            </button>
          )}

          <button
            type="button"
            onClick={onReplay}
            className="glass-pill"
            title="Replay current narration"
            aria-label="Replay current narration"
            disabled={!narrationState.currentLine}
            style={{
              ...iconBtnStyle,
              opacity: narrationState.currentLine ? 1 : 0.45,
              cursor: narrationState.currentLine ? 'pointer' : 'not-allowed',
            }}
          >
            <RotateCcw size={15} />
          </button>

          <button
            type="button"
            onClick={onToggleCaptions}
            className="glass-pill"
            title={captionsEnabled ? 'Hide subtitles' : 'Show subtitles'}
            aria-label={captionsEnabled ? 'Hide subtitles' : 'Show subtitles'}
            style={{
              ...iconBtnStyle,
              color: captionsEnabled ? '#f6d594' : 'rgba(251,246,238,0.5)',
            }}
          >
            <Captions size={16} />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="glass-pill"
            title={muted ? 'Unmute audio & narrator' : 'Mute audio & narrator'}
            aria-label={muted ? 'Unmute audio & narrator' : 'Mute audio & narrator'}
            style={{
              ...iconBtnStyle,
              width: 'auto',
              padding: '0 0.85rem',
              gap: '0.4rem',
              borderColor: muted ? 'rgba(247, 191, 208, 0.35)' : 'rgba(246, 213, 148, 0.38)',
              color: muted ? '#f7bfd0' : '#f6d594',
            }}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span
              className="font-mono"
              style={{ fontSize: '0.68rem', letterSpacing: '0.1em' }}
            >
              {muted ? 'MUTED' : 'SOUND ON'}
            </span>
          </button>
        </div>
      </header>

      {/* Bottom cinematic subtitle / caption bar */}
      <AnimatePresence>
        {showCaption && (
          <motion.div
            key="narrator-caption"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: 0,
              right: 0,
              bottom: '1rem',
              zIndex: 65,
              padding: '0 1rem',
              display: 'flex',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <div
              className="glass-panel"
              style={{
                pointerEvents: 'auto',
                width: '100%',
                maxWidth: '760px',
                borderRadius: '18px',
                padding: '0.85rem 1.15rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
                borderColor: `${emotionStyle.color}44`,
                background: 'rgba(10, 11, 22, 0.86)',
              }}
            >
              {/* Waveform indicator */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                  height: '22px',
                  flexShrink: 0,
                }}
              >
                {[0, 0.16, 0.32, 0.22].map((delay, i) => (
                  <span
                    key={i}
                    className={narrationState.isSpeaking && !muted ? 'wave-bar' : ''}
                    style={{
                      width: '3px',
                      height: narrationState.isSpeaking && !muted ? '12px' : '5px',
                      borderRadius: '99px',
                      background: emotionStyle.color,
                      animationDelay: `${delay}s`,
                      opacity: narrationState.isSpeaking ? 0.95 : 0.4,
                    }}
                  />
                ))}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.2rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.62rem',
                      letterSpacing: '0.16em',
                      color: emotionStyle.color,
                      textTransform: 'uppercase',
                    }}
                  >
                    Narrator • {emotionStyle.label}
                  </span>
                  {muted && (
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.6rem',
                        color: 'rgba(251,246,238,0.45)',
                      }}
                    >
                      (captions only)
                    </span>
                  )}
                </div>
                <p
                  style={{
                    fontSize: '0.92rem',
                    lineHeight: 1.48,
                    color: 'rgba(251, 246, 238, 0.95)',
                    fontWeight: 400,
                  }}
                >
                  “{narrationState.captionText}”
                </p>
              </div>

              <button
                type="button"
                onClick={onReplay}
                title="Replay this line"
                aria-label="Replay this line"
                style={{
                  flexShrink: 0,
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  border: `1px solid ${emotionStyle.color}44`,
                  background: 'rgba(255,255,255,0.05)',
                  color: emotionStyle.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Volume2 size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const iconBtnStyle = {
  height: '36px',
  width: '36px',
  borderRadius: '999px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fbf6ee',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
};
