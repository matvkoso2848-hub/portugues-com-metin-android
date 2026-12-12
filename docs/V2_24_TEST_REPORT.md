# v2.24.0 — Test report

- JavaScript syntax (`node --check app.js`): PASS.
- Simulated Web Speech API: PASS — exact pt-PT voice, exact pt-BR voice, rate setting, `resume()`, sequential dialogue order, and stop cancelling pending turns.
- Vocabulary illustration audit: PASS — all eight v2.22–v2.23 new words have their own local matching SVG asset.
- Catalog image audit: PASS — 50 referenced image paths exist; no missing assets.
- Offline cache audit: PASS — 61 image paths are precached; every catalog image is included.
- Service-worker cache version: PASS (`pcm-v2240`).
- Package, VERSION, app title and server health version: PASS (2.24.0).
- ZIP integrity and required release files: PASS.

Limitations:
- Speech output cannot be fully verified in this build environment. Playback quality and availability depend on the browser, operating system and installed Portuguese voices.
- Full browser rendering/interaction and real Android device playback remain outstanding.
- Music-file playback, PDF/EPUB reading, offline installation and backup restore still require manual device regression testing.
