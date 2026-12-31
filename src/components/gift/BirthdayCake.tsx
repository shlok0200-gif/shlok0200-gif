import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Wind } from 'lucide-react';
import { burstConfetti } from '@/lib/effects';

type CandleState = 'lit' | 'blown' | 'smoke';

function Candle({
  height,
  lit,
  onBlow,
  color,
}: {
  height: number;
  lit: boolean;
  onBlow: () => void;
  color: string;
}) {
  const [smoke, setSmoke] = useState(false);

  const handleBlow = () => {
    if (!lit) return;
    onBlow();
    setSmoke(true);
    setTimeout(() => setSmoke(false), 1600);
  };

  return (
    <button
      onClick={handleBlow}
      className="group relative flex cursor-pointer flex-col items-center outline-none"
      aria-label={lit ? 'Blow out candle' : 'Candle blown out'}
    >
      <AnimatePresence mode="wait">
        {lit ? (
          <motion.span
            key="flame"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="flame relative mb-1 block"
          >
            <span className="absolute inset-0 m-auto h-6 w-6 rounded-full bg-gold-400/40 blur-md" />
            <Flame className="relative h-6 w-6 text-gold-300" fill="#fcd34d" />
          </motion.span>
        ) : smoke ? (
          <motion.span
            key="smoke"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: [0, 0.7, 0], y: -18 }}
            transition={{ duration: 1.4 }}
            className="mb-1 block"
          >
            <Wind className="h-4 w-4 text-white/40" />
          </motion.span>
        ) : null}
      </AnimatePresence>
      {/* wick */}
      <span className="h-2 w-0.5 rounded bg-neutral-700" />
      {/* body */}
      <span
        className="w-4 rounded-md rounded-b-sm transition-shadow group-hover:shadow-[0_0_14px_rgba(251,191,36,0.45)]"
        style={{ height, background: `linear-gradient(180deg, ${color} 0%, ${color}cc 100%)` }}
      />
    </button>
  );
}

export function BirthdayCake({
  accent,
  recipientName,
  onAllBlown,
}: {
  accent: string;
  recipientName: string;
  onAllBlown?: () => void;
}) {
  const [lit, setLit] = useState([true, true, true, true, true]);

  const blow = (i: number) => {
    setLit((prev) => {
      const next = [...prev];
      next[i] = false;
      if (next.every((v) => !v)) {
        setTimeout(() => {
          burstConfetti(accent);
          onAllBlown?.();
        }, 350);
      }
      return next;
    });
  };

  const remaining = lit.filter(Boolean).length;

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-end gap-4 sm:gap-5">
        {lit.map((isLit, i) => (
          <Candle
            key={i}
            height={44 + (i % 2) * 12}
            lit={isLit}
            onBlow={() => blow(i)}
            color={['#f472b6', '#a78bfa', '#7ef0c9', '#fbbf24', '#fb7185'][i]}
          />
        ))}
      </div>

      {/* cake */}
      <div className="relative mt-3">
        <div className="h-6 w-56 rounded-t-lg bg-gradient-to-b from-blush-200 to-blush-300" />
        <div className="h-3 w-56 bg-gradient-to-b from-white/85 to-white/60" />
        <div className="h-16 w-64 rounded-b-2xl bg-gradient-to-b from-blush-500 to-blush-600 shadow-2xl shadow-blush-500/30" />
        <div className="absolute -bottom-1 left-3 flex gap-9">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className="h-4 w-1.5 rounded-full bg-gold-300/80" />
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-white/55" aria-live="polite">
        {remaining === 5
          ? `Tap each candle to blow it out, ${recipientName}...`
          : remaining > 0
            ? `${remaining} more...`
            : 'Your wish is on its way ✨'}
      </p>
    </div>
  );
}
