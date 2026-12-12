# v1.2.0 — On-demand vocabulary foundation

## Added
- New “Descobrir uma palavra” area lets learners request any Portuguese word, not only the starter catalogue.
- Client calls the documented `POST /api/word-explanation` contract with selected variety, adaptive level and all-meanings request.
- Validates the returned structure and checks that the response matches the selected Portuguese variety.
- Supports multiple meanings with separate labels, explanations and context examples.
- Successful generated lessons are saved locally and appear in the learner's vocabulary, cards, review queue and games.
- Generated content is visibly marked as AI-generated and awaiting editorial review.
- Added API contract and quality/security requirements for a future backend.
- Existing six games, crossword, progress, illustrations and offline catalogue remain in place.

## Important limitation
This release is **API-ready, not AI-connected**. The ZIP is a static front-end and does not include a deployed backend or an AI provider key. Until `POST /api/word-explanation` is implemented on the hosting server, requests for words outside the built-in catalogue show a clear service-unavailable message. Existing catalogue words work as before. No API key is placed in browser code.

## Verification
- JavaScript syntax checked with Node.js.
- ZIP integrity checked.
- Existing SVG assets checked for visible `<text>` elements; no new images were added.
- No full browser/device end-to-end test or live AI request was possible in this static package.
