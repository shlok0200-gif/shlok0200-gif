import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // Surface a clear problem instead of failing later with a confusing error.
  console.error('Supabase configuration is missing.');
}

// Use placeholder credentials when config is absent so the app still renders
// (data calls will fail with a visible error instead of crashing on load).
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: { persistSession: false },
  }
);

const DEVICE_KEY = 'surprise_studio_device_id';

export function getDeviceId(): string {
  let id = localStorage.getItem(DEVICE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(DEVICE_KEY, id);
  }
  return id;
}

export type Plan = 'free' | 'plus' | 'premium';

export type GiftTemplateKey =
  | 'cake'
  | 'envelope'
  | 'giftbox'
  | 'hearts'
  | 'fireworks'
  | 'letter'
  | 'slideshow'
  | 'proposal';

export type Gift = {
  id: string;
  slug: string;
  device_id: string;
  recipient_name: string;
  sender_name: string;
  message: string;
  category: string;
  template: GiftTemplateKey;
  theme: string;
  plan: Plan;
  photos: string[];
  music_url: string | null;
  music_title: string | null;
  published: boolean;
  views: number;
  created_at: string;
  updated_at: string;
};

export type GiftDraft = {
  recipient_name: string;
  sender_name: string;
  message: string;
  category: string;
  template: GiftTemplateKey;
  theme: string;
  plan: Plan;
  photos: string[];
  music_url: string | null;
  music_title: string | null;
};

export async function fetchGiftBySlug(slug: string): Promise<Gift | null> {
  const { data, error } = await supabase
    .from('gifts')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return (data as Gift) ?? null;
}

export async function fetchMyGifts(deviceId: string): Promise<Gift[]> {
  const { data, error } = await supabase
    .from('gifts')
    .select('*')
    .eq('device_id', deviceId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data as Gift[]) ?? [];
}

function randomSlug(): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  let s = '';
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  for (const b of bytes) s += alphabet[b % alphabet.length];
  return s;
}

export async function createGift(draft: GiftDraft, deviceId: string): Promise<Gift> {
  const res = await supabase
    .from('gifts')
    .insert({ ...draft, slug: randomSlug(), device_id: deviceId })
    .select()
    .single();
  if (res.error) throw res.error;
  return res.data as Gift;
}

export async function updateGift(
  id: string,
  draft: GiftDraft,
  deviceId: string
): Promise<Gift> {
  const res = await supabase
    .from('gifts')
    .update({ ...draft, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('device_id', deviceId)
    .select()
    .single();
  if (res.error) throw res.error;
  return res.data as Gift;
}

export async function setGiftPublished(
  id: string,
  published: boolean,
  deviceId: string
): Promise<void> {
  const res = await supabase
    .from('gifts')
    .update({ published, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('device_id', deviceId);
  if (res.error) throw res.error;
}

export async function deleteGift(id: string, deviceId: string): Promise<void> {
  const res = await supabase.from('gifts').delete().eq('id', id).eq('device_id', deviceId);
  if (res.error) throw res.error;
}

export async function uploadAudio(file: File): Promise<{ url: string }> {
  return uploadMedia(file, 'music');
}

export async function uploadPhoto(file: File): Promise<{ url: string }> {
  return uploadMedia(file, 'photo');
}

async function uploadMedia(file: File, kind: 'music' | 'photo'): Promise<{ url: string }> {
  const fnUrl = `${supabaseUrl}/functions/v1/upload-media`;
  const form = new FormData();
  form.append('file', file);
  form.append('kind', kind);
  const res = await fetch(fnUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${supabaseAnonKey}`,
      'X-Device-Id': getDeviceId(),
    },
    body: form,
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body || typeof body.url !== 'string') {
    throw new Error(body?.error ?? `Upload failed (${res.status})`);
  }
  return { url: body.url };
}

export async function incrementViews(slug: string): Promise<void> {
  await supabase.rpc('increment_gift_views', { p_slug: slug });
}

export function giftLink(slug: string): string {
  return `${window.location.origin}/g/${slug}`;
}
