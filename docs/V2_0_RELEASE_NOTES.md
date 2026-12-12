# Version 2.0.0 — Adaptive revision foundation

## What changed
- Replaced fixed review delays with confidence-based intervals.
- Again schedules 1 day and resets the repetition count; Hard grows the previous interval by about 20%; Good approximately doubles it; Easy multiplies it by about 2.5. First successful intervals are 4 days (Good) and 7 days (Easy).
- Intervals are capped at 180 days.
- Review state now distinguishes first review, due now, overdue, and scheduled reviews.
- Due and overdue words are prioritised in flashcards.
- Added per-word interval and repetition metadata.
- Backup format v4 includes adaptive review metadata and remains compatible with v1-v3 backups.

## Preserved
Both Portuguese varieties, all 20 words and text-free illustrations, all six games, per-game analytics, crossword, notes, personal lists, pronunciation aids, local backups, and offline cache.

## Free-first
No paid API, hosting, cloud account, or third-party service is required.

## Validation
See `V2_0_TEST_REPORT.md`.
