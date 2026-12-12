# v2.4.0 — Test report

- JavaScript syntax: `app.js`, `grammar-data.js`, `server.js` checked with Node.js.
- Grammar dataset: 20 unique lesson IDs; all required fields and quiz indices validated. Five conjugation tables checked (regular present, frequent irregular present, pretérito perfeito, imperfeito and future).
- HTML: navigation includes grammar view and grammar data script loads before app script.
- Service worker: cache version updated and grammar dataset added to core assets.
- Offline/paid-service design: grammar content is a local static asset; no API call is required.
- Image assets: all 24 SVG files parsed as XML and checked for visible text; the existing kitchen WebP remains present.
- ZIP integrity: verified at packaging.

Not performed: full interactive browser automation or physical-device visual test.

Pending image work: additional generated WebP versions for `porta` and `livro` are not present in the uploaded v2.3.0 source, so they were not falsely marked as integrated in this release.
