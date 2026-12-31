import { Check, Crown, Sparkles } from 'lucide-react';
import type { Plan } from '@/lib/supabase';
import { PLANS } from '@/lib/catalog';

/** Inline plan selector used in the builder. Selection is free — payment is handled on the pricing page. */
export function PlanPicker({ plan, onChange }: { plan: Plan; onChange: (p: Plan) => void }) {
  return (
    <div>
      <h3 className="font-display text-xl font-semibold">Plan for this gift</h3>
      <p className="mt-1 text-sm text-white/50">
        Choose the feature level for this gift. You will only pay when you check out on the
        pricing page — selecting here is free.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {PLANS.map((p) => {
          const active = plan === p.key;
          return (
            <button
              key={p.key}
              onClick={() => onChange(p.key)}
              aria-pressed={active}
              className={`relative rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                active
                  ? 'border-blush-400/70 bg-blush-500/15 shadow-lg shadow-blush-500/15'
                  : 'border-white/12 bg-white/5 hover:border-white/30'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-2.5 right-4 rounded-full bg-gradient-to-r from-blush-500 to-lav-400 px-2.5 py-0.5 text-[10px] font-bold">
                  POPULAR
                </span>
              )}
              <span className="flex items-center gap-2 font-semibold">
                {p.key === 'premium' ? <Crown className="h-4 w-4 text-gold-300" /> : <Sparkles className="h-4 w-4 text-blush-300" />}
                {p.name} · {p.price}
              </span>
              <span className="mt-2 block text-xs text-white/50">{p.blurb}</span>
              <ul className="mt-3 space-y-1.5">
                {p.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-xs text-white/65">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-mint" />
                    {f}
                  </li>
                ))}
              </ul>
              {active && (
                <span className="mt-3 inline-block rounded-full bg-mint/20 px-2.5 py-0.5 text-[11px] font-semibold text-mint">
                  Selected
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
