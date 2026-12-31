import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Check, Eye, Globe, Lock, Loader2, PartyPopper, Send, Sparkles, Wand2,
} from 'lucide-react';
import {
  CATEGORIES, TEMPLATES, THEMES, PLAN_ORDER, planAtLeast, categoryByKey,
} from '@/lib/catalog';
import {
  getDeviceId, createGift, updateGift, fetchGiftBySlug, setGiftPublished, supabase,
  type Gift, type GiftDraft, type GiftTemplateKey, type Plan,
} from '@/lib/supabase';
import { usePageTitle } from '@/lib/seo';
import { PhotosStep } from './create/PhotosStep';
import { MusicStep, type MusicChoice } from './create/MusicStep';
import { GiftExperience } from '@/components/gift/GiftExperience';
import { CopyField } from '@/components/CopyField';
import { PlanPicker } from './create/PlanPicker';

const STEPS = ['Type', 'Message', 'Look', 'Finish'] as const;

const TEMPLATE_OPTIONS: { key: GiftTemplateKey; name: string; emoji: string; minPlan: Plan; hint: string }[] = [
  { key: 'cake', name: 'Birthday Cake', emoji: '🎂', minPlan: 'free', hint: 'Blow out the candles' },
  { key: 'envelope', name: 'Love Envelope', emoji: '💌', minPlan: 'free', hint: 'A sealed letter' },
  { key: 'giftbox', name: 'Mystery Gift Box', emoji: '🎁', minPlan: 'free', hint: 'Shake to unwrap' },
  { key: 'hearts', name: 'Floating Hearts', emoji: '❤️', minPlan: 'free', hint: 'Hearts & flowers' },
  { key: 'fireworks', name: 'Fireworks Night', emoji: '🎆', minPlan: 'free', hint: 'Light up the sky' },
  { key: 'letter', name: 'Handwritten Letter', emoji: '✍️', minPlan: 'free', hint: 'Writes itself' },
  { key: 'slideshow', name: 'Photo Story', emoji: '📸', minPlan: 'plus', hint: 'Photo slideshow' },
  { key: 'proposal', name: 'The Big Question', emoji: '💍', minPlan: 'plus', hint: 'Pop the question' },
];

type Errors = Partial<Record<'recipient_name' | 'sender_name' | 'message', string>>;

export default function CreatePage({ editMode = false }: { editMode?: boolean }) {
  usePageTitle(editMode ? 'Edit gift' : 'Create a surprise');
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [params] = useSearchParams();

  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState<Plan>('free');
  const [draft, setDraft] = useState<GiftDraft>({
    recipient_name: '',
    sender_name: '',
    message: '',
    category: params.get('category') ?? 'birthday',
    template: 'cake',
    theme: 'rose',
    plan: 'free',
    photos: [],
    music_url: null,
    music_title: null,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [stepError, setStepError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [published, setPublished] = useState<Gift | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const deviceId = useMemo(() => getDeviceId(), []);

  // Load an existing gift in edit mode.
  useEffect(() => {
    if (!editMode || !id) return;
    let cancelled = false;
    (async () => {
      try {
        const gift = await fetchGiftById(id);
        if (cancelled) return;
        if (!gift) {
          setLoadError('Gift not found.');
          return;
        }
        setPlan(gift.plan);
        setDraft({
          recipient_name: gift.recipient_name,
          sender_name: gift.sender_name,
          message: gift.message,
          category: gift.category,
          template: gift.template,
          theme: gift.theme,
          plan: gift.plan,
          photos: gift.photos,
          music_url: gift.music_url,
          music_title: gift.music_title,
        });
      } catch {
        if (!cancelled) setLoadError('Could not load this gift.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [editMode, id]);

  const category = categoryByKey(draft.category);

  // When the category changes, suggest its natural template (once, from the category default).
  const pickCategory = (key: string) => {
    const c = categoryByKey(key);
    setDraft((d) => ({
      ...d,
      category: key,
      template: c.template,
      plan: planAtLeast(d.plan, c.minPlan) ? d.plan : c.minPlan === 'plus' ? 'plus' : d.plan,
    }));
    setStepError(null);
  };

  const pickTemplate = (key: GiftTemplateKey) => {
    const t = TEMPLATE_OPTIONS.find((o) => o.key === key);
    if (!t) return;
    setDraft((d) => ({ ...d, template: key }));
    if (PLAN_ORDER[plan] < PLAN_ORDER[t.minPlan]) {
      // selecting a premium-looking template suggests upgrading the in-app plan
      setPlan(t.minPlan);
      setDraft((d) => ({ ...d, plan: t.minPlan }));
    }
    setStepError(null);
  };

  const pickTheme = (key: string) => {
    setDraft((d) => ({ ...d, theme: key }));
  };

  const gate = {
    maxPhotos: plan === 'premium' ? 8 : plan === 'plus' ? 6 : 0,
    customMusic: plan === 'premium',
  };

  const validateStep = (s: number): boolean => {
    const e: Errors = {};
    if (s === 0) {
      if (draft.recipient_name.trim().length < 1) e.recipient_name = "Please add your recipient's name.";
      if (draft.sender_name.trim().length < 1) e.sender_name = 'Please add your own name.';
    }
    if (s === 1 && draft.message.trim().length < 3) e.message = 'Please write a short message (at least 3 characters).';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    setStepError(null);
    if (!validateStep(step)) return;
    if (step === 2) {
      // plan-dependent validation
      if (plan === 'free' && draft.photos.length > 0) {
        setStepError('Photos are a Plus feature — remove them or switch your plan.');
        return;
      }
      if (plan === 'free' && draft.music_url) {
        setStepError('Music is a Premium feature — remove it or switch your plan.');
        return;
      }
      if (plan === 'plus' && draft.music_url) {
        setStepError('Custom music is a Premium feature — remove it or switch your plan.');
        return;
      }
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const back = () => {
    setStepError(null);
    setStep((s) => Math.max(s - 1, 0));
  };

  const buildDraft = (): GiftDraft => ({ ...draft, plan });

  const handleSave = async (publishNow: boolean) => {
    setStepError(null);
    for (let s = 0; s <= 1; s++) {
      if (!validateStep(s)) {
        setStep(s);
        return;
      }
    }
    setSaving(true);
    try {
      let saved: Gift;
      if (editMode && id) {
        saved = await updateGift(id, buildDraft(), deviceId);
      } else {
        saved = await createGift(buildDraft(), deviceId);
      }
      if (publishNow && !saved.published) {
        await setGiftPublished(saved.id, true, deviceId);
        saved = { ...saved, published: true };
      }
      setPublished(saved);
      topRef.current?.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      setStepError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while saving. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loadError) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <p className="glass rounded-3xl p-8 text-white/70">{loadError}</p>
      </div>
    );
  }

  if (published) {
    return (
      <SuccessScreen
        gift={published}
        onEditMore={() => setPublished(null)}
        onPublish={async () => {
          await setGiftPublished(published.id, true, deviceId);
          setPublished({ ...published, published: true });
        }}
      />
    );
  }

  const previewGift: Gift = {
    id: 'preview',
    slug: 'preview',
    device_id: deviceId,
    recipient_name: draft.recipient_name.trim() || 'Someone special',
    sender_name: draft.sender_name.trim() || 'Your favourite person',
    message: draft.message.trim() || 'This is where your message will appear...',
    category: draft.category,
    template: draft.template,
    theme: draft.theme,
    plan,
    photos: draft.photos,
    music_url: draft.music_url,
    music_title: draft.music_title,
    published: true,
    views: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  return (
    <div ref={topRef} className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">
        {editMode ? 'Edit your gift' : 'Create a surprise'}
      </h1>
      <p className="mt-2 text-white/55">
        {editMode
          ? 'Adjust anything and save — your link stays the same.'
          : 'Four quick steps to a gift they will never forget.'}
      </p>

      {/* stepper */}
      <ol className="mt-8 flex items-center gap-2">
        {STEPS.map((label, i) => (
          <li key={label} className="flex flex-1 flex-col gap-2">
            <button
              onClick={() => i < step && setStep(i)}
              className={`flex items-center gap-2 text-left ${i < step ? 'cursor-pointer' : 'cursor-default'}`}
              disabled={i >= step}
            >
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition ${
                  i < step
                    ? 'bg-mint text-deep'
                    : i === step
                      ? 'bg-gradient-to-br from-blush-500 to-lav-400 text-white'
                      : 'bg-white/10 text-white/40'
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span className={`hidden text-sm font-medium sm:block ${i <= step ? 'text-white' : 'text-white/40'}`}>
                {label}
              </span>
            </button>
            <span className={`h-1 rounded-full ${i <= step ? 'bg-gradient-to-r from-blush-500 to-lav-400' : 'bg-white/10'}`} />
          </li>
        ))}
      </ol>

      <div className="glass mt-8 rounded-3xl p-6 sm:p-8">
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-semibold">Who is this for?</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="recipient">Recipient's name</label>
                  <input
                    id="recipient"
                    className={`input ${errors.recipient_name ? 'input-error' : ''}`}
                    placeholder="e.g. Aarav"
                    maxLength={60}
                    value={draft.recipient_name}
                    onChange={(e) => setDraft((d) => ({ ...d, recipient_name: e.target.value }))}
                  />
                  {errors.recipient_name && <p className="mt-1.5 text-sm text-rose-400">{errors.recipient_name}</p>}
                </div>
                <div>
                  <label className="label" htmlFor="sender">Your name</label>
                  <input
                    id="sender"
                    className={`input ${errors.sender_name ? 'input-error' : ''}`}
                    placeholder="e.g. Priya"
                    maxLength={60}
                    value={draft.sender_name}
                    onChange={(e) => setDraft((d) => ({ ...d, sender_name: e.target.value }))}
                  />
                  {errors.sender_name && <p className="mt-1.5 text-sm text-rose-400">{errors.sender_name}</p>}
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold">What's the occasion?</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => pickCategory(c.key)}
                    className={`rounded-2xl border p-4 text-center transition-all duration-200 hover:-translate-y-0.5 ${
                      draft.category === c.key
                        ? 'border-blush-400/70 bg-blush-500/15 shadow-lg shadow-blush-500/15'
                        : 'border-white/12 bg-white/5 hover:border-white/30'
                    }`}
                    aria-pressed={draft.category === c.key}
                  >
                    <span className="block text-2xl">{c.emoji}</span>
                    <span className="mt-1.5 block text-xs font-medium">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-display text-xl font-semibold">
              Your message for {draft.recipient_name.trim() || 'them'}
            </h2>
            <p className="mt-1 text-sm text-white/50">
              Speak from the heart — it shows word by word on the gift page.
            </p>
            <textarea
              className={`input mt-4 min-h-44 resize-y leading-relaxed ${errors.message ? 'input-error' : ''}`}
              placeholder={'Dear Aarav,\n\nHappy birthday! May this year bring you everything you wish for...'}
              maxLength={2000}
              value={draft.message}
              onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
            />
            <div className="mt-2 flex justify-between text-xs text-white/40">
              {errors.message ? <span className="text-rose-400">{errors.message}</span> : <span />}
              <span>{draft.message.length}/2000</span>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
              <Wand2 className="mr-2 inline h-4 w-4 text-gold-300" />
              Tip: mention a shared memory — it makes the surprise feel truly personal.
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-semibold">Choose the experience</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {TEMPLATE_OPTIONS.map((t) => {
                  const locked = PLAN_ORDER[plan] < PLAN_ORDER[t.minPlan];
                  return (
                    <button
                      key={t.key}
                      onClick={() => pickTemplate(t.key)}
                      className={`relative rounded-2xl border p-4 text-center transition-all duration-200 hover:-translate-y-0.5 ${
                        draft.template === t.key
                          ? 'border-blush-400/70 bg-blush-500/15 shadow-lg shadow-blush-500/15'
                          : 'border-white/12 bg-white/5 hover:border-white/30'
                      }`}
                      aria-pressed={draft.template === t.key}
                    >
                      <span className="block text-2xl">{t.emoji}</span>
                      <span className="mt-1.5 block text-xs font-semibold">{t.name}</span>
                      <span className="mt-0.5 block text-[11px] text-white/45">{t.hint}</span>
                      {locked && (
                        <span className="absolute right-2 top-2 rounded-full bg-gold-400/90 px-1.5 py-0.5 text-[10px] font-bold text-deep">
                          {t.minPlan === 'plus' ? 'PLUS' : 'PRO'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {PLAN_ORDER[plan] < PLAN_ORDER[draft.template === 'slideshow' || draft.template === 'proposal' ? 'plus' : 'free'] && (
                <p className="mt-3 text-sm text-gold-300">
                  This experience needs the {planAtLeast(plan, 'plus') ? 'Premium' : 'Plus'} plan — pick it in the plan selector below.
                </p>
              )}
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold">Theme</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {THEMES.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => pickTheme(t.key)}
                    className={`flex items-center gap-2.5 rounded-full border py-2 pl-3 pr-4 transition ${
                      draft.theme === t.key
                        ? 'border-blush-400/70 bg-blush-500/15'
                        : 'border-white/15 bg-white/5 hover:border-white/35'
                    }`}
                    aria-pressed={draft.theme === t.key}
                  >
                    <span
                      className="h-6 w-6 rounded-full border border-white/25"
                      style={{ background: t.bg }}
                    />
                    <span className="text-sm">{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold">Photos & music</h2>
              <p className="mt-1 text-sm text-white/50">
                Optional — available on the Plus and Premium plans.
              </p>
              <div className="mt-4">
                <PhotosStep
                  photos={draft.photos}
                  onChange={(urls) => setDraft((d) => ({ ...d, photos: urls }))}
                  gate={gate}
                  onError={setStepError}
                />
              </div>
              <div className="mt-6">
                <MusicStep
                  choice={draft.music_url ? { url: draft.music_url, title: draft.music_title ?? 'Track' } : null}
                  onChange={(c) => setDraft((d) => ({ ...d, music_url: c?.url ?? null, music_title: c?.title ?? null }))}
                  plan={plan}
                  onError={setStepError}
                />
              </div>
            </div>

            <PlanPicker plan={plan} onChange={(p) => { setPlan(p); setDraft((d) => ({ ...d, plan: p })); }} />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-display text-xl font-semibold">Ready to make their day?</h2>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm">
              <div className="grid gap-2 sm:grid-cols-2">
                <p><span className="text-white/50">To:</span> {draft.recipient_name.trim() || '—'}</p>
                <p><span className="text-white/50">From:</span> {draft.sender_name.trim() || '—'}</p>
                <p><span className="text-white/50">Occasion:</span> {category.emoji} {category.name}</p>
                <p><span className="text-white/50">Experience:</span> {TEMPLATE_OPTIONS.find((t) => t.key === draft.template)?.name}</p>
                <p><span className="text-white/50">Theme:</span> {THEMES.find((t) => t.key === draft.theme)?.name}</p>
                <p><span className="text-white/50">Plan:</span> <span className="capitalize">{plan}</span></p>
                <p><span className="text-white/50">Photos:</span> {draft.photos.length}</p>
                <p><span className="text-white/50">Music:</span> {draft.music_title ?? 'None'}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-mint/25 bg-mint/10 p-4 text-sm text-mint">
              <Lock className="mr-2 inline h-4 w-4" />
              Your gift link is private and unguessable. Only people you share it with can open it.
            </div>
          </div>
        )}

        {stepError && (
          <div className="mt-6 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-300">
            {stepError}
          </div>
        )}

        {/* nav */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <button onClick={back} className="btn btn-ghost !px-5" disabled={step === 0 || saving}>
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div className="flex flex-wrap items-center justify-end gap-3">
            <button onClick={() => setShowPreview(true)} className="btn btn-ghost !px-5" disabled={saving}>
              <Eye className="h-4 w-4" /> Preview
            </button>
            {step < STEPS.length - 1 ? (
              <button onClick={next} className="btn btn-primary">
                Next <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <>
                <button onClick={() => handleSave(false)} className="btn btn-ghost" disabled={saving}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                  Save as draft
                </button>
                <button onClick={() => handleSave(true)} className="btn btn-primary" disabled={saving}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {editMode ? 'Save & publish' : 'Publish gift'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {showPreview && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-0 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Gift preview"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="relative h-full w-full max-w-4xl overflow-hidden rounded-none sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPreview(false)}
              className="glass-strong absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full transition hover:scale-110"
              aria-label="Close preview"
            >
              ✕
            </button>
            <GiftExperience gift={previewGift} preview />
          </div>
        </div>
      )}
    </div>
  );
}

async function fetchGiftById(id: string): Promise<Gift | null> {
  const { data, error } = await supabase.from('gifts').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return (data as Gift) ?? null;
}

function SuccessScreen({
  gift,
  onEditMore,
  onPublish,
}: {
  gift: Gift;
  onEditMore: () => void;
  onPublish: () => Promise<void>;
}) {
  const navigate = useNavigate();
  const link = `${window.location.origin}/g/${gift.slug}`;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="glass animate-reveal-pop rounded-3xl p-8 text-center sm:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-blush-500 to-lav-400 shadow-xl shadow-blush-500/30">
          <PartyPopper className="h-8 w-8 text-white" />
        </span>
        <h1 className="font-display mt-6 text-3xl font-semibold">
          {gift.published ? 'Your gift is live!' : 'Draft saved!'}
        </h1>
        <p className="mt-2 text-white/55">
          {gift.published
            ? `Share this private link with ${gift.recipient_name} — no account needed to open it.`
            : 'Publish it any time from your dashboard.'}
        </p>

        <div className="mt-8">
          <CopyField value={link} label="Gift link" />
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`I made a little surprise for you ❤️ ${link}`)}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Share on WhatsApp
          </a>
          <a href={`/g/${gift.slug}`} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Eye className="h-4 w-4" /> Open gift page
          </a>
          <button onClick={() => navigate('/dashboard')} className="btn btn-ghost">
            Go to my gifts
          </button>
          <button onClick={onEditMore} className="btn btn-ghost">
            <Sparkles className="h-4 w-4" /> Create another
          </button>
        </div>
        {!gift.published && (
          <button onClick={onPublish} className="btn btn-gold mt-6">
            <Globe className="h-4 w-4" /> Publish now
          </button>
        )}
      </div>
    </div>
  );
}
