# v1.1.0 — Balanced learning improvements

This release deliberately improves several parts of the application rather than concentrating only on crossword.

## Vocabulary
- Added a collection-state filter: all words, words already in the learner's collection, or words not yet studied.
- Added alphabetical sorting using the active Portuguese locale.
- Added a visible result count and an empty-results message.
- Each word shows whether it is already in the learner's collection.

## Flashcards and revision
- Due and never-scheduled learned words are prioritised before words whose next review is still in the future.
- The learner is told that pending reviews appear first.
- Existing Again/Hard/Good/Easy intervals and local scheduling remain unchanged.

## Games
- Multiple-choice distractors are now sampled from the catalogue and shuffled, rather than always using the next two fixed catalogue entries.
- The target word is varied between rounds.
- Sentence-builder tokens use a proper in-place Fisher–Yates shuffle.
- Example-sentence crossword clues hide the answer word, reducing accidental answer disclosure.
- All six game modes remain available.

## Usability and accessibility
- Added clear keyboard focus indicators for buttons, inputs and selects.
- Improved mobile-friendly vocabulary filter layout through existing responsive controls.
- Updated the document title and service-worker cache version.

## Preserved
- Both pt-PT and pt-BR catalogues.
- All 16 original wordless SVG illustrations.
- Multi-entry crossword, clue styles, difficulty, hints, scoring and local statistics.
- Local-first storage, daily goal, dashboard and progress history.

## Known limitations
- Catalogue remains 16 demo entries per locale; this release does not claim a large dictionary expansion.
- Review scheduling still uses fixed starter intervals rather than a fully adaptive algorithm.
- Audio still uses device browser speech synthesis.
- No production authentication, cloud sync or deployment.
- Browser end-to-end testing on a range of physical devices remains outstanding.
