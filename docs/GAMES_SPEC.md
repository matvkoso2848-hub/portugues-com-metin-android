# Games specification — v1.0.0

Eleven learner-facing modes: Correspondência, Escolha múltipla, Completa a palavra, Ouve e adivinha, Constrói frases, Palavras cruzadas, Memória de pares, Organiza por tema, Famílias de palavras, Compreensão auditiva and Responde à situação.

## Palavras cruzadas
- Three levels: Fácil (3 answers), Médio (4), Difícil (5).
- Generated entries are selected from learned words when there are enough; otherwise the active locale demo catalogue is used.
- Clue styles: definition, illustration (wordless asset) or example sentence.
- Every answer is placed horizontally or vertically and shares at least one matching letter with an existing answer.
- Generator rejects conflicting letters, same-direction overlap, unintended side adjacency, blocked word ends and oversized layouts.
- Input cells support forward focus and backspace navigation. Answer comparison normalises accents.
- Hint reveals one unfilled answer letter and locks that cell.
- Score: max(0, 100 - 15 × hints used). A completed puzzle adds its score and increments completed-grid count.
- Local totals are displayed in the progress view.
- If a generated layout cannot be produced after retries, the game displays a recoverable message rather than a broken grid.

## Category sorting improvements — v2.21.0
- **Organiza por tema** supports native drag-and-drop on pointer devices. Correctly placed cards are removed from the word bank immediately; they do not remain visible or disabled.
- Keyboard, touch and other devices can use the accessible tap-to-select then tap-category interaction.
- The same game offers a second activity type: **Sinónimos e antónimos**. A prompt word is shown and relationship cards are sorted into the two semantic categories. Relationship entries marked as having no direct equivalent are excluded.
- Both activity types use the selected Portuguese variety and practice-list vocabulary when possible, falling back to the full locale catalogue if the selected list is insufficient.

## Additional card modes — v2.20.0
- **Famílias de palavras:** a prompt card presents one known word and the learner selects another catalogue entry assigned to the same editorial `wordFamily` group. The game records one first answer per round and is reflected in per-mode statistics.
- Flashcards expose a live card counter, keyboard arrow navigation and Enter/Space flip shortcuts in addition to touch swipe and visible controls.
- Memory cards announce hidden/revealed state and pressed state for assistive technologies.
- Total game modes in v2.20.0: nine. Backup validation accepts indexes 0–8 and remains compatible with previous 0–7 backups.

## Future quality work
- Curated themed puzzle sets, more advanced clue types, keyboard navigation across word directions, screen-reader announcements and expanded vocabulary.

## Additional card modes — v2.19.0
- **Memória de pares:** cards reveal a word or its paired meaning/illustration. The learner finds matching pairs; each pair attempt contributes to this mode's statistics.
- **Organiza por tema:** learner selects a word card and assigns it to one of the active vocabulary themes. Incorrect choices can be retried; each placement attempt is tracked.
- Both modes use the active variety and selected practice list where enough entries exist. If a selected list cannot supply the required themes, the catalogue pool is used.
- Total game modes: eight. Existing modes and their saved statistics remain intact; backup validation accepts the expanded 0–7 mode indexes.


## Dialogue listening comprehension — v2.22.0
- **Compreensão auditiva** is a separate selectable game on the Jogos page, not a sub-mode of “Ouve e adivinha”.
- Uses the six guided conversations bundled in `conversation-data.js`, with separate pt-PT and pt-BR dialogue turns, question wording and answer options.
- Plays the dialogue using the browser's Portuguese speech synthesis, with normal-speed, slower-speed and stop controls.
- The transcript is hidden initially and can be shown or hidden by the learner.
- Correct answers display the conversation-specific explanation. The first answer per round is recorded once in the dedicated game statistics.
- Backup validation supports game-statistics indexes 0–9; earlier backups remain valid.


## Situation response — v2.23.0
- **Responde à situação** is the 11th independent game. It draws a real-life context from the localized Dia a dia phrase bank and asks the learner to choose the expression that best fits.
- Options use the selected variety. A correct answer reveals the meaning and a localized example; incorrect answers may be retried. Only the first answer per round contributes to the per-mode score.
- This activity does not require a personal vocabulary list and has its own statistics index (10).
