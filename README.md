# Português com Metin — v2.26.0

A mobile-first, local-first Portuguese-learning PWA supporting European Portuguese (`pt-PT`) and Brazilian Portuguese (`pt-BR`). All learner-facing interface and lesson content are in Portuguese.

## Run locally

Requires Node.js 20 or newer. Run `npm start` and open the local address printed by the server. The bundled vocabulary, lessons, illustrations, swipe-enabled flashcards, eleven games, local music player and playlists, personal study lists, notes, progress, backups and offline cache do not require an API key or paid service.

## Current release: v2.26.0

- Added a weekly learning summary to the home screen: total activities and active days over the last seven days.
- Added a contextual study suggestion: due flashcard reviews take priority; otherwise the app highlights the game with the lowest recorded accuracy, or suggests exploring new vocabulary.
- Expanded progress insights with weekly activity totals, active days and daily average; the activity chart now has an accessible text alternative.
- Corrected the home-screen description to reflect all eleven independently selectable games.

- v2.24 repairs browser speech playback: Portuguese voice selection prefers the selected locale, resumes paused synthesis, plays dialogue turns sequentially, and reports playback errors in the interface.
- Audio controls now provide an accessible live status for preparation, playback, completion, stopping and common voice/browser errors.
- The eight vocabulary additions from v2.22–v2.23 (`comprar`, `compra`, `vender`, `venda`, `abrir`, `aberto`, `fechar`, `fechado`) retain their own matching, text-free illustrations in both varieties; new vocabulary must not be shipped without a corresponding illustration.

- 58 curated vocabulary entries in each variety, with detailed localized meanings, examples, grammar notes and word forms.
- 41 searchable grammar lessons, 32 everyday expressions and six guided conversations.
- Biblioteca with user-provided PDF/EPUB reading, local notes, bookmarks and contextual word lookup where supported.
- Eleven games, including memory pairs, theme sorting, word-family practice, listening comprehension and situation-response practice.
- v2.22 added `comprar`, `compra`, `vender` and `venda`; v2.23 adds `abrir`, `aberto`, `fechar` and `fechado`, each variety-specific with matching text-free SVG illustrations.
- Explicit irregular conjugations and searchable forms for `construir`; contrastive grammar notes for `reparar algo` and `reparar em algo`.
- Flashcards support touch swipe, previous/next controls, live card position and keyboard arrow/flip shortcuts.
- Local music library with audio-file import, playlists and persistent player dock; legal music-source links remain user-directed.
- Local progress, adaptive revision, personal notes and lists, backup/restore and offline caching remain available.

## Earlier: v2.8.0
- Added Biblioteca for importing and reading personal PDF books inside the app.
- PDFs are stored locally in IndexedDB; page progress, bookmarks and notes persist on this device.
- PDF pages render with a selectable extracted-text companion view. Selected known words can be saved to personal vocabulary; unknown words can be passed to word discovery with context.
- PDF.js loads from cdnjs on first use and is runtime-cached by the service worker where supported.
- EPUB and OCR are not included yet; scanned PDFs without a text layer cannot provide selectable text.

## New in v2.7.0
- Added “Português do dia a dia”, a locally bundled, searchable phrase bank with 32 practical expressions.
- Phrases are localized separately for pt-PT and pt-BR, including differences such as “Tenho fome” / “Estou com fome”, “Não percebi” / “Não entendi”, and pronoun placement in requests.
- Filter expressions by situation, open each card for meaning, when to use it, a possible reply and a natural example, and listen with the browser's Portuguese speech synthesis.
- Opening a phrase for study counts as a learning activity. No account, API key or paid service is required.

## New in v2.4.0
- Added a searchable grammar reference with 20 structured beginner-to-intermediate lessons.
- Covers gender, singular/plural, articles, subject pronouns, ser/estar, ter/haver, regular and common irregular present tense, past tenses, future constructions, adjective agreement, prepositions, contractions, question words, negation, sentence order, object pronouns and an introduction to the subjunctive.
- Each lesson includes explanations, examples, a Portuguese-variety note and a short multiple-choice practice question.
- Grammar reference is bundled locally and available without an AI key or paid service.

## New in v2.3.0
- Added the first non-SVG vocabulary image: a generated kitchen picture stored as an optimized WebP file.
- The word cozinha uses WebP in lessons, flashcards, image matching and picture crossword clues; its original SVG remains as a fallback.
- Existing SVG illustrations remain unchanged. This is a one-word pilot to compare quality, loading and offline behavior before converting more assets.

## New in v2.2.0
- Expanded the curated starter vocabulary from 20 to 24 beginner words in both Portuguese varieties.
- Added porta, mesa, cadeira and cozinha, all within the existing “Casa e quotidiano” theme.
- Created four original, text-free SVG illustrations and added syllable/stress reading guides.
- Added Brazilian Portuguese-specific example sentences and grammar labels where they differ naturally.
- Existing learner IDs remain stable; the new words appear as new entries without changing previous progress or backup data.

## New in v2.1.1
- Flashcard reverse sides now use a responsive, fixed-size illustration area and eager image loading.
- Missing or failed images show an accessible Portuguese fallback instead of a blank space.

## New in v2.1
- Game accuracy now records the first response only once per round, so retries do not inflate the number of attempts.
- This rule applies consistently to all eleven games, including sentence building, crossword, memory pairs, theme sorting and word-family practice.
- The first Hard review is scheduled after 2 days, distinct from Again (1 day), Good (4 days) and Easy (7 days).

## New in v2.0
- Confidence-based spaced repetition: Again, Hard, Good and Easy schedule progressively adjusted intervals, capped at 180 days.
- First-review, due-now, overdue and future-scheduled states are shown clearly.
- Due and overdue cards are prioritised.
- Version 4 backups include adaptive review metadata and remain compatible with v1-v3 backups.

## New in v1.9
- Per-game performance statistics for all game modes available at each release, with separate accuracy and correct/attempt counts.
- Version 3 backups include these statistics and remain compatible with older v1/v2 backups.

## New in v1.8

- Create and delete personal study lists, separately for each Portuguese variety.
- Add a word to a study list directly from its lesson.
- Select a study list as the source for game practice; if it does not contain enough words for an activity, the app safely falls back to the full vocabulary.
- Save private notes for each word and variety.
- Export and restore notes and lists in backup format v2. Version 1 backups from earlier releases remain importable.

## Existing learning features

- 58 curated vocabulary entries per variety, original text-free SVG/WebP illustrations, 41 searchable grammar lessons and 32 everyday expressions.
- Separate pt-PT and pt-BR lesson records.
- Detailed meanings, grammar, examples, related words, expressions and pronunciation reading aids.
- Eleven games: Correspondência, Escolha múltipla, Completa a palavra, Ouve e adivinha, Constrói frases, Palavras cruzadas, Memória de pares, Organiza por tema, Famílias de palavras, Compreensão auditiva and Responde à situação.
- Flashcards, spaced revision, daily goals, streaks and progress statistics.
- Local data export/import, reset controls and offline-first PWA foundation.

## Future paid/external integrations (not required now)

The Node.js server includes the foundation for AI word explanations and follow-up questions. Those functions require a private provider API key and a running/deployed server. The `.env.example` file is only a template; do not put secret keys in browser code or share them in chat. No API billing or external paid service is needed for the bundled local learning features in v2.26.0.

Accounts, cloud synchronization, licensed dictionary/conjugation sources, professional audio and production hosting remain future work.

## Documentation

See `docs/V2_5_RELEASE_NOTES.md`, `docs/V2_5_TEST_REPORT.md`, `docs/ROADMAP.md`, `docs/CONTENT_CATALOGUE.md`, `docs/IMAGE_ASSETS.md`, `docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/V2_3_RELEASE_NOTES.md`, `docs/V2_3_TEST_REPORT.md`, `docs/V2_2_RELEASE_NOTES.md`, `docs/V2_2_TEST_REPORT.md`, `docs/V2_0_RELEASE_NOTES.md`, `docs/V2_0_TEST_REPORT.md` and `docs/PERSONAL_STUDY_TOOLS.md`.


## v2.11.0
PDF reading now includes fit-to-width rendering, zoom controls, reading progress, bookmark toggling and saved text excerpts linked to page numbers. EPUB and OCR remain planned, not implemented.


## v2.13.0
The vocabulary now includes a detailed communication family: perguntar, pergunta, responder and resposta. Each lesson includes meanings, grammar/usage notes, examples, related expressions and localized pt-PT/pt-BR records. Four matching WebP illustrations are included and cached for offline use.


## Biblioteca EPUB (v2.13.0)

The personal Library accepts user-owned PDF and EPUB files. EPUB reading uses EPUB.js loaded from jsDelivr on first use; internet access is required for that first load. DRM-protected books are not supported. Reading position, bookmarks, excerpts and notes are stored locally in the browser.


## v2.21.0 — word families, nine games and card accessibility

- Added the ninth game, Famílias de palavras, using explicitly curated word-family metadata rather than broad semantic relations.
- Added construir, reparar, profissão and ferramenta in pt-PT and pt-BR with detailed lessons, examples, grammar notes and four matching text-free WebP illustrations.
- Added explicit irregular conjugations and lookup forms for construir; documented reparar algo versus reparar em algo.
- Added keyboard navigation and improved screen-reader state labels for cards.

## v2.19.0 — swipe cards, card games and study music

- Redesigned flashcards with tap-to-flip, left/right swipe navigation, explicit previous/next controls and adaptive review ratings.
- Added two card-based games: memory matching and theme sorting, both included in per-game statistics.
- Added a local music library using IndexedDB, with audio-file import, playlists, a persistent player dock, seek, previous/next, shuffle and repeat controls.
- Added links to established legal music sources. Downloads remain user-directed: check the rights and terms for each track before importing it.
- Music files stay on the current browser/device and are not included in learning-data backups or cloud sync.
- Background playback depends on browser, operating-system and device restrictions.


## v2.22.0 — listening comprehension and shopping vocabulary

- Added a tenth independent game, **Compreensão auditiva**, on the Jogos page. It uses the six localized everyday dialogues, browser speech synthesis at normal or slower speed, comprehension questions, and an optional transcript. It has its own performance statistics.
- Expanded the curated catalogue from 50 to 54 entries per variety with comprar, compra, vender and venda, including localized examples, meanings, grammar notes, conjugations, word-family links and four original text-free SVG illustrations.
- Backup validation accepts game-statistics indexes 0–9 while remaining compatible with earlier backups.
- Updated the offline cache and release metadata.
- Device-level speech voice quality and Android playback still require manual testing.


## v2.23.0 — practical situations and opening/closing vocabulary

- Added the eleventh independent game, Responde à situação, based on localized everyday expressions.
- Expanded both varieties to 58 curated words with abrir, aberto, fechar and fechado.
- Added a grammar lesson on irregular aberto and adjective agreement, plus four original text-free illustrations.
- Backup validation now accepts the eleventh game statistics slot.


## v2.25.0 — Portuguese variety visual identities

Switching between European and Brazilian Portuguese now changes the application-wide visual theme, not only the learning content. The pt-PT theme uses a cool Atlantic palette with deep teal-blue accents and a serif editorial heading style; the pt-BR theme uses a warmer green palette, soft sunlight-inspired background accents and a rounded heading style. Theme changes update page backgrounds, surfaces, cards, navigation, controls, typography, text accents and the browser theme colour. The selected variety remains stored locally and is applied on startup. Photographic city imagery and the interactive map remain planned for a later dedicated phase.
