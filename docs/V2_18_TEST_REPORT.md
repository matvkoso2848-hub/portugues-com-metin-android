# v2.18.0 test report

## Automated checks
- `node --check app.js`: PASS.
- `node --check server.js`: PASS.
- `node --check sw.js`: PASS.
- Catalogue evaluation: PASS; both varieties contain the four new entries.
- Duplicate vocabulary IDs within each variety: PASS.
- Four WebP files exist, decode successfully, and are referenced by the service-worker precache: PASS.
- Twelve family-practice question IDs have matching answer keys: PASS (static source check).
- `Completa a palavra` uses typed input, accent-insensitive comparison and Enter submission: PASS (static source check).
- EPUB selection handler calls paragraph/sentence context helper with selected-text fallback: PASS (static source check).
- ZIP integrity and required release files: PASS.

## Manual checks still required
- Open the app in desktop and Android browsers and verify all four new vocabulary lessons and images.
- Play all six game modes; specifically test typed word completion, retry behavior and first-answer statistics.
- Open at least one ordinary EPUB and one EPUB with complex markup; select a word and confirm the contextual sentence is sensible.
- Verify offline first-load behavior and native-speaker review for both varieties.
