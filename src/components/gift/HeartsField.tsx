import { useMemo } from 'react';
import { Heart, Flower2 } from 'lucide-react';

type P = { left: number; delay: number; duration: number; size: number; kind: 'heart' | 'flower'; hue: number };

/** Floating hearts & flowers — used by hearts/proposal experiences and reveal overlays. */
export function HeartsField({ count = 18 }: { count?: number }) {
  const parts = useMemo<P[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: -Math.random() * 18,
        duration: 10 + Math.random() * 12,
        size: 14 + Math.random() * 26,
        kind: i % 3 === 0 ? 'flower' : 'heart',
        hue: 320 + Math.random() * 40 - 20,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {parts.map((p, i) => (
        <span
          key={i}
          className="animate-float-up absolute bottom-[-50px]"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            color: `hsl(${p.hue} 85% 72%)`,
            opacity: 0.75,
          }}
        >
          {p.kind === 'heart' ? (
            <Heart style={{ width: p.size, height: p.size }} fill="currentColor" />
          ) : (
            <Flower2 style={{ width: p.size, height: p.size }} />
          )}
        </span>
      ))}
    </div>
  );
}
