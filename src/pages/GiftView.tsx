import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchGiftBySlug, incrementViews, type Gift } from '@/lib/supabase';
import { GiftExperience } from '@/components/gift/GiftExperience';
import { usePageTitle } from '@/lib/seo';
import { Gift as GiftIcon, Loader2, HeartCrack } from 'lucide-react';
import { Logo } from '@/components/Shell';

export default function GiftView() {
  const { slug } = useParams<{ slug: string }>();
  const [gift, setGift] = useState<Gift | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  usePageTitle(gift ? `A surprise for ${gift.recipient_name}` : 'A surprise awaits');

  useEffect(() => {
    let cancelled = false;
    if (!slug) return;
    (async () => {
      try {
        const g = await fetchGiftBySlug(slug);
        if (cancelled) return;
        if (g && g.published) {
          setGift(g);
          setState('ready');
          incrementViews(slug).catch(() => undefined);
        } else {
          setState('unavailable');
        }
      } catch {
        if (!cancelled) setState('unavailable');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (state === 'loading') {
    return (
      <div className="grid min-h-[70vh] place-items-center">
        <div className="flex flex-col items-center gap-4 text-white/60">
          <Loader2 className="h-10 w-10 animate-spin text-blush-400" />
          <p>Unwrapping your surprise...</p>
        </div>
      </div>
    );
  }

  if (state === 'unavailable' || !gift) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-4">
        <div className="glass max-w-md rounded-3xl p-10 text-center">
          <HeartCrack className="mx-auto h-12 w-12 text-blush-400" />
          <h1 className="font-display mt-4 text-2xl font-semibold">This gift isn't available</h1>
          <p className="mt-2 text-white/55">
            The link may have expired, or the gift is still being prepared. Ask the sender to
            share the link again.
          </p>
          <a href="/" className="btn btn-ghost mt-8">
            <GiftIcon className="h-4 w-4" /> Create your own surprise
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="-mt-16">
      <div className="absolute inset-x-0 top-0 z-20 flex justify-start p-4">
        <div className="opacity-70 [&_span]:!text-white">
          <Logo light />
        </div>
      </div>
      <GiftExperience gift={gift} />
      <p className="py-6 text-center text-xs text-white/35">
        Made with Surprise Studio — create your own at {window.location.host}
      </p>
    </div>
  );
}
