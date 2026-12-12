# v2.20.0 test report

## Automated checks
- `node --check app.js`, `node --check server.js` and `node --check sw.js`: PASS.
- Nine game names, dynamic game counter and family-game answer handler: PASS.
- Game-statistics indexes 0–8 and backup validator compatibility with earlier 0–7 keys: PASS.
- Both varieties contain 50 unique entries; all four new entries have meanings, at least three examples, four grammar notes and matching image paths: PASS.
- Lookup of `constróis`, `constroem`, `construíram`, `construído`, `reparaste`, `reparando`, `profissões` and `ferramentas`: PASS. An invalid regularized form (`construes`) does not resolve to `construir`: PASS.
- Four new WebP images decode at 700×700 and all 53 service-worker image precache paths exist: PASS.
- Version metadata, service-worker cache name and server `/api/health` response (`apiVersion: 2.20.0`): PASS.
- ZIP integrity and required release documentation: checked during package creation.

## Manual checks outstanding
- Test all nine games on Android and desktop, including the new word-family game.
- Test swipe gestures, arrow-key navigation and assistive-technology labels.
- Test music import and playback with supported audio formats, storage persistence, playlists and browser background behavior.
- Test PDF/EPUB reading and selection on a real Android device.
- Ask native speakers to review localized examples and usage notes.

## Not claimed
No full browser automation, real-device test or native-speaker review is claimed by this report.
