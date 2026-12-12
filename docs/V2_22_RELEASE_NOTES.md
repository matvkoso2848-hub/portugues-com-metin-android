# v2.22.0 release notes

## Listening comprehension
- Added **Compreensão auditiva** as the tenth independently selectable game on the Jogos page.
- Uses the six existing guided conversations, with separate pt-PT and pt-BR turns, questions, options and explanations.
- Includes play, slower playback, stop and optional transcript reveal.
- Uses browser speech synthesis; actual voice availability and quality depend on the browser and installed Portuguese voices.
- Adds dedicated per-game statistics. The existing backup format remains version 4 and now accepts game-statistics indexes 0–9, preserving older backups.

## Vocabulary and illustrations
- Expanded both localized catalogues from 50 to 54 entries.
- Added comprar, compra, vender and venda with two meaning blocks each, natural examples, synonyms/antonyms where appropriate, related words, expressions, grammar notes, conjugations and searchable forms.
- Added explicit lexical-family metadata for comprar/compra and vender/venda.
- Added four original text-free SVG illustrations with Portuguese accessible titles and descriptions.

## Reliability and compatibility
- Updated the service-worker cache to `pcm-v2220` and precached the four new illustrations.
- Updated application, package and server health version metadata to 2.22.0.
- Existing game indexes 0–8 and earlier backup files remain supported.
