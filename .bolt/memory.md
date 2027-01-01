# Project memory

## Product intent & audience

- Gift-building web app: users compose a personalized digital gift with photos, custom music, and a final message; recipients view a shareable multi-page experience.
- Signature birthday experience is an extended multi-page journey: opening gift box → balloon-popping with customizable words → cake wish → star/photo memory → hearts page → four cat-and-dog interactive scenes (flip-open memory card with dog message on back, special message reveal, cat-or-dog cuddle choice, final gift box reveal) → spoken final message (browser speech synthesis) over background music with confetti.
- Cat-and-dog scenes use cartoon themes, pastel cards, playful animations, confetti, and personalized messages.
- All paid tiers removed (everything free): 8 photos, custom music, all templates unlocked. Pricing page shows a single "everything free" card.
- Backend: Supabase; DB rules allow free gifts to include photos and music. Legacy-plan gifts keep working.

## Brand personality & voice

- Warm, personal, celebratory; gift-oriented tone (letters, surprises, spoken dedications).
- Cat-and-dog motif is a recurring cartoon theme for surprise pages, now reinforced with cute audio feedback.

## Visual design & UX direction

- Multi-step creation flow in `src/.../create/` subfolder (PhotosStep, MusicStep; plan step removed).
- Animated "handwritten letter" effect is a signature interaction.
- Gift view uses template-per-gift-type (birthday is a multi-page journey; envelope, giftbox, hearts, fireworks, letter, slideshow, proposal are single-template).
- Journey pages use confetti, drifting hearts, twinkling stars, fireworks VFX; a progress bar lets recipients navigate back.
- Sound design: playful pop sounds on balloon pops and gift openings; meow on cat reveal and memory-card flip; bark on dog-side flip and dog selection; matching meow/bark on cat-or-dog choice. Sounds are browser-generated (no audio files or assets).
- 3D flip cards need explicit backface-rotation classes on both faces (past fix).
- Custom 404/Not Found page exists.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind CSS, lucide-react icons, Supabase; `@/` alias maps to `src/` (per `.bolt/prompt`).
- Interaction sounds implemented via in-browser generation (Web Audio/synthesis) to avoid shipping audio files — keep this pattern for future sound additions.
- Route components imported in `App.tsx`; missing page modules break the build — all routed pages must exist.
- Correct step-module location is `src/.../create/` — fix paths there rather than moving files.
- Build verified with typecheck + production build; chunk-size warnings acceptable.
- Avoid needless dynamic imports inside statically-rendered components; keep hook imports complete (past bug source).
- Supabase client must not crash at import time if config is missing; app renders with visible errors on data ops. Vite reads `.env` only at startup — env changes need a dev-server restart.
- Paid gating removal required updating UI, catalog, and DB rules together.
- Spoken final message relies on browser speech synthesis; quality varies by device (accepted limitation).

## Open questions & assumptions

- No user-facing authentication flow yet; if added, credentials must go in secure storage, never in code or memory. Supabase anon key lives in `.env` (correct).
- Full backend/scope still evolving; Supabase integration exists but overall scope unclear.
- Custom balloon words appear derived from the user's message — confirm whether a dedicated customization input is wanted.
- Whether cat/dog theme and its sound effects should extend to other gift types (currently birthday journey only).
- Whether users should be able to mute/adjust sound effects on journey pages.