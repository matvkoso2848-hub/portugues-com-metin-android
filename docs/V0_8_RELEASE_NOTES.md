# Português com Metin — v0.8 release notes

## Added
- Home dashboard: daily activity goal, current study streak, collection count, due reviews and game accuracy.
- Editable daily goal (1–30 activities), saved locally.
- Four review ratings: Again (1 day), Hard (2 days), Good (4 days), Easy (7 days).
- Review choices are saved locally and advance the flashcard queue.
- Game attempts and correct answers are counted once per completed attempt.
- Progress page: seven-day activity chart, game accuracy, streak, collection coverage and review availability.
- Improved matching game: choose the word that matches the illustration.
- Sentence builder: select words, clear and retry.
- Mini crossword: one clue with a letter-cell answer row; accent marks are not required.
- Crossword letters auto-advance between cells.

## Data and privacy
All progress remains in this browser's localStorage in v0.8. It is not yet synced to an account or cloud database. Clearing browser data can erase local progress. Game accuracy and activity charts are device-local.

## Known limitations
- The vocabulary catalogue still contains eight demonstration entries per locale.
- The mini crossword is a single-answer letter grid, not yet a full intersecting crossword puzzle.
- Review intervals are a simple fixed schedule, not a fully personalized spaced-repetition algorithm.
- Speech uses the browser/device's speech synthesis voice.
- No real authentication, cloud sync, production database, or push notification service is included.
- Learner content needs professional linguistic review before public release.
