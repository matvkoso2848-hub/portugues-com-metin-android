# Version 1.9.0 — Release notes

## Per-game progress analytics
- Added separate attempt and correct-answer counts for each of the six game modes.
- The progress page now shows accuracy and correct/attempt totals for each game, as well as the overall result.
- Existing aggregate game statistics remain intact.
- Older local profiles are upgraded safely with empty per-game counters.

## Backup compatibility
- Backup export now uses format version 3 and includes per-game statistics.
- Import continues to accept backup formats v1 and v2.
- Older backups restore with empty per-game statistics rather than losing the historical aggregate score.
- Added validation for imported per-game counters.

## Preserved
- Both Portuguese varieties, all 20 words and 20 text-free illustrations, all six games, multi-word crossword, flashcards, pronunciation aids, personal notes, study lists, local progress, backup/restore and offline caching.

## Free-first
- No paid API, hosting, account, cloud database or external service is needed for these features.

## Validation performed
- JavaScript syntax checks for app and server.
- Static checks for all six game-stat recording paths and backup v3 migration.
- Service-worker cache version updated.
- All illustration SVGs parsed and checked for visible text.
- ZIP integrity checked.

## Not claimed as tested
- No full interactive browser or physical-device acceptance test.
- No live AI request or production deployment.
