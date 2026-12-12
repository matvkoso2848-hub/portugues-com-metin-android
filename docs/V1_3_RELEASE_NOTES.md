# v1.3.0 — AI explanation backend foundation

- Added a runnable Node.js 20+ server for `POST /api/word-explanation`.
- Added provider-compatible structured generation, response validation, request-size limits, a basic per-IP rate limit, and process-local caching.
- Added optional sentence context to word discovery so a learner can ask about a word's meaning in a particular sentence.
- Added explicit AI-generated / editorial-review-pending status in API output.
- Added `.env.example`, `package.json`, and updated API deployment instructions.
- No API key or hosted backend is included. A private provider key and deployment are still required before live AI generation works.
- Existing vocabulary, six games, illustrations, local progress and PWA remain included.
