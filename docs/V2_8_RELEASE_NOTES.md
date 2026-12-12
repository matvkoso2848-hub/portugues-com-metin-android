# Português com Metin v2.8.0

## Focus: Biblioteca — first PDF reader foundation

- Added a Biblioteca navigation area for the learner’s own PDF files.
- Imported PDFs are stored in the browser’s IndexedDB on the current device.
- Added PDF rendering through PDF.js, page navigation and saved reading position.
- Added a selectable extracted-text view for each page, with contextual lookup against the local vocabulary.
- Known words can be added to the learner’s collection from the reader. Unknown words can be passed to the existing word-discovery screen with page text as context.
- Added per-page bookmarks and notes.
- Added an 80 MB import guard and clear handling for unavailable PDF rendering.
- Added runtime caching for the PDF.js library and worker after first successful online load.

## Limitations

- This release supports PDF only; EPUB is a later milestone.
- Scanned/image-only PDFs need OCR, which is not included.
- The selectable text is an extracted reading view and may not preserve the original PDF layout. The original page is also rendered above it.
- The PDF.js engine is loaded from cdnjs; the first open requires an internet connection. The service worker attempts to cache the library and worker for later offline use.
- Imported books and notes are stored locally in the browser/device; they are not synced to other devices.
- PDF.js CDN availability, mobile browser memory limits and large-file behavior still require device testing.
