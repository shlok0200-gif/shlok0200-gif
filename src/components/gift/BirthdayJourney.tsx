import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Gift, Heart, PartyPopper, Sparkles, Star, Volume2 } from 'lucide-react';
import { burstConfetti, fireworksShow } from '@/lib/effects';
import { playBark, playMeow, playPop } from '@/lib/sounds';
import { BirthdayCake } from './BirthdayCake';

type StageDef = { key: string; label: string };

const STAGES: StageDef[] = [
  { key: 'opening', label: 'A surprise awaits' },
  { key: 'balloons', label: 'Pop the balloons' },
  { key: 'cake', label: 'Make a wish' },
  { key: 'stars', label: 'A sky of wishes' },
  { key: 'hearts', label: 'With all our heart' },
  { key: 'memories', label: 'Sweet memories' },
  { key: 'message', label: 'A special message' },
  { key: 'cuddle', label: 'Pick a cuddle buddy' },
  { key: 'last-gift', label: 'One last thing' },
  { key: 'fireworks', label: 'The grand finale' },
  { key: 'song', label: 'A song for you' },
];

/** Multi-page birthday experience with a cat-and-dog surprise story. */
export function BirthdayJourney({
  recipientName,
  senderName,
  message,
  photos,
  accent,
  onMusicPlay,
  onMusicStop,
}: {
  recipientName: string;
  senderName: string;
  message: string;
  photos: string[];
  accent: string;
  onMusicPlay: () => void;
  onMusicStop: () => void;
}) {
  const [stage, setStage] = useState(0);

  const next = () => setStage((s) => Math.min(s + 1, STAGES.length - 1));
  const goTo = (i: number) => setStage(i);

  useEffect(() => {
    if (stage !== STAGES.length - 1) onMusicStop();
  }, [stage, onMusicStop]);

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <ProgressBar stages={STAGES} current={stage} onJump={goTo} />
      <AnimatePresence mode="wait">
        <motion.div
          key={STAGES[stage].key}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -24, scale: 0.98 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex w-full justify-center"
        >
          {stage === 0 && <OpeningStage recipientName={recipientName} accent={accent} onNext={next} />}
          {stage === 1 && (
            <BalloonStage message={message} accent={accent} recipientName={recipientName} onNext={next} />
          )}
          {stage === 2 && <CakeStage recipientName={recipientName} accent={accent} onNext={next} />}
          {stage === 3 && (
            <StarStage recipientName={recipientName} accent={accent} photos={photos} onNext={next} />
          )}
          {stage === 4 && <HeartStage recipientName={recipientName} accent={accent} onNext={next} />}
          {stage === 5 && (
            <MemoryStage recipientName={recipientName} message={message} photos={photos} onNext={next} />
          )}
          {stage === 6 && <MessageStage recipientName={recipientName} message={message} onNext={next} />}
          {stage === 7 && <CuddleStage recipientName={recipientName} accent={accent} onNext={next} />}
          {stage === 8 && <LastGiftStage recipientName={recipientName} accent={accent} onNext={next} />}
          {stage === 9 && (
            <FireworksStage recipientName={recipientName} accent={accent} onNext={next} />
          )}
          {stage === 10 && (
            <SongStage
              recipientName={recipientName}
              senderName={senderName}
              message={message}
              photos={photos}
              accent={accent}
              onMusicPlay={onMusicPlay}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProgressBar({
  stages,
  current,
  onJump,
}: {
  stages: StageDef[];
  current: number;
  onJump: (i: number) => void;
}) {
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-2">
      <div className="flex w-full items-center gap-1.5">
        {stages.map((s, i) => (
          <button
            key={s.key}
            onClick={() => i <= current && onJump(i)}
            aria-label={i <= current ? `Back to ${s.label}` : s.label}
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
              i < current
                ? 'cursor-pointer bg-white/70'
                : i === current
                  ? 'bg-white'
                  : 'bg-white/15'
            }`}
            style={i === current ? { boxShadow: `0 0 12px ${accentGlow(s)}` } : undefined}
          />
        ))}
      </div>
      <p className="text-xs tracking-wide text-white/50">{stages[current].label}</p>
    </div>
  );

  function accentGlow(_s: StageDef) {
    return 'rgba(255,255,255,0.6)';
  }
}

function StageShell({
  children,
  hint,
}: {
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="relative flex min-h-[420px] w-full max-w-xl flex-col items-center justify-center gap-6 overflow-hidden px-3 text-center">
      <CartoonPets />
      <div className="relative z-10 flex w-full flex-col items-center gap-6">{children}</div>
      {hint && <p className="relative z-10 animate-pulse-soft text-sm text-white/50">{hint}</p>}
    </div>
  );
}

function CartoonPets() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-2 z-0 flex items-end justify-between px-5 opacity-80 sm:px-12" aria-hidden="true">
      <div className="relative flex h-20 w-20 items-center justify-center rounded-[45%] border border-white/20 bg-[#f7b6cf]/30 text-5xl shadow-lg shadow-[#f472b6]/10">
        <span className="absolute -top-4 left-1 h-7 w-7 rotate-[-18deg] rounded-tl-[70%] rounded-tr-[20%] rounded-br-[20%] rounded-bl-[20%] border border-white/20 bg-[#f7b6cf]/70" />
        <span className="absolute -top-4 right-1 h-7 w-7 rotate-[18deg] rounded-tl-[20%] rounded-tr-[70%] rounded-br-[20%] rounded-bl-[20%] border border-white/20 bg-[#f7b6cf]/70" />
        <span className="relative">🐱</span>
      </div>
      <div className="relative flex h-20 w-20 items-center justify-center rounded-[45%] border border-white/20 bg-[#c9b8f5]/30 text-5xl shadow-lg shadow-[#a78bfa]/10">
        <span className="absolute -top-2 left-0 h-9 w-5 -rotate-12 rounded-full border border-white/20 bg-[#c9b8f5]/70" />
        <span className="absolute -top-2 right-0 h-9 w-5 rotate-12 rounded-full border border-white/20 bg-[#c9b8f5]/70" />
        <span className="relative">🐶</span>
      </div>
    </div>
  );
}

function NextButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="btn btn-glow group flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5"
      style={{ background: 'linear-gradient(135deg,#f472b6,#a78bfa)' }}
    >
      {label}
      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}

/* ---------- Stage 1: Opening ---------- */

function OpeningStage({
  recipientName,
  accent,
  onNext,
}: {
  recipientName: string;
  accent: string;
  onNext: () => void;
}) {
  const [opened, setOpened] = useState(false);

  const open = () => {
    setOpened(true);
    playPop();
    burstConfetti(accent);
    setTimeout(onNext, 1400);
  };

  return (
    <StageShell hint={opened ? undefined : 'Tap the gift to begin the surprise'}>
      <motion.button
        onClick={open}
        disabled={opened}
        className="relative grid h-44 w-44 cursor-pointer place-items-center outline-none"
        animate={opened ? { scale: [1, 1.25, 0], opacity: opened ? [1, 1, 0] : 1 } : { y: [0, -8, 0] }}
        transition={opened ? { duration: 0.9 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Open your surprise"
      >
        <span
          className="absolute inset-0 rounded-full blur-2xl"
          style={{ background: `radial-gradient(circle, ${accent}55, transparent 70%)` }}
        />
        <Gift className="relative h-20 w-20 text-white" strokeWidth={1.2} />
      </motion.button>

      {!opened && (
        <>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Something special for {recipientName}
          </h2>
          <p className="max-w-md text-white/60">
            A little world of surprises has been made just for you. Ready?
          </p>
        </>
      )}
      {opened && (
        <motion.p
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-display text-3xl"
        >
          Let the magic begin...
        </motion.p>
      )}
    </StageShell>
  );
}

/* ---------- Stage 2: Balloon words ---------- */

type Balloon = { id: number; word: string; color: string; x: number; delay: number; popped: boolean };

const BALLOON_COLORS = ['#f472b6', '#a78bfa', '#7ef0c9', '#fbbf24', '#fb7185', '#60a5fa', '#f97316', '#34d399'];

function BalloonStage({
  message,
  accent,
  recipientName,
  onNext,
}: {
  message: string;
  accent: string;
  recipientName: string;
  onNext: () => void;
}) {
  // Split the personal message into short chunks — one per balloon (max 8).
  const words = useMemo(() => {
    const chunks = message
      .replace(/\n+/g, ' ')
      .split(/\s+/)
      .reduce<string[]>((acc, w) => {
        const last = acc[acc.length - 1];
        if (last && (last + ' ' + w).length <= 14) acc[acc.length - 1] = `${last} ${w}`;
        else acc.push(w);
        return acc;
      }, []);
    const picked = chunks.slice(0, 8);
    return picked.length > 0 ? picked : ['Happy', 'Birthday', 'Dear', recipientName];
  }, [message, recipientName]);

  const [balloons, setBalloons] = useState<Balloon[]>(() =>
    words.map((word, i) => ({
      id: i,
      word,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      x: 8 + (i % 4) * 24 + (i > 3 ? 10 : 0),
      delay: i * 0.35,
      popped: false,
    }))
  );
  const [burst, setBurst] = useState(false);

  const remaining = balloons.filter((b) => !b.popped).length;

  const pop = (id: number) => {
    playPop();
    setBalloons((prev) => {
      const nextBalloons = prev.map((b) => (b.id === id ? { ...b, popped: true } : b));
      if (nextBalloons.every((b) => b.popped)) {
        setTimeout(() => {
          burstConfetti(accent);
          setBurst(true);
        }, 400);
      }
      return nextBalloons;
    });
  };

  return (
    <StageShell
      hint={
        burst
          ? undefined
          : remaining === words.length
            ? `Each balloon carries words meant for you, ${recipientName}. Pop them all!`
            : `${remaining} balloon${remaining === 1 ? '' : 's'} left...`
      }
    >
      {burst ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-6"
        >
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Every word is for you, {recipientName}
          </h2>
          <NextButton onClick={onNext} label="More surprises" />
        </motion.div>
      ) : (
        <div className="relative h-80 w-full max-w-lg">
          {balloons.map((b) => (
            <Balloon key={b.id} balloon={b} onPop={() => pop(b.id)} />
          ))}
        </div>
      )}
    </StageShell>
  );
}

function Balloon({ balloon, onPop }: { balloon: Balloon; onPop: () => void }) {
  const floatRef = useRef<HTMLButtonElement>(null);

  return (
    <AnimatePresence>
      {!balloon.popped ? (
        <motion.button
          ref={floatRef}
          onClick={onPop}
          className="absolute bottom-0 flex cursor-pointer flex-col items-center outline-none"
          style={{ left: `${balloon.x}%` }}
          initial={{ y: 320, opacity: 0 }}
          animate={{ y: [0, -14, 0], opacity: 1 }}
          exit={{ scale: [1, 1.4, 0], opacity: [1, 1, 0], transition: { duration: 0.35 } }}
          transition={{
            y: { duration: 3 + balloon.delay, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: 0.6, delay: balloon.delay },
          }}
          whileHover={{ scale: 1.08 }}
          aria-label={`Pop the balloon with the word ${balloon.word}`}
        >
          <span
            className="relative grid h-24 w-20 place-items-center rounded-[50%] shadow-lg transition-shadow hover:shadow-xl"
            style={{
              background: `radial-gradient(circle at 32% 28%, #ffffff55, ${balloon.color} 55%, ${balloon.color}cc)`,
              boxShadow: `0 8px 24px ${balloon.color}55`,
            }}
          >
            <span className="absolute left-4 top-3 h-4 w-6 rounded-[50%] bg-white/50 blur-[2px]" />
            <span className="px-2 text-center text-xs font-bold text-[#2b1230]">{balloon.word}</span>
          </span>
          <span className="h-8 w-px bg-white/40" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

/* ---------- Stage 3: Cake ---------- */

function CakeStage({
  recipientName,
  accent,
  onNext,
}: {
  recipientName: string;
  accent: string;
  onNext: () => void;
}) {
  const [done, setDone] = useState(false);

  return (
    <StageShell hint={done ? undefined : 'Blow out every candle to make your wish'}>
      {!done ? (
        <>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Make a wish, {recipientName}
          </h2>
          <BirthdayCake
            accent={accent}
            recipientName={recipientName}
            onAllBlown={() => setTimeout(() => setDone(true), 1200)}
          />
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-6"
        >
          <PartyPopper className="h-12 w-12 text-gold-300" />
          <h2 className="font-display text-3xl font-semibold">Your wish is on its way</h2>
          <NextButton onClick={onNext} label="Keep going" />
        </motion.div>
      )}
    </StageShell>
  );
}

/* ---------- Stage 4: Star shower (or photos) ---------- */

function StarStage({
  recipientName,
  accent,
  photos,
  onNext,
}: {
  recipientName: string;
  accent: string;
  photos: string[];
  onNext: () => void;
}) {
  const [caught, setCaught] = useState(false);

  useEffect(() => {
    if (!caught) return;
    burstConfetti(accent);
  }, [caught, accent]);

  if (photos.length > 0) {
    return <PhotoMomentStage photos={photos} recipientName={recipientName} onNext={onNext} />;
  }

  return (
    <StageShell hint={caught ? undefined : 'Tap the brightest star'}>
      <div className="relative flex h-64 w-full items-center justify-center">
        {Array.from({ length: 26 }).map((_, i) => {
          const lucky = i === 7;
          return (
            <motion.button
              key={i}
              onClick={() => lucky && !caught && setCaught(true)}
              className={`absolute ${lucky ? 'z-10 cursor-pointer' : 'cursor-default'}`}
              style={{
                left: `${(i * 37) % 92 + 4}%`,
                top: `${(i * 53) % 80 + 6}%`,
              }}
              animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.8, 1.15, 0.8] }}
              transition={{ duration: 2 + (i % 5) * 0.6, repeat: Infinity, delay: i * 0.18 }}
              aria-label={lucky ? 'Catch the star' : undefined}
            >
              <Star
                className={lucky ? 'h-9 w-9 text-gold-300' : 'h-3.5 w-3.5 text-white/50'}
                fill={lucky ? '#fcd34d' : 'none'}
              />
            </motion.button>
          );
        })}
      </div>
      {caught ? (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-6">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            You caught a star, {recipientName} — it is yours forever
          </h2>
          <NextButton onClick={onNext} label="Next surprise" />
        </motion.div>
      ) : (
        <h2 className="font-display text-2xl font-semibold text-white/85">
          A sky full of wishes, just for you
        </h2>
      )}
    </StageShell>
  );
}

function PhotoMomentStage({
  photos,
  recipientName,
  onNext,
}: {
  photos: string[];
  recipientName: string;
  onNext: () => void;
}) {
  const [idx, setIdx] = useState(0);

  return (
    <StageShell hint={`${idx + 1} of ${photos.length} — tap the photo for the next memory`}>
      <h2 className="font-display text-3xl font-semibold">Moments made of you, {recipientName}</h2>
      <motion.img
        key={photos[idx]}
        src={photos[idx]}
        alt={`Memory ${idx + 1}`}
        onClick={() => setIdx((i) => (i + 1) % photos.length)}
        initial={{ opacity: 0, scale: 0.94, rotate: idx % 2 ? 1.5 : -1.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-72 w-full max-w-md cursor-pointer rounded-3xl border border-white/20 object-cover shadow-2xl"
      />
      <NextButton onClick={onNext} label="Next surprise" />
    </StageShell>
  );
}

/* ---------- Stage 5: Hearts ---------- */

function HeartStage({
  recipientName,
  onNext,
}: {
  recipientName: string;
  accent: string;
  onNext: () => void;
}) {
  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: (i * 41) % 96,
        delay: i * 0.5,
        size: 14 + ((i * 7) % 18),
        duration: 6 + (i % 5),
      })),
    []
  );

  return (
    <StageShell hint="Surrounded by love, always">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            className="absolute"
            style={{ left: `${h.left}%` }}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '-15%', opacity: [0, 0.8, 0.8, 0] }}
            transition={{ duration: h.duration, repeat: Infinity, delay: h.delay, ease: 'linear' }}
          >
            <Heart className="text-blush-400" style={{ width: h.size, height: h.size }} fill="currentColor" />
          </motion.span>
        ))}
      </div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <Heart className="h-28 w-28 text-blush-400 drop-shadow-[0_0_35px_rgba(244,114,182,0.6)]" fill="currentColor" />
      </motion.div>
      <h2 className="font-display relative text-3xl font-semibold sm:text-4xl">
        You are loved more than words can hold, {recipientName}
      </h2>
      <div className="relative">
        <NextButton onClick={onNext} label="One more thing" />
      </div>
    </StageShell>
  );
}

/* ---------- Stage 6: Sweet memories ---------- */

function MemoryStage({
  recipientName,
  message,
  photos,
  onNext,
}: {
  recipientName: string;
  message: string;
  photos: string[];
  onNext: () => void;
}) {
  const [open, setOpen] = useState(false);
  const memoryText = message.split(/[.!?]/)[0].trim() || `Every moment with you is a favourite memory, ${recipientName}`;

  return (
    <StageShell hint={open ? undefined : 'Tap the memory card to turn it over'}>
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">Some sweet moments</h2>
      <motion.button
        onClick={() =>
          setOpen((value) => {
            if (value) playBark();
            else playMeow();
            return !value;
          })
        }
        className="group relative h-64 w-52 cursor-pointer [perspective:1000px]"
        whileHover={{ y: -6 }}
        aria-label={open ? 'Close memory card' : 'Open memory card'}
      >
        <motion.span
          className="absolute inset-0 block [transform-style:preserve-3d]"
          animate={{ rotateY: open ? 180 : 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          <span className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/25 bg-gradient-to-br from-[#f7b6cf] to-[#c9b8f5] p-5 text-[#3a2438] shadow-2xl [backface-visibility:hidden]">
            {photos[0] ? (
              <img src={photos[0]} alt="A special memory" className="h-36 w-full rounded-2xl object-cover" />
            ) : (
              <span className="text-6xl">🐱</span>
            )}
            <span className="mt-4 text-sm font-semibold">For {recipientName}</span>
            <span className="mt-1 text-xs opacity-70">tap to open</span>
          </span>
          <span className="absolute inset-0 flex [transform:rotateY(180deg)] flex-col items-center justify-center rounded-3xl border border-white/25 bg-[#fff4f8] p-6 text-[#3a2438] shadow-2xl [backface-visibility:hidden]">
            <span className="text-4xl">🐶</span>
            <span className="mt-4 font-script text-2xl">Our little moment</span>
            <span className="mt-3 text-sm leading-relaxed">{memoryText}</span>
          </span>
        </motion.span>
      </motion.button>
      {open && <NextButton onClick={onNext} label="Open the special message" />}
    </StageShell>
  );
}

/* ---------- Stage 7: Special message ---------- */

function MessageStage({
  recipientName,
  message,
  onNext,
}: {
  recipientName: string;
  message: string;
  onNext: () => void;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <StageShell hint={revealed ? undefined : 'Tap the cat to reveal the message'}>
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">A special message</h2>
      <motion.button
        onClick={() => {
          playMeow();
          setRevealed(true);
        }}
        className="relative cursor-pointer rounded-full outline-none"
        animate={revealed ? { scale: [1, 1.15, 1] } : { y: [0, -8, 0] }}
        transition={revealed ? { duration: 0.5 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Reveal the special message"
      >
        <span className="absolute inset-0 rounded-full bg-[#f472b6]/30 blur-2xl" />
        <span className="relative grid h-28 w-28 place-items-center rounded-full border-4 border-white/25 bg-[#f7b6cf]/80 text-7xl shadow-xl">
          🐱
        </span>
      </motion.button>
      <AnimatePresence mode="wait">
        {revealed ? (
          <motion.div
            initial={{ opacity: 0, y: 16, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            className="w-full max-w-md rounded-3xl border border-white/20 bg-[#fff4f8] p-6 text-left text-[#3a2438] shadow-2xl"
          >
            <div className="flex items-center gap-2 font-semibold">
              <Heart className="h-4 w-4 text-[#e85d93]" fill="currentColor" />
              For {recipientName}
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-7">{message}</p>
            <div className="mt-5 text-right text-2xl">🐶</div>
          </motion.div>
        ) : (
          <p className="max-w-sm text-white/60">A tiny cat is guarding words made especially for you.</p>
        )}
      </AnimatePresence>
      {revealed && <NextButton onClick={onNext} label="Choose your cuddle buddy" />}
    </StageShell>
  );
}

/* ---------- Stage 8: Cuddle choice ---------- */

function CuddleStage({
  recipientName,
  accent,
  onNext,
}: {
  recipientName: string;
  accent: string;
  onNext: () => void;
}) {
  const [choice, setChoice] = useState<'cat' | 'dog' | null>(null);

  const choose = (pet: 'cat' | 'dog') => {
    setChoice(pet);
    if (pet === 'cat') playMeow();
    else playBark();
    burstConfetti(accent);
  };

  return (
    <StageShell hint={choice ? undefined : 'Choose a cuddle buddy for your birthday'}>
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">Who is giving you a birthday hug?</h2>
      <div className="grid w-full max-w-md grid-cols-2 gap-4">
        {(['cat', 'dog'] as const).map((pet) => {
          const isCat = pet === 'cat';
          const selected = choice === pet;
          return (
            <motion.button
              key={pet}
              onClick={() => choose(pet)}
              whileHover={{ y: -6, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className={`rounded-3xl border p-5 transition ${selected ? 'border-white/70 bg-white/20' : 'border-white/15 bg-white/8 hover:border-white/40'}`}
              aria-pressed={selected}
            >
              <span className="block text-7xl">{isCat ? '🐱' : '🐶'}</span>
              <span className="mt-3 block font-semibold">{isCat ? 'Clever cat' : 'Cuddly dog'}</span>
              <span className="mt-1 block text-xs text-white/55">{isCat ? 'Soft purrs and sparkles' : 'Big hugs and happy tails'}</span>
            </motion.button>
          );
        })}
      </div>
      {choice && (
        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-5">
          <p className="font-display text-2xl">{choice === 'cat' ? 'The cat sends you the softest purrs' : 'The dog sends you the biggest birthday hug'}, {recipientName}.</p>
          <NextButton onClick={onNext} label="There is one last thing" />
        </motion.div>
      )}
    </StageShell>
  );
}

/* ---------- Stage 9: One last gift ---------- */

function LastGiftStage({
  recipientName,
  accent,
  onNext,
}: {
  recipientName: string;
  accent: string;
  onNext: () => void;
}) {
  const [opened, setOpened] = useState(false);

  const openGift = () => {
    setOpened(true);
    playPop();
    window.setTimeout(playBark, 140);
    burstConfetti(accent);
  };

  return (
    <StageShell hint={opened ? undefined : 'Tap the tiny gift to open it'}>
      {!opened ? (
        <>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">One last thing...</h2>
          <motion.button
            onClick={openGift}
            className="relative grid h-36 w-36 cursor-pointer place-items-center rounded-3xl border border-white/20 bg-[#f7b6cf]/30 text-7xl shadow-xl outline-none"
            animate={{ rotate: [-2, 2, -2], y: [0, -5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-label="Open the last gift"
          >
            🎁
          </motion.button>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-6">
          <div className="rounded-3xl border border-white/20 bg-[#fff4f8] p-7 text-[#3a2438] shadow-2xl">
            <div className="text-6xl">🐱 🐶</div>
            <p className="mt-4 font-display text-2xl font-semibold">Lots of love for you</p>
            <p className="mt-2 text-sm">Keep being wonderfully, completely you, {recipientName}.</p>
          </div>
          <NextButton onClick={onNext} label="Take me to the finale" />
        </motion.div>
      )}
    </StageShell>
  );
}

/* ---------- Stage 10: Fireworks ---------- */

function FireworksStage({
  recipientName,
  onNext,
}: {
  recipientName: string;
  accent: string;
  onNext: () => void;
}) {
  const [launched, setLaunched] = useState(false);

  const launch = () => {
    setLaunched(true);
    fireworksShow(4500, '#fbbf24');
  };

  return (
    <StageShell hint={launched ? undefined : 'Tap to light up your sky'}>
      {!launched ? (
        <>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            The sky owes you a celebration, {recipientName}
          </h2>
          <button
            onClick={launch}
            className="btn btn-glow cursor-pointer rounded-full px-10 py-5 text-lg"
            style={{
              background: 'linear-gradient(135deg,#fbbf24,#f97316)',
              color: '#1a0a20',
              boxShadow: '0 0 50px rgba(251,191,36,0.4)',
            }}
          >
            <Sparkles className="h-5 w-5" />
            Light up the sky
          </button>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-6">
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Happy Birthday, {recipientName}!
          </h2>
          <NextButton onClick={onNext} label="Your final surprise" />
        </motion.div>
      )}
    </StageShell>
  );
}

/* ---------- Stage 7: Spoken song ---------- */

function SongStage({
  recipientName,
  senderName,
  message,
  photos,
  accent,
  onMusicPlay,
}: {
  recipientName: string;
  senderName: string;
  message: string;
  photos: string[];
  accent: string;
  onMusicPlay: () => void;
}) {
  const [speaking, setSpeaking] = useState(false);
  const [spoken, setSpoken] = useState(false);

  const song = useMemo(
    () =>
      `Happy birthday, ${recipientName}. ${message} With love, from ${senderName}.`,
    [recipientName, message, senderName]
  );

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const play = () => {
    if (!('speechSynthesis' in window)) {
      setSpoken(true);
      onMusicPlay();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(song);
    utterance.rate = 0.92;
    utterance.pitch = 1.05;
    utterance.onstart = () => {
      setSpeaking(true);
      onMusicPlay();
    };
    utterance.onend = () => {
      setSpeaking(false);
      setSpoken(true);
      burstConfetti(accent);
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setSpoken(true);
    };
    window.speechSynthesis.speak(utterance);
  };

  return (
    <StageShell>
      {photos.length > 0 && (
        <div className="flex max-w-md gap-3">
          {photos.slice(0, 3).map((p, i) => (
            <motion.img
              key={p}
              src={p}
              alt=""
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="h-24 w-1/3 rounded-2xl border border-white/20 object-cover"
            />
          ))}
        </div>
      )}
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">A song, spoken just for you</h2>
      <p className="max-w-md text-white/60">
        {spoken
          ? 'Happy birthday, from all of us to you.'
          : speaking
            ? 'Listen...'
            : `We wrote a little song for you, ${recipientName}. Press play and close your eyes.`}
      </p>
      {!speaking && (
        <button
          onClick={play}
          className="btn btn-glow flex cursor-pointer items-center gap-2 rounded-full px-10 py-5 text-lg"
          style={{
            background: `linear-gradient(135deg, ${accent}, #f472b6)`,
            color: '#1a0a20',
            boxShadow: `0 0 50px ${accent}55`,
          }}
        >
          <Volume2 className="h-5 w-5" />
          {spoken ? 'Play it again' : 'Play my song'}
        </button>
      )}
      {speaking && (
        <div className="flex items-end gap-1.5" aria-label="Playing">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              className="w-2 rounded-full bg-blush-300"
              animate={{ height: [8, 26, 8] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.12 }}
            />
          ))}
        </div>
      )}
      <p className="font-script relative text-3xl text-white/85">— {senderName}</p>
    </StageShell>
  );
}
