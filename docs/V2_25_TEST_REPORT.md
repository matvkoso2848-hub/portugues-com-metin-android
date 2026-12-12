# v2.25.0 — Test report

- `node --check app.js`: PASS.
- `node --check sw.js`: PASS.
- Version consistency across `VERSION`, `package.json`, app title and service-worker cache: PASS (2.25.0 / `pcm-v2250`).
- Catalog image audit: PASS — all 50 referenced image paths exist and are present in the service-worker precache.
- Locale theme wiring: PASS by static inspection — `applyVarietyTheme()` sets the root `data-variety`, document `lang`, browser theme colour and accessible variety-button state; it is called on startup, on variety switch and during render.
- ZIP integrity: to be verified after packaging.

Limitations:
- No full interactive browser/device regression test was run in this environment.
- The Google Fonts imports require network access; system font fallbacks remain available.
- No map, real city photographs or new vocabulary illustrations were added in this release.
