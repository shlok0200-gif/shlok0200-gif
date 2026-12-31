import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye, EyeOff, Globe, Loader2, Pencil, Send, Trash2, Copy, Check, Gift as GiftIcon, Plus,
} from 'lucide-react';
import {
  fetchMyGifts, deleteGift, setGiftPublished, getDeviceId, type Gift,
} from '@/lib/supabase';
import { categoryByKey, themeByKey } from '@/lib/catalog';
import { usePageTitle } from '@/lib/seo';
import { CopyField } from '@/components/CopyField';
import { Reveal } from '@/components/Atmosphere';

type Filter = 'all' | 'published' | 'drafts';

export default function Dashboard() {
  usePageTitle('My gifts', 'Manage the surprises you have created.');
  const [gifts, setGifts] = useState<Gift[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [confirmDelete, setConfirmDelete] = useState<Gift | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const deviceId = useMemo(() => getDeviceId(), []);

  const load = () => {
    fetchMyGifts(deviceId)
      .then((g) => setGifts(g))
      .catch(() => setError('Could not load your gifts. Please refresh and try again.'));
  };

  useEffect(load, [deviceId]);

  const shown = (gifts ?? []).filter((g) =>
    filter === 'all' ? true : filter === 'published' ? g.published : !g.published
  );

  const togglePublish = async (g: Gift) => {
    setBusyId(g.id);
    try {
      await setGiftPublished(g.id, !g.published, deviceId);
      setGifts((prev) => prev?.map((x) => (x.id === g.id ? { ...x, published: !g.published } : x)) ?? null);
    } catch {
      setError('Could not update this gift. Please try again.');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (g: Gift) => {
    setBusyId(g.id);
    try {
      await deleteGift(g.id, deviceId);
      setGifts((prev) => prev?.filter((x) => x.id !== g.id) ?? null);
      setConfirmDelete(null);
    } catch {
      setError('Could not delete this gift. Please try again.');
    } finally {
      setBusyId(null);
    }
  };

  const copyLink = async (g: Gift) => {
    const link = `${window.location.origin}/g/${g.slug}`;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      /* ignore */
    }
    setCopiedId(g.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">My gifts</h1>
          <p className="mt-2 text-white/55">
            {gifts === null
              ? 'Loading...'
              : `${gifts.length} surprise${gifts.length === 1 ? '' : 's'} created on this device`}
          </p>
        </div>
        <Link to="/create" className="btn btn-primary">
          <Plus className="h-4 w-4" /> New surprise
        </Link>
      </div>

      <div className="mt-6 flex gap-2">
        {(['all', 'published', 'drafts'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
              filter === f ? 'bg-white/15 text-white' : 'bg-white/5 text-white/50 hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-300">{error}</div>
      )}

      {gifts === null ? (
        <div className="grid min-h-64 place-items-center">
          <Loader2 className="h-9 w-9 animate-spin text-blush-400" />
        </div>
      ) : shown.length === 0 ? (
        <div className="glass mt-10 rounded-3xl p-14 text-center">
          <GiftIcon className="mx-auto h-12 w-12 text-blush-300" />
          <h2 className="font-display mt-4 text-2xl font-semibold">
            {filter === 'all' ? 'No surprises yet' : filter === 'published' ? 'Nothing published yet' : 'No drafts'}
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-white/55">
            Your gifts live here — create, publish and share them with a single link.
          </p>
          <Link to="/create" className="btn btn-primary mt-8">
            <Plus className="h-4 w-4" /> Create your first surprise
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((g, i) => (
            <Reveal key={g.id} delay={i * 60}>
              <GiftCard
                gift={g}
                busy={busyId === g.id}
                copied={copiedId === g.id}
                onTogglePublish={() => togglePublish(g)}
                onDelete={() => setConfirmDelete(g)}
                onCopy={() => copyLink(g)}
              />
            </Reveal>
          ))}
        </div>
      )}

      {confirmDelete && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setConfirmDelete(null)}
        >
          <div className="glass-strong w-full max-w-md rounded-3xl p-8 text-center" onClick={(e) => e.stopPropagation()}>
            <Trash2 className="mx-auto h-10 w-10 text-rose-400" />
            <h3 className="font-display mt-4 text-xl font-semibold">Delete this gift?</h3>
            <p className="mt-2 text-sm text-white/60">
              The gift page for {confirmDelete.recipient_name} will stop working immediately. This
              cannot be undone.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <button onClick={() => setConfirmDelete(null)} className="btn btn-ghost">Cancel</button>
              <button
                onClick={() => remove(confirmDelete)}
                className="btn bg-rose-600 text-white hover:bg-rose-500"
                disabled={busyId === confirmDelete.id}
              >
                {busyId === confirmDelete.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                Delete forever
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GiftCard({
  gift, busy, copied, onTogglePublish, onDelete, onCopy,
}: {
  gift: Gift;
  busy: boolean;
  copied: boolean;
  onTogglePublish: () => void;
  onDelete: () => void;
  onCopy: () => void;
}) {
  const cat = categoryByKey(gift.category);
  const theme = themeByKey(gift.theme);
  const link = `${window.location.origin}/g/${gift.slug}`;

  return (
    <div className="glass flex h-full flex-col rounded-3xl p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="text-3xl">{cat.emoji}</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            gift.published ? 'bg-mint/15 text-mint' : 'bg-gold-400/15 text-gold-300'
          }`}
        >
          {gift.published ? <Globe className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
          {gift.published ? 'Live' : 'Draft'}
        </span>
      </div>
      <h3 className="font-display mt-4 text-lg font-semibold">
        For {gift.recipient_name}
      </h3>
      <p className="mt-1 line-clamp-2 text-sm text-white/50">{gift.message}</p>
      <p className="mt-3 text-xs text-white/40">
        {cat.name} · {theme.name} theme · {gift.views} view{gift.views === 1 ? '' : 's'} ·{' '}
        {new Date(gift.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
      </p>
      {gift.published && <div className="mt-4"><CopyField value={link} /></div>}
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <Link to={`/edit/${gift.id}`} className="btn btn-ghost !px-3.5 !py-2 text-xs">
          <Pencil className="h-3.5 w-3.5" /> Edit
        </Link>
        <a href={`/g/${gift.slug}`} target="_blank" rel="noreferrer" className="btn btn-ghost !px-3.5 !py-2 text-xs">
          <Eye className="h-3.5 w-3.5" /> Preview
        </a>
        {!gift.published && (
          <button onClick={onTogglePublish} className="btn btn-primary !px-3.5 !py-2 text-xs" disabled={busy}>
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />} Publish
          </button>
        )}
        {gift.published && (
          <button onClick={onTogglePublish} className="btn btn-ghost !px-3.5 !py-2 text-xs" disabled={busy}>
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <EyeOff className="h-3.5 w-3.5" />} Unpublish
          </button>
        )}
        <button onClick={onCopy} className="btn btn-ghost !px-3.5 !py-2 text-xs">
          {copied ? <Check className="h-3.5 w-3.5 text-mint" /> : <Copy className="h-3.5 w-3.5" />} Copy link
        </button>
        <button
          onClick={onDelete}
          className="btn !px-3.5 !py-2 text-xs text-rose-300 hover:bg-rose-500/15"
          aria-label={`Delete gift for ${gift.recipient_name}`}
        >
          <Trash2 className="h-3.5 w-3.5" /> Delete
        </button>
      </div>
    </div>
  );
}
