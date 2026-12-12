# v1.4.0 — Richer vocabulary engine

## Added
- Structured grammar notes and verb conjugation tables in generated word lessons.
- Server-side validation for conjugation tables and grammar notes.
- Persistent, disk-backed cache for up to 2,000 generated lessons; cache survives server restarts.
- Cache hit/miss metadata and a health endpoint that reports whether an AI key is configured without exposing secrets.
- Context-specific lookup can create a separate saved lesson even when the same headword already exists; context-free lookups reuse the existing entry.
- Duplicate context-specific lessons are updated instead of repeatedly appended.
- Lesson display now includes multiple meanings, context note, grammar notes and conjugation tables.

## Important limitations
- Live generation still requires deployment and a valid provider key.
- AI-generated grammar and conjugations are not independently dictionary-verified; all generated entries remain marked as awaiting editorial review.
- Persistent cache is local JSON storage on the server filesystem. Production hosting needs a persistent volume or managed database/cache.
- No licensed dictionary or conjugation provider has been integrated yet.

## Verification
- Node syntax checks for client and server.
- API health endpoint and missing-key behaviour checked locally.
- Cache persistence logic and schema validation inspected.
- ZIP integrity and illustration text checks performed.
- No live provider request or physical-device browser test performed.
