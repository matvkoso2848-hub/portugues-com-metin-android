# Version 2.2.0 — Test report

- `node --check app.js`: passed.
- `node --check server.js`: passed.
- Both locale catalogues contain 24 unique stable word IDs: verified.
- All four new words have locale records, lesson fields, matching illustration paths and pronunciation guides: verified.
- All 24 referenced bundled illustration files exist: verified.
- All SVG files parse as XML and contain no visible `<text>` elements: verified.
- Local server `/api/health`: passed; reports API version 2.2.0 and no AI key configured.
- ZIP integrity: passed.
- Full browser/physical-device visual test: not performed.
