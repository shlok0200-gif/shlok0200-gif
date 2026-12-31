import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Wand2, Share2, ShieldCheck, PlayCircle, Gift as GiftIcon } from 'lucide-react';
import { CATEGORIES, PLANS } from '@/lib/catalog';
import { FloatingHearts, Reveal } from '@/components/Atmosphere';
import { usePageTitle } from '@/lib/seo';

const HOW_IT_WORKS = [
  {
    icon: Wand2,
    title: 'Personalise',
    text: 'Add names, your message, photos and music in a guided, step-by-step builder.',
  },
  {
    icon: PlayCircle,
    title: 'Preview',
    text: 'Watch your surprise come alive exactly the way your loved one will see it.',
  },
  {
    icon: Share2,
    title: 'Share the magic',
    text: 'One unique link — send it on WhatsApp, Instagram, or anywhere you like.',
  },
];

const FEATURES = [
  {
    icon: GiftIcon,
    title: 'Interactive experiences',
    text: 'Blow out candles, open envelopes, unwrap gift boxes and set off fireworks — every gift is a tiny moment of theatre.',
  },
  {
    icon: Sparkles,
    title: 'Beautiful themes',
    text: 'Rose, lavender, midnight, sunset and more — each with matching animations and typography.',
  },
  {
    icon: ShieldCheck,
    title: 'No account needed',
    text: 'Recipients open your link instantly in any browser. Nothing to install, nothing to sign up for.',
  },
];

export default function Home() {
  usePageTitle(undefined, 'Create magical digital surprises for the people who matter most.');
  return (
    <div>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden">
        <FloatingHearts count={16} opacity={0.4} />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-blush-500/15 blur-[140px]" />
        <div className="relative mx-auto max-w-5xl px-4 pb-24 pt-20 text-center sm:px-6 sm:pt-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-blush-400/30 bg-blush-500/10 px-4 py-1.5 text-sm text-blush-200">
              <Sparkles className="h-4 w-4" />
              Digital gifts made with love
            </span>
          </div>
          <h1
            className="animate-fade-up font-display mt-6 text-4xl font-semibold leading-[1.15] sm:text-6xl"
            style={{ animationDelay: '120ms' }}
          >
            Make Every Moment{' '}
            <span className="animate-shimmer bg-gradient-to-r from-blush-400 via-gold-300 to-lav-300 bg-clip-text text-transparent">
              Unforgettable
            </span>{' '}
            <span aria-hidden>❤️</span>
          </h1>
          <p
            className="animate-fade-up mx-auto mt-5 max-w-2xl text-lg text-white/60 sm:text-xl"
            style={{ animationDelay: '240ms' }}
          >
            Create magical digital surprises for the people who matter most.
          </p>
          <div
            className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animationDelay: '360ms' }}
          >
            <Link to="/create" className="btn btn-primary text-base">
              Create a Surprise
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/explore" className="btn btn-ghost text-base">
              Explore Gifts
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-white/40">
            <span className="flex -space-x-1.5">
              {['#ec4899', '#a78bfa', '#fbbf24', '#7ef0c9'].map((c) => (
                <span key={c} className="h-6 w-6 rounded-full border-2 border-deep" style={{ background: c }} />
              ))}
            </span>
            Loved by thousands of gift-givers across India
          </div>
        </div>
      </section>

      {/* ---------------- Categories ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">A surprise for every occasion</h2>
          <p className="mt-3 text-white/55">Pick a category and we will set the stage.</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.key} delay={i * 60}>
              <Link
                to={`/create?category=${c.key}`}
                className="glass group flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blush-400/40 hover:shadow-xl hover:shadow-blush-500/10"
              >
                <span className="text-4xl transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6">
                  {c.emoji}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-white/50">{c.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blush-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Create <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Three steps to an unforgettable smile</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="glass relative h-full rounded-3xl p-8 text-center">
                <span className="absolute -top-4 left-1/2 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-blush-500 to-lav-400 font-display text-sm font-bold shadow-lg">
                  {i + 1}
                </span>
                <s.icon className="mx-auto h-10 w-10 text-blush-300" />
                <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Features ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <div className="glass h-full rounded-3xl p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/8">
                  <f.icon className="h-6 w-6 text-gold-300" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Pricing preview ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Simple, honest pricing</h2>
          <p className="mt-3 text-white/55">Start free. Upgrade when the moment calls for more magic.</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.key} delay={i * 100}>
              <div
                className={`relative h-full rounded-3xl p-8 ${
                  p.highlight
                    ? 'border border-blush-400/50 bg-gradient-to-b from-blush-500/15 to-lav-500/10 shadow-xl shadow-blush-500/15'
                    : 'glass'
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blush-500 to-lav-400 px-4 py-1 text-xs font-bold">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold">{p.price}</span>
                  <span className="text-sm text-white/45">{p.period}</span>
                </div>
                <p className="mt-2 text-sm text-white/55">{p.blurb}</p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-white/70">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <Link to="/pricing" className="btn btn-ghost">
            See full pricing <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-blush-400/25 bg-gradient-to-br from-blush-500/20 via-plum to-lav-500/20 p-10 text-center sm:p-16">
            <FloatingHearts count={10} opacity={0.35} />
            <h2 className="font-display relative text-3xl font-semibold sm:text-5xl">
              Someone special is waiting for their surprise
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/60">
              It takes two minutes to make their entire day.
            </p>
            <Link to="/create" className="btn btn-primary relative mt-8 text-base">
              Create a Surprise <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
