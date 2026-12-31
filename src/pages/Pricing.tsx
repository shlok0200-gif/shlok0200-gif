import { Link } from 'react-router-dom';
import { ArrowRight, Check, Crown, Sparkles, ShieldCheck, CreditCard } from 'lucide-react';
import { PLANS } from '@/lib/catalog';
import { Reveal } from '@/components/Atmosphere';
import { usePageTitle } from '@/lib/seo';

const FAQ = [
  {
    q: 'Do recipients need an account?',
    a: 'Never. Anyone with your private gift link can open it instantly in any browser — no sign-up, no app install.',
  },
  {
    q: 'Can I try it before paying?',
    a: 'Yes. The Free plan lets you create and share complete gifts with personalised text and core animations, forever.',
  },
  {
    q: 'When do I pay for Plus or Premium?',
    a: 'Only when you check out for a paid plan. Selecting a plan inside the gift builder is free — it simply unlocks the features for that gift.',
  },
  {
    q: 'Can I edit a gift after sharing it?',
    a: 'Yes. Edit any gift from your dashboard and save — the link stays exactly the same, so your recipient always sees the latest version.',
  },
];

export default function Pricing() {
  usePageTitle(
    'Pricing',
    'Simple plans for every surprise — start free, upgrade for photos, music and premium experiences.'
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Reveal className="text-center">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Pricing</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/55">
          Start free. Upgrade when the moment calls for more magic. Every plan creates real,
          shareable gifts.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.key} delay={i * 100}>
            <div
              className={`relative flex h-full flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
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
              <h2 className="font-display flex items-center gap-2 text-xl font-semibold">
                {p.key === 'premium' ? <Crown className="h-5 w-5 text-gold-300" /> : <Sparkles className="h-5 w-5 text-blush-300" />}
                {p.name}
              </h2>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold">{p.price}</span>
                <span className="text-sm text-white/45">{p.period}</span>
              </div>
              <p className="mt-2 text-sm text-white/55">{p.blurb}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-white/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to={p.key === 'free' ? '/create' : `/create?plan=${p.key}`}
                className={`btn mt-8 w-full ${p.highlight ? 'btn-primary' : 'btn-ghost'}`}
              >
                {p.key === 'free' ? 'Start free' : `Choose ${p.name}`}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <div className="glass flex flex-col items-center gap-3 rounded-3xl p-6 text-center sm:flex-row sm:justify-center">
          <CreditCard className="h-5 w-5 text-gold-300" />
          <p className="text-sm text-white/60">
            Payments are enabled through a secure checkout once a payment account is connected —
            you will never be charged without seeing a confirmation first.
          </p>
          <ShieldCheck className="h-5 w-5 text-mint" />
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
