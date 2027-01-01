# Project memory

## Product intent & audience

- Gift-building web app: users compose a personalized digital gift with photos, custom music, and a final message; recipients view a shareable multi-page experience.
- Signature birthday experience is now a 7-page journey: opening gift box (tap to open) → balloon-popping page with customizable words → cake wish → star/photo memory page → hearts page → fireworks page → final page where the message is spoken aloud (browser speech synthesis) over background music with confetti.
- All paid tiers removed (₹0/₹149/₹349 gone); everything is free: 8 photos, custom music, all templates unlocked. Pricing page shows a single "everything free" card.
- Backend: Supabase; database rules updated so free gifts can include photos and music. Existing legacy-plan gifts keep working.

## Brand personality & voice

- Warm, personal, celebratory; gift-oriented tone (letters, surprises, spoken dedications).

## Visual design & UX direction

- Multi-step creation flow in `src/.../create/` subfolder (PhotosStep, MusicStep, plan step removed).
- Animated "handwritten letter" effect is a signature interaction.
- Gift view uses template-per-gift-type (birthday now a multi-page journey; envelope, giftbox, hearts, fireworks, letter, slideshow, proposal remain single-template).
- Journey pages use confetti, drifting hearts, twinkling stars, fireworks VFX; a progress bar lets recipients navigate back through pages.
- Custom 404/Not Found page exists.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind CSS, lucide-react icons, Supabase; `@/` alias maps to `src/` (per `.bolt/prompt`).
- Route components imported in `App.tsx`; missing page modules break the build — all routed pages must exist.
- Correct step-module location is `src/.../create/` — fix paths there rather than moving files.
- Build verified with typecheck + production build; chunk-size warnings acceptable.
- Avoid needless dynamic imports inside statically-rendered components.
- Keep hook imports complete in components using state/effects (past bug source).
- Supabase client is resilient: missing config must not crash at import time; app renders with visible errors on data ops. Past blank-page crash: env vars absent at dev-server boot — Vite reads `.env` only at startup, so env changes need a dev-server restart.
- Paid gating was threaded through UI, catalog, and DB rules; removal required updating all three layers.
- Spoken final message relies on browser speech synthesis; quality varies by device (accepted limitation).

## Open questions & assumptions

- No user-facing authentication flow yet; if added, credentials must go in secure storage, never in code or memory. Supabase anon key lives in `.env` (correct).
- Full backend/scope still evolving; Supabase integration exists but overall scope unclear.
- Custom balloon words appear derived from the user's message — confirm whether a dedicated customization input is wanted.