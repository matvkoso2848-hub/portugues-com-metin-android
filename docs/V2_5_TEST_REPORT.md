# v2.5.0 — Test report

## Automated checks
- `node --check app.js` — passed.
- `node --check server.js` — passed.
- `node --check grammar-data.js` — passed.
- `node --check daily-data.js` — passed.
- Phrase data parsed and checked for unique IDs, required fields, and both pt-PT and pt-BR variants — passed.
- Search/filter source references, script loading order and service-worker precache reference — checked.
- Local server health endpoint and static asset delivery — checked.
- ZIP integrity — checked after packaging.

## Not yet verified
- Full interactive browser session on desktop and physical mobile devices.
- Actual speech output quality, which depends on the browser and installed Portuguese voices.
- Editorial review by a native speaker for every phrase and regional nuance.
