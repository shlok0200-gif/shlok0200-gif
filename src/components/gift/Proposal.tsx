import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gem } from 'lucide-react';
import { burstConfetti, fireworksShow } from '@/lib/effects';
import { HeartsField } from './HeartsField';

/** The big question: a glowing ring box; opening it fires hearts + fireworks. */
export function Proposal({
  accent,
  question = 'Will you marry me?',
}: {
  accent: string;
  question?: string;
}) {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState<'yes' | 'thinking' | null>(null);

  useEffect(() => {
    if (open) {
      burstConfetti(accent);
      fireworksShow(5000, accent);
    }
  }, [open, accent]);

  return (
    <div className="relative flex min-h-[420px] flex-col items-center justify-center text-center">
      <HeartsField count={open ? 26 : 8} />
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="ringbox"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.4, y: -30 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="relative cursor-pointer outline-none"
            aria-label="Open the ring box"
          >
            <div className="animate-glow relative grid h-44 w-44 place-items-center rounded-3xl border border-white/20 bg-gradient-to-b from-white/15 to-white/5 shadow-2xl">
              <Gem className="h-16 w-16" style={{ color: accent }} />
              <span className="absolute -top-3 left-1/2 h-4 w-24 -translate-x-1/2 rounded-full bg-white/20" />
            </div>
            <p className="mt-8 animate-pulse-soft text-sm text-white/60">Something precious is inside...</p>
          </motion.button>
        ) : (
          <motion.div key="q" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 15 }} className="relative">
            <p className="font-display text-4xl font-semibold sm:text-6xl" style={{ color: accent }}>
              {question}
            </p>
            {answer === null && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <button onClick={() => setAnswer('yes')} className="btn btn-primary text-base">
                  Yes! ❤️
                </button>
                <button
                  onClick={() => setAnswer('thinking')}
                  className="btn btn-ghost text-base transition-all hover:translate-x-2 hover:opacity-60"
                >
                  Hmm...
                </button>
              </div>
            )}
            {answer === 'thinking' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, x: [0, 14, 14, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="mt-8 text-white/55"
              >
                The "Hmm..." button seems to be running away. Perhaps that is a sign?
              </motion.p>
            )}
            {answer === 'yes' && (
              <motion.p
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="font-script mt-8 text-5xl text-blush-300"
              >
                She said yes! 💍
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
