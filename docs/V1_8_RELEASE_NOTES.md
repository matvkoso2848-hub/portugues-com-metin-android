# Version 1.8.0 — Release notes

## Free local learning tools
- Added personal study lists, separated by Portuguese variety (pt-PT and pt-BR).
- Learners can create and delete lists, add vocabulary items from a lesson, and select a list as the source for game practice.
- Games use the selected list when it contains enough words; otherwise they safely fall back to the full available vocabulary. Crossword mode respects the minimum word count required by its selected difficulty.
- Added private per-word learner notes, stored locally and scoped to the selected Portuguese variety.
- Progress and settings now show personal notes and study-list counts.
- Backup format upgraded to version 2 and now includes notes, lists and the selected practice list. Version 1 backups from earlier releases remain importable.

## Preserved
- Both Portuguese varieties, 20 original illustrations, 20 beginner words per variety, all six games, crossword, flashcards, pronunciation aids, AI integration scaffolding, progress and local offline features.

## Free-first limitations
- Notes, lists and progress are stored only in this browser/device. They are not synchronized to other devices.
- AI-generated explanations and follow-up answers still require an externally configured API key and a running server.
- No paid service, external API request, account or cloud service is required for the new v1.8 features.

## Validation
- JavaScript syntax and server syntax checks.
- Local API health and static application serving.
- Backup validation for legacy v1 and current v2 formats.
- SVG asset text inspection and ZIP integrity.
