# v1.5.0 — Learner follow-up and adaptive explanations

## Added
- Learners can choose adaptive explanation depth or CEFR levels A1, A2, B1, B2 and C1 when requesting a new word.
- Added `POST /api/word-followup` for questions about an open vocabulary lesson.
- Lesson pages offer quick prompts: simpler explanation, more examples, and when to use the word.
- Learners can ask their own question about meaning, grammar, usage, or differences between words.
- Follow-up answers include an answer, optional examples and a practical tip, and are marked as AI-generated pending editorial confirmation.
- Follow-up requests use the current lesson's meanings, grammar notes, examples and context as grounding information.
- Updated service worker cache version and documentation.

## Existing features preserved
- Both Portuguese varieties, vocabulary discovery, local collection, flashcards, all six games, multi-word crossword, 16 original illustrations, progress and local revision.

## Limitations
- Live follow-up answers require deployment with a private AI provider key.
- AI answers and conjugations are not independently verified against a licensed dictionary or grammar database.
- No live AI provider call, production deployment, or physical-device browser test was performed.
