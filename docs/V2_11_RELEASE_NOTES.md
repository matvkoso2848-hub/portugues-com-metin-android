# Português com Metin v2.11.0

## Focus: more comfortable PDF reading and personal reading notes

- PDF pages now fit the available reader width by default, with a bounded zoom control and a one-tap fit option.
- Canvas rendering uses a capped device-pixel ratio for sharper text while controlling memory use on phones.
- Extracted page text now respects PDF.js end-of-line hints instead of joining every text item into one uninterrupted line.
- Added a visible reading-progress bar and percentage to the open reader and book list.
- Page bookmarks can now be toggled on and off; saved bookmarks remain jump targets.
- Added saved excerpts: select a word, sentence or passage in the extracted text and save it with its page number. Excerpts can be revisited or deleted.
- Existing notes and bookmarks are preserved. Older library records are initialized with an empty excerpt list when opened.
- Added responsive reader controls and mobile text-selection styling.

## Scope and limitations

- Saved excerpts are quotations linked to page numbers; they are not yet painted as visual highlights over the PDF page.
- Text extraction still depends on selectable text embedded in the PDF. Scanned pages require OCR, which is not included.
- The extracted text is a reading/selection aid and does not reproduce the original page layout.
- PDF.js still needs to be downloaded at least once; offline availability depends on browser cache behaviour.
- EPUB support remains a planned milestone, not part of this release.
