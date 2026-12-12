# v2.23.0 test report

## Automated checks
- JavaScript syntax for app, server, service worker and all data files: PASS.
- Both localized catalogues contain 58 unique IDs: PASS.
- Four new vocabulary entries include meanings, examples, themes, images and correct variety metadata: PASS.
- Word-family links for abrir/aberto and fechar/fechado: PASS.
- New grammar lesson has all fields required by the grammar renderer: PASS.
- New game is separately selectable at index 10, uses all 32 localized daily-expression prompts in both varieties with three unique options, and records to its own statistics slot: PASS (static/runtime-data inspection).
- Backup validator accepts game-statistics indexes 0–10 with backup schema versions 1–4: PASS.
- Service-worker cache contains all referenced images and every listed path exists: PASS.
- HTTP health endpoint reports apiVersion 2.23.0; application index and new SVG assets return HTTP 200: PASS.
- ZIP integrity and required release files: PASS.

## Browser automation limitation
- Headless Chromium did not complete page rendering within the available execution window; no full browser-render or interaction test is claimed.

## Manual checks outstanding
- Test all eleven games on desktop and Android.
- Review the new vocabulary, examples and audio with native speakers of both varieties.
- Verify the new illustrations and speech playback on a real Android device.
- Continue real-device checks for flashcards, music, PDF/EPUB, offline cache and backup restore.

## Not claimed
No full browser automation, real-device test or native-speaker review is claimed in this release.
