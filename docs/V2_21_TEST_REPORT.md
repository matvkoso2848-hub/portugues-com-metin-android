# v2.21.0 test report

## Automated checks
- JavaScript syntax (`app.js`, `server.js`, `sw.js`): PASS.
- Drag-and-drop (`dragstart`, `dragover`, `drop`) and tap-to-place handlers are present in Organiza por tema: PASS (static inspection).
- Successful placements remove the card node from the active word bank.
- Synonym/antonym activity uses explicit `syn` and `ant` catalogue fields and excludes placeholder no-equivalent entries: PASS (static inspection).
- Existing game mode indexes 0–8 and backup schema remain unchanged: PASS (no new mode index or backup schema change).
- Service-worker cache version updated to `pcm-v2210`: PASS.
- Server `/api/health` returns `apiVersion: 2.21.0`: PASS.
- ZIP integrity and required release files: checked during package creation.

## Manual checks outstanding
- Test pointer drag/drop on desktop and touch selection on Android.
- Verify drag/drop behavior with different screen sizes and assistive technology.
- Review synonym/antonym pair quality with native speakers; catalogue entries are used as authored and not automatically inferred.
- Run the full existing Android/browser, PDF/EPUB and music playback test list.

## Not claimed
No full browser automation, real-device test or native-speaker review is claimed by this report.
