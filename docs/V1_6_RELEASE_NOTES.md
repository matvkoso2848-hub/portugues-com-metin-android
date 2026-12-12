# v1.6.0 — Pronúncia, escuta e vocabulário

## New
- Syllable division and highlighted stressed syllable for the 20 curated beginner words. The guide is explicitly described as a reading aid, not phonetic transcription.
- Lesson controls: listen at normal speed, listen slowly, and stop playback.
- Listening game controls: replay at normal or slow speed and stop.
- AI word lesson schema now includes syllables, stress index, optional IPA and a pronunciation note. The backend rejects malformed pronunciation metadata and the cache namespace was advanced.
- Four new illustrated beginner entries, available separately in pt-PT and pt-BR: família, janela, manhã and cidade.
- Correct-answer feedback in choice games now reinforces the target word with its meaning.

## Technical notes
- Speech uses the browser/device SpeechSynthesis engine. Available voices and pronunciation quality vary by device; this is not professional native audio.
- IPA is intentionally omitted from curated entries until verified against a reliable phonetic source.
- AI-generated pronunciation is marked as editorial-review-pending, like the rest of the generated lesson.
- All new SVG illustrations are original, contain no visible text and use Portuguese alt text.

## Preserved
- Both Portuguese varieties, local vocabulary collection, detailed lessons, follow-up questions, flashcards, review scheduling, progress dashboard and all six games including the multi-word crossword.

## Validation
- JavaScript syntax, local server health, static asset checks and ZIP integrity checked. No live AI provider request, production deployment or physical-device browser test was performed.
