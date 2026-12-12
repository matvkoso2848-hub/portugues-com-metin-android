# Progress and review model

## Activity events
The prototype counts a new word added, a flashcard review, and a submitted game answer as one study activity. Events are grouped by local calendar date.

## Streak
The streak counts consecutive calendar days with at least one recorded activity. If there is no activity today, yesterday may still be the active streak anchor.

## Game accuracy
Accuracy = correct game attempts / all submitted game attempts × 100. Incorrect retries are counted as attempts; a correct answer can only be counted once per round.

## Review intervals
- Again: 1 day
- Hard: 2 days
- Good: 4 days
- Easy: 7 days

These are starter intervals. A later version should use learner recall history, difficulty, and item-level performance to adapt scheduling.
