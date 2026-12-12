# v2.10.0 verification report

## Checks completed
- JavaScript syntax: app.js, server.js, sw.js, daily-data.js, conversation-data.js and grammar-data.js.
- Grammar data parses; 40 unique grammar lessons are present.
- Five new grammar records contain explanations, structured guides, examples, exercises and feedback; personal infinitive has all six persons for -AR/-ER/-IR.
- Six dialogue records each contain separate pt-PT and pt-BR turns, comprehension question, three options and feedback.
- PDF lookup function extracts a bounded sentence context around the selected word and passes that sentence to vocabulary discovery.
- Porta and livro WebP assets exist and have SVG fallbacks in vocabulary records.
- Learner-facing illustrations were checked for embedded text: the two new WebP files are rasterized from existing SVGs whose visible artwork contains no text.
- Service-worker core list includes conversation data; image list includes both WebP files; cache version updated.
- Required files and package integrity checked during packaging.

## Not yet verified
- Full visual/browser testing on physical Android and desktop devices.
- Native-speaker editorial review of all new grammar explanations and dialogue regional choices.
- PDF extraction quality across complex layouts, scanned documents and multi-column books.
- OCR and EPUB are not included in this release.
