# Português com Metin v2.15.0

## Connected vocabulary families
- Added four detailed vocabulary lessons in both pt-PT and pt-BR: `inteligente`, `inteligência`, `ensinar` and `ensino`.
- Each lesson includes meanings and usage distinctions, natural examples, grammar notes, valid contextual synonyms/contrasts, related words and expressions; `ensinar` includes variety-specific present and preterite conjugation tables.
- Added four matching, text-free WebP illustrations and offline precache entries.
- Added a learner spelling alias so `inteligent` surfaces the Portuguese entry `inteligente` rather than being treated as an unrelated unknown word.
- Search is now accent-insensitive, so `inteligencia` finds `inteligência`.
- Existing morphological lookup continues to map common forms such as `ensina` to `ensinar`; related-word search connects the adjective/noun and verb/noun families.

## PDF reader panning
- The PDF canvas container now uses a left-anchored block layout rather than flex centring, preventing a zoomed page from extending beyond the reachable left edge.
- Horizontal and vertical touch panning remain enabled.
- Redrawing a page after zoom or page actions now attempts to retain the previous horizontal and vertical scroll offsets.

## Preserved
- Existing PDF and EPUB library, notes, bookmarks, excerpts, grammar, daily expressions, conversations, all six games, flashcards, revision and progress tools.
- pt-PT and pt-BR remain separate catalogues and conjugation patterns.

## Known limitations
- Search morphology remains conservative; irregular forms and context-sensitive ambiguity require explicit curated data.
- The `inteligent` alias is a spelling aid, not a general spell-correction engine.
- PDF pan/zoom behavior still requires real Android device testing; EPUB touch behavior also needs dedicated testing.
- Native-speaker editorial review and accessibility testing remain outstanding.
