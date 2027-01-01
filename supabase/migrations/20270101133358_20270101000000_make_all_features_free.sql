/*
# Make all gift features free (remove plan-based limits)

1. Purpose
- The app no longer sells plans: photos (up to 8) and custom music are now free for everyone.
- The database previously rejected gifts whose plan did not allow photos or music; those
  restrictions are removed so every gift can include them.

2. Modified tables
- `gifts`: no schema change. Only the two policies that enforced plan-based feature limits
  (INSERT and UPDATE) are replaced with simpler ownership + photo-count checks.

3. Security
- RLS stays enabled; device-scoped ownership checks are unchanged.
- INSERT policy: requester's device must match `device_id`; photo count limited to 8
  (also enforced by the existing `gifts_photos_limit` table constraint).
- UPDATE policy: same ownership check, same limits.
- SELECT and DELETE policies are unchanged.
- Grants are unchanged.

4. Notes
- The `plan` column is kept (existing rows keep their value; new gifts default to 'free').
- Policies are dropped and recreated to stay idempotent.
*/

DROP POLICY IF EXISTS "Device can create gifts" ON gifts;
CREATE POLICY "Device can create gifts"
ON gifts FOR INSERT
TO anon, authenticated
WITH CHECK (
  device_id = current_device_id()
  AND jsonb_array_length(photos) <= 8
);

DROP POLICY IF EXISTS "Device can update own gifts" ON gifts;
CREATE POLICY "Device can update own gifts"
ON gifts FOR UPDATE
TO anon, authenticated
USING (device_id = current_device_id())
WITH CHECK (
  device_id = current_device_id()
  AND jsonb_array_length(photos) <= 8
);
