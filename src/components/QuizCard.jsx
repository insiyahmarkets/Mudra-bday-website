import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';

export default function QuizCard({
  quiz,
  alreadySolved = false,
  onWrong,
  onCorrect,
  successLabel = 'File Verified!',
}) {
  const [selected, setSelected] = useState(alreadySolved ? quiz.correctIndex : null);
  const [status, setStatus] = useState(alreadySolved ? 'correct' : 'idle'); // 'idle' | 'wrong' | 'correct'
  const [showHint, setShowHint] = useState(false);

  const handleSelect = (idx) => {
    if (status === 'correct') return;
    setSelected(idx);

    if (idx === quiz.correctIndex) {
      setStatus('correct');
      if (onCorrect) onCorrect();
    } else {
      setStatus('wrong');
      if (onWrong) onWrong(idx);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-panel"
      style={{
        borderRadius: '24px',
        padding: '1.75rem',
        marginTop: '1.75rem',
        borderColor:
          status === 'correct'
            ? 'rgba(134, 239, 172, 0.45)'
            : status === 'wrong'
              ? 'rgba(248, 113, 113, 0.4)'
              : 'rgba(246, 213, 148, 0.25)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.6rem',
          marginBottom: '0.9rem',
        }}
      >
        <span className="stamp-badge">Unlock Challenge</span>
        {status !== 'correct' && quiz.hint && (
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(246, 213, 148, 0.8)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.8rem',
              cursor: 'pointer',
            }}
          >
            <HelpCircle size={14} />
            {showHint ? 'Hide hint' : 'Need a hint?'}
          </button>
        )}
      </div>

      <h3
        className="font-display"
        style={{
          fontSize: 'clamp(1.15rem, 2.4vw, 1.45rem)',
          lineHeight: 1.4,
          marginBottom: '1rem',
          color: '#fbf6ee',
        }}
      >
        {quiz.question}
      </h3>

      {showHint && status !== 'correct' && (
        <p
          style={{
            fontSize: '0.85rem',
            color: '#f6d594',
            background: 'rgba(246, 213, 148, 0.08)',
            border: '1px solid rgba(246, 213, 148, 0.2)',
            borderRadius: '12px',
            padding: '0.65rem 0.9rem',
            marginBottom: '1rem',
          }}
        >
          Hint: {quiz.hint}
        </p>
      )}

      <div style={{ display: 'grid', gap: '0.7rem' }}>
        {quiz.options.map((opt, idx) => {
          const isPicked = selected === idx;
          const isRight = status === 'correct' && idx === quiz.correctIndex;
          const isWrong = status === 'wrong' && isPicked;

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(idx)}
              style={{
                textAlign: 'left',
                width: '100%',
                padding: '0.92rem 1.15rem',
                borderRadius: '14px',
                border: isRight
                  ? '1px solid rgba(134, 239, 172, 0.65)'
                  : isWrong
                    ? '1px solid rgba(248, 113, 113, 0.6)'
                    : '1px solid rgba(255, 255, 255, 0.12)',
                background: isRight
                  ? 'rgba(34, 197, 94, 0.15)'
                  : isWrong
                    ? 'rgba(239, 68, 68, 0.14)'
                    : 'rgba(255, 255, 255, 0.04)',
                color: '#fbf6ee',
                fontSize: '0.95rem',
                cursor: status === 'correct' ? 'default' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                transition: 'all 0.2s ease',
              }}
            >
              <span>
                <span
                  className="font-mono"
                  style={{
                    color: '#f6d594',
                    marginRight: '0.65rem',
                    fontSize: '0.78rem',
                  }}
                >
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </span>
              {isRight && <CheckCircle2 size={18} color="#86efac" />}
              {isWrong && <XCircle size={18} color="#fca5a5" />}
            </button>
          );
        })}
      </div>

      {status === 'wrong' && (
        <p
          style={{
            marginTop: '0.9rem',
            fontSize: '0.88rem',
            color: '#fca5a5',
          }}
        >
          Oops! Not quite, birthday girl — try another answer.
        </p>
      )}

      {status === 'correct' && (
        <p
          style={{
            marginTop: '0.95rem',
            fontSize: '0.9rem',
            color: '#86efac',
            fontWeight: 600,
          }}
        >
          ✓ {successLabel}
        </p>
      )}
    </motion.div>
  );
}
