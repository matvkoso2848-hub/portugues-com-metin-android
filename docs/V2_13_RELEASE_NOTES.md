# Português com Metin v2.13.0

## Focus: first EPUB reader integration

- The personal Library now accepts PDF and EPUB files (up to the existing 80 MB local-file limit).
- EPUB files are stored in the same local IndexedDB book store as PDFs; existing PDF records remain compatible.
- Added an EPUB.js-based reader with paginated flow, previous/next navigation, saved reading position and percentage progress when EPUB location generation succeeds.
- Added text selection capture, lookup against the existing vocabulary, saved excerpts, position bookmarks and reading notes associated with the current EPUB location.
- Existing PDF reading, page notes, bookmarks, zoom, excerpts and vocabulary lookup remain in place.
- EPUB.js is loaded from a CDN on first use; an internet connection is therefore required for the first EPUB reader load. DRM-protected EPUBs are not supported by this integration.
- The application remains local-first: imported book files and reading metadata are stored on the learner's device.

## Known limitations

- EPUB pagination and selection behavior vary by book structure and browser.
- EPUB selection context currently uses the selected text and is not yet a full sentence-aware contextual parser.
- EPUB.js is not yet bundled locally; fully offline first-time EPUB reading is not guaranteed.
- Visual highlights inside EPUB pages, table-of-contents navigation, footnotes, accessibility testing and real-device testing remain future work.
- PDF scanned-page OCR is still not included.

## Verification scope

Static JavaScript syntax, release metadata, service-worker cache version, existing PDF code preservation, EPUB integration markers and ZIP integrity are checked. Browser rendering, EPUB fixture tests, Android interaction, offline behavior and native-speaker editorial review remain outstanding.
