# v2.14.0 test report

- `node --check app.js`: PASS.
- `node --check server.js`: PASS.
- `node --check sw.js`: PASS.
- Four new vocabulary records per variety: PASS (32 entries in each catalogue).
- Verb conjugation and usage fields present for all four: source inspection.
- Search indexes synonyms, antonyms, related words and expressions: source inspection.
- Form resolver handles regular -ar/-er/-ir paradigms and adjective gender/number variants: PASS (`trabalha` resolves to `trabalhar`).
- PDF selection shares lexical resolver: PASS (same lookup function is called).
- PDF overflow alignment and touch panning CSS present: source inspection.
- Four WebP assets and service-worker precache entries: PASS.
- Local server health endpoint: PASS (`apiVersion` 2.14.0; AI not configured).
- Synonym search smoke test: PASS (`alegre` surfaces `feliz`).
- ZIP integrity: checked during packaging.

Not performed: actual Android browser touch testing, EPUB fixture testing, visual browser QA, screen-reader testing or native-speaker editorial review.
