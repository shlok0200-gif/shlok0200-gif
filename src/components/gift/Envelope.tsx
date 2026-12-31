import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';

/** Click-to-open envelope with a rising letter inside. */
export function Envelope({
  accent,
  children,
  hint = 'Tap the envelope to open',
}: {
  accent: string;
  children: React.ReactNode;
  hint?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center">
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="envelope"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            whileHover={{ scale: 1.04, rotate: -1 }}
            whileTap={{ scale: 0.97 }}
            className="group relative cursor-pointer outline-none"
            aria-label="Open the envelope"
          >
            {/* body */}
            <div
              className="relative h-44 w-72 rounded-xl shadow-2xl sm:h-52 sm:w-88"
              style={{
                background: `linear-gradient(160deg, ${accent}dd, ${accent}77)`,
                boxShadow: `0 24px 60px -12px ${accent}66`,
              }}
            >
              {/* flap */}
              <div
                className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl"
                style={{
                  background: `linear-gradient(180deg, ${accent}22, ${accent}55)`,
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />
              {/* wax seal */}
              <span className="absolute left-1/2 top-[42%] grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-rose-700 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Heart className="h-5 w-5 text-white" fill="currentColor" />
              </span>
            </div>
            <p className="mt-6 animate-pulse-soft text-sm text-white/60">{hint}</p>
          </motion.button>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
