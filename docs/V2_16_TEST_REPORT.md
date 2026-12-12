# v2.16.0 test report

## Automated checks completed
- `node --check app.js`: PASS.
- `node --check server.js`: PASS.
- `node --check sw.js`: PASS.
- Required vocabulary records and four image assets: PASS (static catalogue and file checks).
- Explicit lookup mapping for `aluna`, `alunos`, `alunas`, `professora`, `professores`, `professoras`, and common `aprender` forms: PASS (source-rule inspection).
- Service-worker cache version and four new WebP references: PASS.
- Release package ZIP integrity and required files: PASS.

## Manual checks still required
- Test the vocabulary view and four-question practice in desktop and Android browsers.
- Test PDF horizontal panning and EPUB selection on a real phone.
- Native-speaker editorial review of all newly added pt-PT and pt-BR text.
