# v2.8.0 verification report

## Checks completed in this environment
- `node --check app.js` — passed.
- `node --check server.js` — passed.
- `node --check sw.js` — passed.
- `node --check daily-data.js` — passed.
- `node --check grammar-data.js` — passed.
- Static feature checks confirmed the Biblioteca view, IndexedDB storage path, PDF.js loading/rendering path, selectable text view, bookmarks, notes and view routing are present.
- Local server smoke test — passed; the app root returned successfully and the navigation contains Biblioteca.
- Uploaded v2.7.0 source ZIP integrity — passed before modification.

## Not yet verified in a real browser/device
- Importing and reopening a PDF through IndexedDB.
- PDF.js CDN load, PDF page rendering and text extraction on mobile browsers.
- Text selection behavior on touch devices.
- Persistence of page position, bookmarks and notes after closing/reopening the app.
- Offline PDF.js reuse after a successful online load.
- Large PDF memory/performance and scanned-document behavior.

## Known limitations
- EPUB is not included in this release.
- Scanned/image-only PDFs need OCR, which is not included.
- The extracted text reading view does not preserve the PDF's original layout.
- The first PDF reader use requires an internet connection to load PDF.js from cdnjs; service-worker runtime caching is best-effort.
- Books and reading data remain on the current browser/device; there is no cloud sync.
