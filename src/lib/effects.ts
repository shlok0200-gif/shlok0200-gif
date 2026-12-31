import confetti from 'canvas-confetti';

export function burstConfetti(themeAccent?: string) {
  const colors = themeAccent
    ? [themeAccent, '#f472b6', '#fbbf24', '#ffffff']
    : ['#ec4899', '#a78bfa', '#fbbf24', '#ffffff'];
  confetti({
    particleCount: 140,
    spread: 80,
    startVelocity: 42,
    origin: { y: 0.6 },
    colors,
    disableForReducedMotion: true,
  });
}

export function fireworksShow(durationMs = 4000, themeAccent?: string) {
  const colors = themeAccent
    ? [themeAccent, '#fbbf24', '#ffffff', '#f472b6']
    : ['#fbbf24', '#ec4899', '#7ef0c9', '#ffffff'];
  const end = Date.now() + durationMs;
  const frame = () => {
    confetti({
      particleCount: 4,
      startVelocity: 32,
      spread: 360,
      ticks: 70,
      origin: { x: Math.random(), y: Math.random() * 0.45 },
      colors,
      disableForReducedMotion: true,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}
