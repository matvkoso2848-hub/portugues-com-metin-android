# Português com Metin v2.19.0

## Flashcards
- Reworked the card layout with a clearer front/back hierarchy, progress indicator and review state.
- Added left/right touch swipe, tap-to-flip and explicit previous/next controls for keyboard and accessibility support.
- Preserved the existing reverse-side illustration, explanation, examples, related words and adaptive spaced-repetition ratings.

## New card games
- **Memória de pares:** match each word card to its corresponding explanation/image card.
- **Organiza por tema:** select a word card and place it in the correct vocabulary theme.
- Both modes record per-game attempts and results. Existing six games remain available.

## Music for studying
- Added a persistent player dock that remains present while navigating the app.
- Import audio files from the device into IndexedDB for local/offline playback on that browser/device.
- Supports browser-decodable audio formats selected through the device file picker; individual files are limited to 120 MB, subject to actual browser storage quota.
- Added personal playlists, play/pause, previous/next, seek, shuffle and repeat.
- Added links to Free Music Archive, Jamendo, Bandcamp, Pixabay Music and Musopen. Users must use official download controls and check each track's permission/terms.
- No stream ripping, DRM circumvention or unauthorized copyrighted downloads.

## Compatibility and limits
- Versioned service-worker cache updated to `pcm-v2190`.
- Existing local learning data and older backup files remain compatible; per-game stats now accept modes 0–7.
- Music files are stored separately in IndexedDB and are not embedded in JSON learning backups.
- Background playback is best-effort and depends on browser/OS behavior; this prototype does not promise uninterrupted playback when the browser is suspended.
- This remains a local-first prototype; no account, cloud sync or paid API is required for these features.
