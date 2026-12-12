# v2.11.0 verification report

## Checks completed
- JavaScript syntax checks passed for app.js, server.js, sw.js, daily-data.js, conversation-data.js and grammar-data.js.
- Reader source includes width-fit rendering, bounded zoom, high-density canvas rendering and PDF.js line-break-aware text extraction.
- Reader controls include page navigation, bookmark toggle, zoom in/out, fit-to-page, word study and saved-excerpt actions.
- Saved excerpts are stored per book with page number and timestamp, capped at 100 per book, and support jump-to-page and deletion.
- Existing notes/bookmarks are initialized safely for library records created by earlier versions.
- Responsive CSS added for narrow screens, selectable text and saved excerpt lists.
- Service-worker cache key updated to pcm-v2110.
- Existing vocabulary, grammar, daily expressions, guided conversations, six games, flashcards, progress and image assets remain in the project tree.

## Not yet verified
- Interactive rendering in a real Android browser and desktop browser.
- Rendering fidelity across complex, multi-column and scanned PDFs.
- Persistence behaviour under browser storage eviction or low-device-storage conditions.
- Visual highlights painted directly onto PDF pages; this release stores selected excerpts instead.
- OCR and EPUB support.
