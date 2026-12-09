# AGENTS.md

## Technical rules

- Virtual meeting registrations use a dedicated validated RPC into registrations with a server controlled event label; public reads remain denied and existing rows remain untouched. Omit the school argument for the current virtual form and use the RPC default for the legacy required field. Why: prevents virtual signups being recorded under an in person event while avoiding unnecessary school collection.

- Shared virtual meeting details and form validation live in src/lib/virtualMeeting.ts. Why: keeps the featured card and registration dialog consistent.

- TypeScript tests use Vitest with the shared jsdom setup in src/test/setup.ts. Why: makes browser related validation checks reproducible.

- Email lesson signups use a validated RPC into the existing registrations records, never fabricate student names, and already collected records stay in place. Why: preserves private signup records and keeps any future email collection server validated.

- In person BioMed registrations use a dedicated validated RPC to save into registrations with school_id and event_name; keep public reads denied and validate and rate limit on the server. Why: supports registrations without collecting an email or exposing student identifiers.

- Cinematic motion system lives in `src/lib/motion.tsx` (framer-motion based): Reveal, Parallax, SplitWords, MagneticButton, ScrollProgress, EASE. Use these primitives for new animations instead of one-off effects, and always honor prefers reduced motion. Why: keeps the animation language consistent and performance friendly across the site.
