import { Link } from 'react-router-dom';
import { ArrowRight, Crown, Sparkles } from 'lucide-react';
import { CATEGORIES, TEMPLATES, THEMES, PLAN_ORDER } from '@/lib/catalog';
import { Reveal } from '@/components/Atmosphere';
import { usePageTitle } from '@/lib/seo';
import type { Plan } from '@/lib/supabase';

const TEMPLATE_EMOJI: Record<string, string> = {
  cake: '🎂', envelope: '💌', giftbox: '🎁', hearts: '❤️',
  fireworks: '🎆', letter: '✍️', slideshow: '📸', proposal: '💍',
};

export default function Explore() {
  usePageTitle(
    'Explore gifts',
    'Browse interactive gift experiences — birthday cakes, love letters, fireworks and more.'
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Reveal className="text-center">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Explore gifts</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/55">
          Ten occasions, eight interactive experiences and six beautiful themes — mix them freely.
        </p>
      </Reveal>

      {/* Occasions */}
      <section className="mt-14">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold">Occasions</h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.key} delay={i * 50}>
              <Link
                to={`/create?category=${c.key}`}
                className="glass group flex h-full flex-col items-center rounded-3xl p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-blush-400/40"
              >
                <span className="text-4xl transition-transform duration-300 group-hover:scale-125">{c.emoji}</span>
                <h3 className="mt-3 font-medium">{c.name}</h3>
                <p className="mt-1 text-xs text-white/45">{c.tagline}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experiences */}
      <section className="mt-16">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold">Interactive experiences</h2>
          <p className="mt-2 text-sm text-white/50">Every gift opens with a moment of magic.</p>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEMPLATES.map((t, i) => (
            <Reveal key={t.key} delay={i * 50}>
              <div className="glass h-full rounded-3xl p-6">
                <span className="text-3xl">{TEMPLATE_EMOJI[t.key]}</span>
                <h3 className="mt-3 flex items-center gap-2 font-semibold">
                  {t.name}
                  {PLAN_ORDER[t.minPlan] > 0 && (
                    <span className="rounded-full bg-gold-400/20 px-2 py-0.5 text-[10px] font-bold text-gold-300">
                      {t.minPlan.toUpperCase()}
                    </span>
                  )}
                </h3>
                <p className="mt-1 text-sm text-white/50">{t.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Themes */}
      <section className="mt-16">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold">Themes</h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {THEMES.map((t, i) => (
            <Reveal key={t.key} delay={i * 40}>
              <div className="overflow-hidden rounded-3xl border border-white/12">
                <div className="flex h-28 items-end p-3" style={{ background: t.bg }}>
                  <span className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: `${t.accent}33`, color: t.accent }}>
                    {t.name}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <Reveal className="mt-20 text-center">
        <div className="glass relative overflow-hidden rounded-[2.5rem] p-10 sm:p-14">
          <h2 className="font-display text-3xl font-semibold">Found the one?</h2>
          <p className="mt-2 text-white/55">Make it personal in the next two minutes.</p>
          <Link to="/create" className="btn btn-primary mt-7 text-base">
            Start creating <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}

export function PlanBadge({ plan }: { plan: Plan }) {
  if (plan === 'free') return <span className="rounded-full bg-mint/15 px-2 py-0.5 text-[10px] font-bold text-mint">FREE</span>;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-gold-400/20 px-2 py-0.5 text-[10px] font-bold text-gold-300">
      {plan === 'premium' ? <Crown className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
      {plan.toUpperCase()}
    </span>
  );
}
