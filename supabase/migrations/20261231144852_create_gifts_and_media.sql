/*
# Create gifts table, secure gift functions, and gift media bucket

1. New Tables
- `gifts`: one row per created digital gift.
  - `id` (uuid, primary key, auto-generated)
  - `slug` (text, unique, not null): the public, unguessable identifier used in shareable gift links (e.g. /g/<slug>).
  - `device_id` (text, not null): identifier of the creator's browser session; used to scope edit/delete rights without requiring an account.
  - `recipient_name` (text, not null): name of the person receiving the gift.
  - `sender_name` (text, not null): name of the person sending the gift.
  - `message` (text, not null): the personal message shown inside the gift.
  - `category` (text, not null): gift category key (birthday, anniversary, love, friendship, valentine, apology, thanks, festival, newyear, custom).
  - `template` (text, not null): interactive experience key (cake, envelope, giftbox, hearts, fireworks, letter, slideshow, proposal).
  - `theme` (text, not null): visual theme key (rose, lavender, midnight, sunset, mint, gold).
  - `plan` (text, not null, default 'free'): plan used when creating the gift (free, plus, premium); drives which features are allowed.
  - `photos` (jsonb, not null, default '[]'): array of photo URLs (uploaded media), max 8 entries.
  - `music_url` (text, nullable): URL of background music track, if any.
  - `music_title` (text, nullable): display title of the music track.
  - `published` (boolean, not null, default false): whether the gift has been published and is viewable via its public link.
  - `views` (integer, not null, default 0): number of times the public gift page has been opened.
  - `created_at` / `updated_at` (timestamptz, defaults now()).

2. Security
- Enable RLS on `gifts`.
- The app has no sign-in: creators are identified by a device header. A SECURITY DEFINER helper `current_device_id()` reads the `X-Device-Id` request header supplied by the app.
- Policies (TO anon, authenticated):
  - SELECT: anyone can read a gift only if it is published, OR if it belongs to the requesting device (so creators can preview drafts).
  - INSERT: only rows whose `device_id` matches the requesting device; plan-based feature limits (photo count, music) enforced server-side.
  - UPDATE: only rows belonging to the requesting device, same feature limits on the new row.
  - DELETE: only rows belonging to the requesting device.
- SECURITY DEFINER function `increment_gift_views(p_slug text)`: increments the view counter for a published gift. EXECUTE granted to anon, authenticated; revoked from PUBLIC.
- GRANT: SELECT/INSERT/UPDATE/DELETE on gifts to anon, authenticated (RLS decides which rows).

3. Storage
- Create public storage bucket `gift-media` for uploaded photos and music, written only by the upload edge function (service role), publicly readable by URL.

4. Notes
- All statements are idempotent (IF NOT EXISTS / DROP POLICY IF EXISTS).
- No destructive operations.
*/

CREATE TABLE IF NOT EXISTS gifts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  device_id text NOT NULL,
  recipient_name text NOT NULL,
  sender_name text NOT NULL,
  message text NOT NULL,
  category text NOT NULL,
  template text NOT NULL,
  theme text NOT NULL,
  plan text NOT NULL DEFAULT 'free',
  photos jsonb NOT NULL DEFAULT '[]'::jsonb,
  music_url text,
  music_title text,
  published boolean NOT NULL DEFAULT false,
  views integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT gifts_slug_format CHECK (slug ~ '^[a-z0-9]{8,24}$'),
  CONSTRAINT gifts_plan_valid CHECK (plan IN ('free', 'plus', 'premium')),
  CONSTRAINT gifts_photos_limit CHECK (jsonb_array_length(photos) <= 8),
  CONSTRAINT gifts_recipient_len CHECK (char_length(recipient_name) BETWEEN 1 AND 60),
  CONSTRAINT gifts_sender_len CHECK (char_length(sender_name) BETWEEN 1 AND 60),
  CONSTRAINT gifts_message_len CHECK (char_length(message) BETWEEN 1 AND 2000)
);

CREATE INDEX IF NOT EXISTS gifts_device_id_idx ON gifts (device_id, created_at DESC);

ALTER TABLE gifts ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON gifts TO anon, authenticated;

CREATE OR REPLACE FUNCTION current_device_id()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT coalesce(
    nullif(current_setting('request.headers', true)::json ->> 'x-device-id', ''),
    ''
  );
$$;

REVOKE EXECUTE ON FUNCTION current_device_id() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION current_device_id() TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view published gifts" ON gifts;
CREATE POLICY "Anyone can view published gifts"
ON gifts FOR SELECT
TO anon, authenticated
USING (published = true OR device_id = current_device_id());

DROP POLICY IF EXISTS "Device can create gifts" ON gifts;
CREATE POLICY "Device can create gifts"
ON gifts FOR INSERT
TO anon, authenticated
WITH CHECK (
  device_id = current_device_id()
  AND (
    plan = 'free'
    OR (
      plan = 'plus'
      AND jsonb_array_length(photos) <= 6
    )
    OR (
      plan = 'premium'
      AND jsonb_array_length(photos) <= 8
    )
  )
  AND (plan <> 'free' OR (photos = '[]'::jsonb AND music_url IS NULL))
  AND (plan <> 'plus' OR music_url IS NULL)
);

DROP POLICY IF EXISTS "Device can update own gifts" ON gifts;
CREATE POLICY "Device can update own gifts"
ON gifts FOR UPDATE
TO anon, authenticated
USING (device_id = current_device_id())
WITH CHECK (
  device_id = current_device_id()
  AND (
    plan = 'free'
    OR (
      plan = 'plus'
      AND jsonb_array_length(photos) <= 6
    )
    OR (
      plan = 'premium'
      AND jsonb_array_length(photos) <= 8
    )
  )
  AND (plan <> 'free' OR (photos = '[]'::jsonb AND music_url IS NULL))
  AND (plan <> 'plus' OR music_url IS NULL)
);

DROP POLICY IF EXISTS "Device can delete own gifts" ON gifts;
CREATE POLICY "Device can delete own gifts"
ON gifts FOR DELETE
TO anon, authenticated
USING (device_id = current_device_id());

CREATE OR REPLACE FUNCTION increment_gift_views(p_slug text)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE gifts
  SET views = views + 1
  WHERE slug = p_slug AND published = true;
$$;

REVOKE EXECUTE ON FUNCTION increment_gift_views(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION increment_gift_views(text) TO anon, authenticated;

INSERT INTO storage.buckets (id, name, public)
VALUES ('gift-media', 'gift-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read gift media" ON storage.objects;
CREATE POLICY "Public read gift media"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'gift-media');
