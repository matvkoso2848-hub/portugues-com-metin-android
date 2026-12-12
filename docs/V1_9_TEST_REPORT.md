# v1.9.0 test report

## Passed
- `node --check app.js`
- `node --check server.js`
- Version metadata consistency (VERSION, package.json, service-worker cache).
- Static verification that all six game modes record per-mode statistics.
- Static verification that export includes backup v3 per-game stats and restore accepts v1/v2/v3.
- SVG XML parsing and visible-text inspection.
- ZIP archive integrity.

## Not tested in this environment
- Full interactive browser acceptance test.
- Physical Android/iOS testing.
- Live AI provider requests, paid services, cloud sync or production hosting.
