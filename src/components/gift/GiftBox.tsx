import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift as GiftIcon } from 'lucide-react';

/** A shaking mystery box that bursts open when clicked. */
export function GiftBox({
  accent,
  children,
  hint = 'Tap the box to unwrap',
}: {
  accent: string;
  children: React.ReactNode;
  hint?: string;
}) {
  const [phase, setPhase] = useState<'closed' | 'shaking' | 'open'>('closed');

  const handleClick = () => {
    if (phase !== 'closed') return;
    setPhase('shaking');
    setTimeout(() => setPhase('open'), 1100);
  };

  return (
    <div className="flex flex-col items-center">
      <AnimatePresence mode="wait">
        {phase !== 'open' ? (
          <motion.button
            key="box"
            onClick={handleClick}
            exit={{ opacity: 0, scale: 1.6, rotate: 8 }}
            transition={{ duration: 0.45 }}
            className="relative cursor-pointer outline-none"
            aria-label="Unwrap the gift"
          >
            <div className={phase === 'shaking' ? 'box-shaking' : ''}>
              <div
                className="grid h-40 w-40 place-items-center rounded-2xl shadow-2xl sm:h-48 sm:w-48"
                style={{
                  background: `linear-gradient(150deg, ${accent}, ${accent}88)`,
                  boxShadow: `0 24px 60px -10px ${accent}55`,
                }}
              >
                <GiftIcon className="h-14 w-14 text-white/90" strokeWidth={1.5} />
              </div>
              {/* ribbon */}
              <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-white/25" />
              <div className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-white/25" />
              {/* bow */}
              <div className="absolute -top-5 left-1/2 flex -translate-x-1/2 gap-1">
                <span className="h-6 w-8 rounded-tl-full border-4 border-white/40 border-b-0" />
                <span className="h-6 w-8 rounded-tr-full border-4 border-white/40 border-b-0" />
              </div>
            </div>
            <p className="mt-8 text-sm text-white/60">
              {phase === 'shaking' ? 'Something is inside...' : hint}
            </p>
          </motion.button>
        ) : (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
            className="w-full max-w-xl"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
