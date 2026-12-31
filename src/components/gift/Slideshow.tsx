import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';

/** Auto-advancing photo slideshow with manual controls. */
export function Slideshow({ photos, interval = 3800 }: { photos: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (photos.length <= 1) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % photos.length), interval);
    return () => clearInterval(timer);
  }, [photos.length, interval]);

  if (photos.length === 0) return null;

  const go = (dir: number) => setIndex((i) => (i + dir + photos.length) % photos.length);

  return (
    <div className="relative w-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={photos[index]}
            alt={`Memory ${index + 1} of ${photos.length}`}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setFailed((f) => ({ ...f, [index]: true }))}
          />
        </AnimatePresence>
        {failed[index] && (
          <div className="absolute inset-0 grid place-items-center bg-white/5 text-white/50">
            <div className="text-center">
              <ImageOff className="mx-auto h-8 w-8" />
              <p className="mt-2 text-sm">This photo could not be loaded</p>
            </div>
          </div>
        )}
        {/* dot */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
      </div>

      {photos.length > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            className="glass-strong absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full transition hover:scale-110"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => go(1)}
            className="glass-strong absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full transition hover:scale-110"
            aria-label="Next photo"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="mt-4 flex justify-center gap-2">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to photo ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-blush-400' : 'w-2 bg-white/25 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
