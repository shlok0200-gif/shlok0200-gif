import { useRef, useState } from 'react';
import { ImagePlus, Trash2, X, Loader2 } from 'lucide-react';
import { uploadPhoto } from '@/lib/supabase';

export type PlanGate = {
  maxPhotos: number;
  customMusic: boolean;
};

/** Step — photo uploads (validated client-side; the server enforces plan limits too). */
export function PhotosStep({
  photos,
  onChange,
  gate,
  onError,
}: {
  photos: string[];
  onChange: (urls: string[]) => void;
  gate: PlanGate;
  onError: (msg: string | null) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    onError(null);
    const room = gate.maxPhotos - photos.length;
    if (room <= 0) {
      onError(`Your plan allows up to ${gate.maxPhotos} photos. Upgrade to add more.`);
      return;
    }
    const list = Array.from(files).slice(0, room);
    const ok = list.filter((f) => ['image/jpeg', 'image/png', 'image/webp'].includes(f.type));
    const skipped = list.length - ok.length;
    if (skipped > 0) {
      onError(`${skipped} file${skipped > 1 ? 's were' : ' was'} skipped — use JPG, PNG or WebP images under 4 MB.`);
    }
    if (ok.length === 0) return;

    setBusy(true);
    const uploaded: string[] = [];
    for (const file of ok) {
      try {
        const { url } = await uploadPhoto(file);
        uploaded.push(url);
      } catch (err) {
        onError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
        break;
      }
    }
    setBusy(false);
    if (uploaded.length) onChange([...photos, ...uploaded]);
  };

  const remove = (idx: number) => {
    onChange(photos.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div
        className="glass cursor-pointer rounded-3xl border-dashed p-10 text-center transition hover:border-blush-400/50"
        onClick={() => fileRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && fileRef.current?.click()}
        aria-label="Add photos"
      >
        {busy ? (
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-blush-300" />
        ) : (
          <ImagePlus className="mx-auto h-8 w-8 text-blush-300" />
        )}
        <p className="mt-3 font-medium">{busy ? 'Uploading...' : 'Tap to add photos'}</p>
        <p className="mt-1 text-sm text-white/45">
          JPG, PNG or WebP, up to 4 MB each · {photos.length}/{gate.maxPhotos} used
        </p>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      {photos.length > 0 && (
        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {photos.map((url, i) => (
            <div key={url} className="group relative aspect-square overflow-hidden rounded-2xl border border-white/15">
              {failed[url] ? (
                <div className="grid h-full w-full place-items-center bg-white/5 text-white/40">
                  <Trash2 className="h-6 w-6" />
                </div>
              ) : (
                <img
                  src={url}
                  alt={`Photo ${i + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={() => setFailed((f) => ({ ...f, [url]: true }))}
                />
              )}
              <button
                onClick={() => remove(i)}
                className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white transition hover:bg-rose-600"
                aria-label={`Remove photo ${i + 1}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 text-xs text-white/40">
        Photos are stored privately and only visible to people who have the gift link.
      </p>
    </div>
  );
}
