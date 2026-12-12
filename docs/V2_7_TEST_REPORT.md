# v2.7.0 test report

- `node --check app.js`: passed.
- `node --check server.js`: passed.
- Grammar data parsed successfully; 34 unique lesson IDs.
- All lessons contain an exercise prompt, answer, options and valid correct-answer index.
- All new regular conjugation patterns contain three verb groups and six person forms per group.
- Imperative, auxiliary TER, reflexive and irregular preterite tables were checked for six-person coverage where applicable.
- Key forms checked: falasse, comesse, partisse; falar/fores/estiver/tiver/fizer/ vier future subjunctive; falaria/comeria/partiria; não fales; tinha saído; fui/tive/estive/fiz/disse/pude.
- Grammar search source includes pattern endings and table forms.
- Service-worker cache version updated to `pcm-v270`.
- Server health version updated to `2.7.0`.
- Existing 24 vocabulary records, 32 daily expressions, 25 SVGs and one WebP remain present.
- Full interactive browser/device visual test not performed.
- ZIP integrity checked during packaging.
