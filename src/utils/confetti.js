import confetti from 'canvas-confetti';

const GOLD_PALETTE = ['#f6d594', '#eab867', '#fff2d6', '#f29eb6', '#d8b4fe'];

export function fireUnlockConfetti() {
  confetti({
    particleCount: 65,
    spread: 68,
    origin: { y: 0.62 },
    colors: GOLD_PALETTE,
    scalar: 0.95,
    gravity: 0.9,
  });
}

export function fireGrandCelebration() {
  const end = Date.now() + 3600;

  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 58,
      origin: { x: 0, y: 0.72 },
      colors: GOLD_PALETTE,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 58,
      origin: { x: 1, y: 0.72 },
      colors: GOLD_PALETTE,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  confetti({
    particleCount: 110,
    spread: 100,
    origin: { y: 0.56 },
    colors: GOLD_PALETTE,
    scalar: 1.08,
  });
  requestAnimationFrame(frame);
}
