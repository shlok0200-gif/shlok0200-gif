import { useRef, useState } from 'react';
import { Music, Upload, X, Loader2, Volume2 } from 'lucide-react';
import { TRACKS, type TrackDef } from '@/lib/catalog';
import { uploadAudio, type Plan } from '@/lib/supabase';

export type MusicChoice = { url: string; title: string } | null;

/** Step — background music: curated royalty-free tracks, or an upload on Premium. */
export function MusicStep({
  choice,
  onChange,
  plan,
  onError,
}: {
  choice: MusicChoice;
  onChange: (c: MusicChoice) => void;
  plan: Plan;
  onError: (msg: string | null) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<HTMLAudioElement | null>(null);

  const pickTrack = (t: TrackDef) => {
    onError(null);
    onChange({ url: t.url, title: t.title });
  };

  const previewTrack = (t: TrackDef) => {
    if (preview) {
      preview.pause();
      preview.currentTime = 0;
    }
    if (preview?.src === t.url) {
      setPreview(null);
      return;
    }
    const a = new Audio(t.url);
    a.volume = 0.5;
    a.play().catch(() => onError('Could not play the preview. Please try again.'));
    setPreview(a);
  };

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    onError(null);
    if (plan !== 'premium') {
      onError('Custom music is a Premium feature. Pick a curated track or upgrade your plan.');
      return;
    }
    setBusy(true);
    try {
      const { url } = await uploadAudio(file);
      onChange({ url, title: file.name.replace(/\.[^.]+$/, '') });
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const clear = () => {
    if (preview) {
      preview.pause();
      setPreview(null);
    }
    onChange(null);
  };

  return (
    <div>
      <p className="label">Curated royalty-free tracks</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {TRACKS.map((t) => {
          const active = choice?.url === t.url;
          return (
            <div
              key={t.url}
              className={`glass flex items-center justify-between rounded-2xl p-4 transition ${
                active ? '!border-blush-400/60 ring-1 ring-blush-400/40' : 'hover:border-white/30'
              }`}
            >
              <button onClick={() => pickTrack(t)} className="flex min-w-0 items-center gap-3 text-left">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                    active ? 'bg-blush-500 text-white' : 'bg-white/10 text-white/70'
                  }`}
                >
                  <Music className="h-4 w-4" />
                </span>
                <span className="truncate text-sm">{t.title}</span>
              </button>
              <button
                onClick={() => previewTrack(t)}
                className={`ml-2 grid h-8 w-8 shrink-0 place-items-center rounded-full transition hover:scale-110 ${
                  preview?.src === t.url ? 'text-blush-300' : 'text-white/50 hover:text-white'
                }`}
                aria-label={`Preview ${t.title}`}
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <p className="label">Or upload your own song (Premium)</p>
        {plan === 'premium' ? (
          <div
            className="glass cursor-pointer rounded-2xl border-dashed p-6 text-center transition hover:border-blush-400/50"
            onClick={() => fileRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && fileRef.current?.click()}
          >
            {busy ? (
              <Loader2 className="mx-auto h-6 w-6 animate-spin text-blush-300" />
            ) : (
              <Upload className="mx-auto h-6 w-6 text-blush-300" />
            )}
            <p className="mt-2 text-sm">
              {busy ? 'Uploading...' : 'Tap to choose an MP3, WAV, OGG, M4A or AAC file (max 8 MB)'}
            </p>
            <p className="mt-1 text-xs text-white/40">
              Only upload music you own or have the rights to use.
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="audio/mpeg,audio/mp3,audio/wav,audio/x-wav,audio/ogg,audio/mp4,audio/aac"
              className="hidden"
              onChange={(e) => {
                handleUpload(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          </div>
        ) : (
          <div className="glass rounded-2xl border-dashed p-6 text-center opacity-70">
            <Upload className="mx-auto h-6 w-6 text-white/40" />
            <p className="mt-2 text-sm text-white/55">
              Custom uploads are a Premium feature — pick a curated track above, or upgrade on the
              pricing page.
            </p>
          </div>
        )}
      </div>

      {choice && (
        <div className="mt-5 flex items-center justify-between rounded-2xl border border-blush-400/40 bg-blush-500/10 px-4 py-3">
          <span className="flex min-w-0 items-center gap-2 text-sm">
            <Music className="h-4 w-4 shrink-0 text-blush-300" />
            <span className="truncate">Selected: {choice.title}</span>
          </span>
          <button onClick={clear} className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-black/40 hover:bg-rose-600" aria-label="Remove music">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
