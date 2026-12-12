# v1.0.0 — Multi-word crossword release

## Crossword improvements
- Replaced the two-word crossing with a generated crossword containing 3, 4 or 5 intersecting vocabulary words.
- Added Fácil, Médio and Difícil levels.
- Added three clue styles: definitions, illustrations and example sentences. Illustrations remain wordless.
- Added a hint action that reveals and locks one missing letter.
- Added per-puzzle scoring: 100 points minus 15 per hint, with a floor of zero.
- Added persistent totals for points, completed grids and hints used; these appear in the progress view.
- Puzzles prefer words already in the learner's collection when enough are available for the selected level; otherwise the demo catalogue is used so the game remains playable.
- The generator checks letter intersections, conflicting letters, adjacency, word boundaries and board dimensions, and retries layouts before showing an error.
- Input supports automatic forward focus, backspace navigation and accent-insensitive answer checking.

## Technical and content integrity
- Kept the existing six game modes and all existing vocabulary/illustration assets.
- Added responsive styling for larger grids and mobile screens.
- Updated the service-worker cache identifier to `pcm-v100`.
- No visible text was added to illustrations.

## Known limitations
- The vocabulary catalogue remains a 16-word demonstration set per locale.
- Crossword generation is local and uses the current catalogue; it is not yet a large curated puzzle library.
- Crossword scoring is stored locally on the current browser/device.
- Authentication, cloud sync, professional audio and deployment remain future work.
