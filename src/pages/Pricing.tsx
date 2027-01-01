import { Link } from 'react-router-dom';
import { ArrowRight, Check, Gift, Sparkles, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/Atmosphere';
import { usePageTitle } from '@/lib/seo';

const EVERYTHING_INCLUDED = [
  'All experiences — birthday journey, love letter, fireworks and more',
  'Photo uploads (up to 8)',
  'Custom background music, or upload your own song',
  'Handwritten-letter animation',
  'Private, unguessable share links',
  'Unlimited gifts, forever',
];

const FAQ = [
  {
    q: 'Do recipients need an account?',
    a: 'Never. Anyone with your private gift link can open it instantly in any browser — no sign-up, no app install.',
  },
  {
    q: 'Is it really free?',
    a: 'Yes. Every feature — all experiences, photos, music and unlimited gifts — is completely free for everyone.',
  },
  {
    q: 'Can I edit a gift after sharing it?',
    a: 'Yes. Edit any gift from your dashboard and save — the link stays exactly the same, so your recipient always sees the latest version.',
  },
];

export default function Pricing() {
  usePageTitle('Pricing', 'Everything is free — create unlimited personalised gifts with photos, music and every experience included.');
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Reveal className="text-center">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Everything is free</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/55">
          Every surprise, every feature, every experience — completely free, for everyone, forever.
        </p>
      </Reveal>

      <div className="mx-auto mt-14 max-w-2xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-blush-400/50 bg-gradient-to-b from-blush-500/15 to-lav-500/10 p-10 text-center shadow-xl shadow-blush-500/15">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blush-500 to-lav-400 px-4 py-1 text-xs font-bold">
              ALL INCLUDED
            </span>
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-blush-500 to-lav-400 shadow-lg shadow-blush-500/30">
              <Gift className="h-8 w-8 text-white" />
            </span>
            <div className="mt-6 flex items-baseline justify-center gap-2">
              <span className="font-display text-6xl font-bold">₹0</span>
              <span className="text-white/55">forever</span>
            </div>
            <p className="mt-2 text-white/60">
              No plans, no paywalls, no catches. Just gifts made with love.
            </p>
            <ul className="mx-auto mt-8 max-w-md space-y-3 text-left">
              {EVERYTHING_INCLUDED.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/create" className="btn btn-primary mt-10 w-full">
              <Sparkles className="h-4 w-4" />
              Create your gift
            </Link>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <div className="glass flex flex-col items-center gap-3 rounded-3xl p-6 text-center sm:flex-row sm:justify-center">
          <ShieldCheck className="h-5 w-5 text-mint" />
          <p className="text-sm text-white/60">
            Gifts are private and unguessable. Only people you share the link with can open them.
          </p>
        </div>
      </Reveal>

      <section className="mx-auto mt-20 max-w-3xl">
        <Reveal>
          <h2 className="font-display text-center text-3xl font-semibold">Questions, answered</h2>
        </Reveal>
        <div className="mt-8 space-y-4">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="glass group rounded-2xl p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between font-medium">
                  {f.q}
                  <span className="text-blush-300 transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
