import { motion } from 'framer-motion';

/**
 * Interactive layered birthday cake with flickering candle flames.
 * Supports:
 *  - `candleCount={3}` (intro teaser cake)
 *  - `candleCount={19}` (final celebration 19-candle cake)
 *  - `lit={true|false}` (smoke wisps when blown out!)
 */
export default function BirthdayCakeSVG({
  candleCount = 3,
  lit = true,
  onClick,
  size = 320,
}) {
  // Position candles neatly across the top & middle edges so 19 look crisp & legible
  const candles =
    candleCount === 19
      ? [
          // Top tier: 9 candles
          ...Array.from({ length: 9 }, (_, i) => ({
            id: `t-${i}`,
            x: 112 + i * 17,
            y: 122,
            height: i % 2 === 0 ? 34 : 30,
            delay: (i * 0.17) % 1.2,
          })),
          // Lower tier front rim: 10 candles
          ...Array.from({ length: 10 }, (_, i) => ({
            id: `b-${i}`,
            x: 78 + i * 22.6,
            y: 176,
            height: i % 2 === 0 ? 28 : 24,
            delay: ((i + 3) * 0.19) % 1.3,
          })),
        ]
      : [
          { id: 'c1', x: 152, y: 124, height: 38, delay: 0.1 },
          { id: 'c2', x: 180, y: 120, height: 46, delay: 0.45 },
          { id: 'c3', x: 208, y: 124, height: 38, delay: 0.78 },
        ];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={onClick ? { scale: 1.03, y: -4 } : undefined}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
        width: size,
        maxWidth: '92vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
      }}
      aria-label={onClick ? 'Open your birthday cake' : '19-candle birthday cake'}
    >
      {/* Warm radiant halo */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '8% 6% 10%',
          borderRadius: '50%',
          background: lit
            ? 'radial-gradient(circle, rgba(246,213,148,0.34) 0%, rgba(227,142,165,0.14) 44%, transparent 72%)'
            : 'radial-gradient(circle, rgba(216,180,254,0.22) 0%, transparent 70%)',
          filter: 'blur(18px)',
          transition: 'all 0.8s ease',
        }}
      />

      <svg
        viewBox="0 0 360 310"
        width="100%"
        style={{ position: 'relative', zIndex: 2, overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="cakePlate" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6f5848" />
            <stop offset="50%" stopColor="#f6d594" />
            <stop offset="100%" stopColor="#6f5848" />
          </linearGradient>
          <linearGradient id="tierBottom" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5a263e" />
            <stop offset="35%" stopColor="#9d4b6a" />
            <stop offset="68%" stopColor="#b9647d" />
            <stop offset="100%" stopColor="#512136" />
          </linearGradient>
          <linearGradient id="tierTop" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7a4c2d" />
            <stop offset="40%" stopColor="#dca963" />
            <stop offset="72%" stopColor="#f6d594" />
            <stop offset="100%" stopColor="#754629" />
          </linearGradient>
          <linearGradient id="icingCream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffaf2" />
            <stop offset="100%" stopColor="#f3dcc8" />
          </linearGradient>
          <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7d6" />
            <stop offset="45%" stopColor="#ffc857" />
            <stop offset="100%" stopColor="rgba(255,140,66,0)" />
          </radialGradient>
        </defs>

        {/* Shadow under plate */}
        <ellipse cx="180" cy="272" rx="146" ry="18" fill="rgba(0,0,0,0.48)" />

        {/* Gold serving plate */}
        <ellipse cx="180" cy="260" rx="146" ry="20" fill="url(#cakePlate)" />
        <ellipse cx="180" cy="256" rx="134" ry="14" fill="#231926" opacity="0.55" />

        {/* Bottom tier */}
        <path
          d="M64 190 L64 248 Q180 278 296 248 L296 190 Z"
          fill="url(#tierBottom)"
        />
        <ellipse cx="180" cy="190" rx="116" ry="18" fill="#8f425f" />

        {/* Decorative bottom frosting pearls */}
        {Array.from({ length: 15 }, (_, i) => (
          <circle
            key={`p-${i}`}
            cx={74 + i * 15.1}
            cy={246 + Math.sin((i / 14) * Math.PI) * 14}
            r="5.5"
            fill="#f7e2d0"
            opacity="0.92"
          />
        ))}

        {/* Bottom icing drip */}
        <path
          d="M64 190 Q180 212 296 190 L296 202 Q278 214 268 198 Q250 226 232 204 Q210 222 192 205 Q172 232 150 205 Q128 225 108 202 Q86 218 64 202 Z"
          fill="url(#icingCream)"
        />

        {/* Top tier */}
        <path
          d="M100 128 L100 184 Q180 206 260 184 L260 128 Z"
          fill="url(#tierTop)"
        />
        <ellipse cx="180" cy="128" rx="80" ry="14" fill="#ffe7bc" />

        {/* Top icing drip */}
        <path
          d="M100 128 Q180 144 260 128 L260 139 Q244 152 230 137 Q210 158 192 140 Q172 162 154 140 Q132 156 116 138 Q108 145 100 139 Z"
          fill="url(#icingCream)"
        />

        {/* Number 19 emblem on bottom tier */}
        <g transform="translate(180, 232)">
          <rect
            x="-28"
            y="-14"
            width="56"
            height="28"
            rx="14"
            fill="rgba(16, 12, 22, 0.45)"
            stroke="rgba(246, 213, 148, 0.65)"
            strokeWidth="1.4"
          />
          <text
            x="0"
            y="6"
            textAnchor="middle"
            fill="#ffecc4"
            fontFamily="Playfair Display, Georgia, serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="1"
          >
            {candleCount === 19 ? '019' : '19'}
          </text>
        </g>

        {/* Candles + flames / smoke */}
        {candles.map((c, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <g key={c.id}>
              {/* Candle stick */}
              <rect
                x={c.x - 3.5}
                y={c.y - c.height}
                width="7"
                height={c.height}
                rx="3"
                fill={isEven ? '#fff6e8' : '#f7bfd0'}
                stroke="rgba(0,0,0,0.18)"
                strokeWidth="0.6"
              />
              {/* Diagonal stripe */}
              <line
                x1={c.x - 3}
                y1={c.y - c.height + 8}
                x2={c.x + 3}
                y2={c.y - c.height + 14}
                stroke={isEven ? '#e3a54c' : '#d66886'}
                strokeWidth="2"
              />
              <line
                x1={c.x - 3}
                y1={c.y - c.height + 20}
                x2={c.x + 3}
                y2={c.y - c.height + 26}
                stroke={isEven ? '#e3a54c' : '#d66886'}
                strokeWidth="2"
              />
              {/* Wick */}
              <line
                x1={c.x}
                y1={c.y - c.height}
                x2={c.x}
                y2={c.y - c.height - 5}
                stroke="#302424"
                strokeWidth="1.5"
              />

              {lit ? (
                <g
                  className="candle-flame"
                  style={{
                    transformOrigin: `${c.x}px ${c.y - c.height - 4}px`,
                    animationDelay: `${c.delay}s`,
                  }}
                >
                  <circle
                    cx={c.x}
                    cy={c.y - c.height - 12}
                    r="13"
                    fill="url(#flameGlow)"
                    opacity="0.7"
                  />
                  <path
                    d={`M${c.x} ${c.y - c.height - 22} C${c.x + 6} ${c.y - c.height - 12} ${c.x + 5} ${c.y - c.height - 5} ${c.x} ${c.y - c.height - 4} C${c.x - 5} ${c.y - c.height - 5} ${c.x - 6} ${c.y - c.height - 12} ${c.x} ${c.y - c.height - 22} Z`}
                    fill="#ffae34"
                  />
                  <path
                    d={`M${c.x} ${c.y - c.height - 16} C${c.x + 3} ${c.y - c.height - 11} ${c.x + 2.5} ${c.y - c.height - 6.5} ${c.x} ${c.y - c.height - 6} C${c.x - 2.5} ${c.y - c.height - 6.5} ${c.x - 3} ${c.y - c.height - 11} ${c.x} ${c.y - c.height - 16} Z`}
                    fill="#fff8d9"
                  />
                </g>
              ) : (
                <circle
                  cx={c.x}
                  cy={c.y - c.height - 8}
                  r="4"
                  fill="rgba(220,215,230,0.45)"
                  className="candle-smoke"
                  style={{ animationDelay: `${(idx % 6) * 0.08}s` }}
                />
              )}
            </g>
          );
        })}
      </svg>
    </motion.button>
  );
}
