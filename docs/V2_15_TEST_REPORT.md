# v2.15.0 test report

- `node --check app.js`: PASS.
- `node --check server.js`: PASS.
- `node --check sw.js`: PASS.
- Vocabulary catalogue: 36 entries per variety after adding four new lessons: PASS.
- Both catalogues contain `inteligente`, `inteligência`, `ensinar`, `ensino`: PASS.
- `ensina` resolves to `ensinar` in both varieties: PASS.
- Accent-insensitive `inteligencia` resolves to `inteligência`: PASS.
- `inteligent` spelling alias surfaces `inteligente`: PASS.
- `ensinar` present-tense paradigms checked separately for pt-PT (`tu/vós`) and pt-BR (`você/vocês`): PASS.
- Four WebP files exist and are listed in service-worker precache: PASS.
- PDF redraw captures and restores horizontal/vertical scroll offsets: source inspection.
- PDF canvas CSS uses left-anchored scrollable block layout: source inspection.
- ZIP integrity: checked during packaging.

Not performed: actual Android touch/zoom testing, EPUB fixture testing, visual browser QA, screen-reader testing or native-speaker editorial review.
