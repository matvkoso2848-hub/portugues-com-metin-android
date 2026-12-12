# Português com Metin v2.20.0

## Balanced learning improvements
- Corrected the game-count labels and dashboard copy; the application now presents all nine available games.
- Added **Famílias de palavras**, a card-based activity that uses explicitly editorially assigned word-family groups (not merely synonyms or semantically related words) and records its own game statistics.
- Improved flashcard accessibility: live card position, keyboard left/right navigation, explicit keyboard shortcuts and clearer card semantics. Touch swipe and visible previous/next controls remain available.
- Improved memory-card accessible state labels and pressed-state feedback.

## New vocabulary family: work, construction and tools
- Added `construir`, `reparar`, `profissão` and `ferramenta` in both pt-PT and pt-BR.
- Added distinct meanings, natural examples, collocations, grammar notes, forms and conjugation tables where relevant.
- `construir` includes explicit irregular forms (construo, constróis, constrói, construímos, constroem; construí, construiu, construíram, construído).
- `reparar` distinguishes **reparar algo** (consertar) from **reparar em algo** (notar), with variety-aware notes about contractions.
- Added four original, text-free WebP illustrations and Portuguese alt text.

## Compatibility
- Version and service-worker cache updated to 2.20.0 / `pcm-v2200`.
- Backup format remains version 4; older backups with game-stat keys 0–7 remain accepted, and the new game uses key 8.
- Local-first storage, user music library and all existing reader, grammar, vocabulary and progress features are preserved.

## Still requires manual testing
- Android swipe/keyboard behavior and screen-reader checks.
- Real-device music import, offline playback and background playback.
- EPUB/PDF selection, zoom and panning.
- Native-speaker editorial review of the new pt-PT and pt-BR entries.
