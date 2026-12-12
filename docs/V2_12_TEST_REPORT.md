# v2.12.0 test report

- `node --check app.js`: PASS
- `node --check sw.js`: PASS
- Catalogue evaluation in an isolated Node VM: PASS
- Exactly 28 unique curated word IDs in pt-PT: PASS
- Exactly 28 unique curated word IDs in pt-BR: PASS
- New entries have non-empty explanations, examples, forms, themes and Portuguese alt text: PASS
- Both varieties include all four new IDs: PASS
- Verb conjugation arrays and six-person form sets: PASS
- Four new WebP assets exist and are referenced by the corresponding entries: PASS
- Four new WebP assets included in service-worker precache: PASS
- New cache name `pcm-v2120`: PASS
- Existing six game modes, PDF reader and grammar data files retained: PASS (source/package presence check)
- ZIP integrity: PASS

Not performed: visual testing in Chrome/Android, offline testing on a physical phone, screen-reader testing, and native-speaker editorial review.
