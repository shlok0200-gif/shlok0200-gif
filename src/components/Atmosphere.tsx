import { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Star, Flower2 } from 'lucide-react';

type Particle = {
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
  kind: number;
};

const ICONS = [Heart, Star, Flower2];

/** Ambient floating hearts/stars/flowers background layer. */
export function FloatingHearts({ count = 14, opacity = 0.5 }: { count?: number; opacity?: number }) {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: -Math.random() * 22,
        duration: 14 + Math.random() * 16,
        size: 12 + Math.random() * 20,
        drift: (Math.random() - 0.5) * 80,
        kind: i % ICONS.length,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p, i) => {
        const Icon = ICONS[p.kind];
        return (
          <span
            key={i}
            className="animate-float-up absolute bottom-[-40px]"
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              opacity,
            }}
          >
            <Icon
              className="text-blush-400/70"
              style={{ width: p.size, height: p.size, transform: `translateX(${p.drift}px)` }}
              fill={p.kind === 0 ? 'currentColor' : 'none'}
            />
          </span>
        );
      })}
    </div>
  );
}

/** Reveal-on-scroll wrapper using IntersectionObserver. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
