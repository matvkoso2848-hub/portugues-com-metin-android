# v2.22.0 test report

## Automated checks
- JavaScript syntax (`app.js`, `server.js`, `sw.js`, `grammar-data.js`, `daily-data.js`, `conversation-data.js`): PASS (`node --check`).
- Catalogue count and duplicate IDs: PASS; 54 unique entries in each variety, no duplicate IDs.
- New vocabulary fields and illustration paths: PASS; all four new entries in both varieties have meanings, examples, grammar data and existing illustration files.
- Conversation data: PASS; all six conversations contain both localized dialogue turns, questions, options and explanations, with valid answer indexes.
- New game index 9 is independently selectable in the Games mode list and records to its own statistics slot: PASS (static/runtime-data inspection).
- Backup validator accepts indexes 0–9 and preserves version-1 through version-4 backup compatibility: PASS (validator exercised with indexes 0, 8 and 9; legacy v1 payload accepted).
- Service-worker cache includes all 57 referenced images; all paths exist, the four new SVGs parse, and cache key is `pcm-v2220`: PASS.
- HTTP server health endpoint returns `apiVersion: 2.22.0`: PASS.
- ZIP integrity, 144-file archive and all required release files: PASS.

## Automated browser check limitation
- Headless Chromium did not complete DOM rendering within the available time; no browser-render or interaction test is claimed.

## Manual checks outstanding
- Test all ten games on desktop and Android, including drag-and-drop/tap-to-place and listening comprehension.
- Confirm Portuguese voice availability, naturalness, playback interruption and slower playback on Android browsers.
- Verify flashcards, music import/playback, PDF/EPUB reader, offline cache and backup restore on a real device.
- Native-speaker editorial review of the new pt-PT and pt-BR vocabulary and listening experience.

## Not claimed
No real-device test, native-speaker review or full browser automation is claimed until those checks are completed.
