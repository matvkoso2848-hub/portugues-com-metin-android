# Version 2.3.0 — WebP image pilot

## Added
- One generated, detailed kitchen picture in optimized WebP format (`assets/images/cozinha.webp`, 1200 × 800).
- The `cozinha` lesson record points to the WebP and retains `cozinha.svg` as a fallback.
- The same image is used in both Portuguese varieties and in lessons, flashcards, image matching and image-based crossword clues.
- The WebP is included in the service-worker precache for offline use.
- Shared image fallback handling was added for vocabulary images.

## Preserved
- All 24 word IDs and both locale records.
- Existing SVG assets; the original cozinha SVG remains available.
- All six games, flashcards, revision, progress, notes, study lists and backup compatibility.
- No API key, paid service or external runtime image request is required.

## Scope
This is a one-word pilot to test a non-SVG format. It does not convert the whole illustration library. SVG remains appropriate for simpler diagrams; WebP can be used for richer painted or photographic-style scenes.
