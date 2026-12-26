import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function AmbientBackdrop() {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 19.7 + 7) % 98}%`,
        top: `${(i * 13.3 + 5) % 95}%`,
        size: 2 + (i % 4) * 1.5,
        delay: (i % 7) * 0.8,
        duration: 7 + (i % 6) * 2.1,
        color:
          i % 3 === 0
            ? 'rgba(246, 213, 148, 0.55)'
            : i % 3 === 1
              ? 'rgba(247, 191, 208, 0.45)'
              : 'rgba(216, 180, 254, 0.4)',
      })),
    [],
  );

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        {particles.map((p) => (
          <motion.span
            key={p.id}
            animate={{
              y: [0, -28, 0],
              opacity: [0.18, 0.72, 0.18],
              scale: [0.85, 1.15, 0.85],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              borderRadius: '999px',
              background: p.color,
              boxShadow: `0 0 ${p.size * 5}px ${p.color}`,
            }}
          />
        ))}
      </div>
      <div className="vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
    </>
  );
}
