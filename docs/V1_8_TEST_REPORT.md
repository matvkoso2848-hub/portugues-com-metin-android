# v1.8.0 validation report

## Passed
- `node --check app.js`
- `node --check server.js`
- Local server starts and serves the application HTML.
- `/api/health` returns HTTP 200 and reports API version 1.8; no AI key is configured.
- Study-list helper checks: create, duplicate-name protection, duplicate-word prevention and Portuguese-variety isolation.
- Backup validation: legacy format v1, extended format v2, and invalid-format rejection.
- All 20 SVG illustrations parse as XML and contain no visible SVG text elements.
- All 20 illustration paths listed by the service worker exist.
- Version metadata agrees at 1.8.0.

## Not claimed as tested
- No physical Android/iOS device test was performed.
- No full interactive browser acceptance test was completed in this release environment.
- No live AI request was made; AI is intentionally unconfigured to avoid paid usage.
- No production hosting, account system or cloud synchronization was tested.

## Manual checks recommended later
- Create a list, add several words from lessons, and practice it in each game.
- Verify the crossword falls back to the full vocabulary if a list is too small for its difficulty.
- Save notes in pt-PT, switch to pt-BR, and confirm notes remain separate.
- Export a v2 backup, reset local data, restore it, and verify notes/lists.
- Import a v1 backup created by an earlier release.
