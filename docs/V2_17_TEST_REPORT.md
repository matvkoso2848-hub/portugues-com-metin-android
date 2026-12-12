# v2.17.0 test report

## Automated checks
- `node --check app.js`: PASS.
- `node --check server.js`: PASS.
- `node --check sw.js`: PASS.
- Work-family catalogue IDs are unique within each variety: PASS.
- Both varieties include `trabalho` and `trabalhador`; existing `trabalhar` entry retained: PASS.
- Gender/number lookup forms for trabalhador and regular verb forms for trabalhar: PASS (static rule inspection).
- Eight word-family exercise questions and answer keys: PASS (static check).
- Two WebP assets and service-worker precache references: PASS.
- ZIP integrity and required release files: PASS.

## Manual checks still required
- Test search and lesson display in desktop and Android browsers.
- Verify word-form lookup behavior for `trabalha`, `trabalho`, `trabalhadora` and `trabalhos`.
- Test the new exercise interaction and reader PDF/EPUB behavior on a real phone.
- Native-speaker review of pt-PT and pt-BR wording.
