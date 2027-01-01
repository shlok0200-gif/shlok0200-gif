# Project memory

## Product intent & audience

- Gift-building web app: users compose a personalized digital gift with steps for photos, music, and a plan selection.
- Includes a "handwritten letter" animation effect and a gift view/share page.
- Pricing tiers: Free ₹0, Plus ₹149, Premium ₹349 (with FAQ section).
- Backend: Supabase (database reachable from the app; client initialized in a dedicated client module).

## Brand personality & voice

- Warm, personal, gift-oriented tone inferred from features (letters, gifts, photos, music).

## Visual design & UX direction

- Multi-step creation flow (`Create` page with step components: PhotosStep, music step, plan step) living in a `create/` subfolder.
- Animated "handwritten letter" effect is a signature interaction.
- Custom 404/Not Found page exists for bad links.
- Pricing page presents three plans plus FAQ.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind CSS, lucide-react icons, Supabase; `@/` alias maps to `src/` (per `.bolt/prompt`).
- Route components imported in `App.tsx`; missing page modules break the build, so all routed pages must exist.
- Correct step-module location is `src/.../create/` — fix paths there rather than moving files.
- Build verified with typecheck + production build; chunk-size warnings are acceptable (performance suggestion only).
- Avoid needless dynamic imports inside statically-rendered components.
- Keep hook imports complete in components that use state/effects (past bug source).
- Supabase client is written to be resilient: missing configuration must not crash the app at import time — the app should still render, with data operations showing a visible error instead. Root cause of a past blank-page crash was env values (`VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`) absent at dev-server startup; Vite reads `.env` only at boot, so env changes require a dev-server restart.

## Open questions & assumptions

- No user-facing authentication flow observed yet; if added, credentials must go in secure storage, never in code or memory. Supabase anon key lives in `.env`, which is correct.
- Exact final product scope (sharing/backends) still evolving; Supabase integration now exists but full backend scope is unclear.
- Assumed pricing values are final; confirm with user.