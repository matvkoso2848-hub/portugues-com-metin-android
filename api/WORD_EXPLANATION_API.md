# AI word explanation service — v1.3

The project now includes a runnable Node.js backend (`server.js`) for `POST /api/word-explanation`. It uses Node 20+ built-ins and an OpenAI-compatible Chat Completions endpoint. No provider key is included.

## Run
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env` and set `AI_API_KEY`, `AI_BASE_URL`, and `AI_MODEL` on the server environment.
3. Export those variables in the shell (or configure them in the hosting provider).
4. Run `npm start`, then open the local URL printed by the server.

The `.env` file is not read automatically; this avoids an extra dependency. Set variables in the process environment. Never commit secrets or expose them in browser code.

## Request
`POST /api/word-explanation` accepts `word` (required, max 80 chars), `variety` (`pt-PT` or `pt-BR`), `level` (optional), and `context` (optional, max 500 chars). Context allows a learner to ask what a word means in a particular sentence.

## Response and safeguards
The endpoint requests structured JSON, validates required fields and list types, validates the chosen variety, limits request size, applies a basic per-IP rate limit, and caches successful results in memory. Cache is process-local and resets on restart. Generated lessons are marked `ai-generated-review-pending`; AI content is not represented as dictionary-verified. Empty synonym/antonym lists are accepted.

## Important production work still required
- Connect licensed dictionary/lexical and conjugation sources for fact verification and source metadata.
- Replace in-memory cache and rate limits with shared persistent infrastructure for multi-instance hosting.
- Add authentication, abuse monitoring, privacy review, robust proxy/IP handling, and production logging.
- Confirm provider structured-output compatibility and model availability for the selected account.
- Add human editorial review for high-stakes or disputed lexical content.
- Configure HTTPS and deploy the server; this ZIP is not a hosted service and includes no API credentials.


## v1.4 response extensions
The structured response now includes `grammarNotes: string[]` and `conjugations: [{ tense, forms: [{ person, form }] }]`. Non-verbs should return an empty `conjugations` array. Verb tables should include useful tenses for the learner's level and the selected variety. The server validates shape but cannot independently prove lexical accuracy.

Successful responses include `cacheStatus` (`hit` or `miss`). `GET /api/health` returns service status, whether a provider key is configured, and cache capacity/count; it never returns credentials. Up to 2,000 generated lessons are persisted in `data/word-cache.json`, so production deployments must provide persistent writable storage.


## v1.5 follow-up questions
`POST /api/word-followup` accepts `word`, `question`, `variety`, and optional `context`, `level`, and `lesson` data. It returns `{ answer, examples, tip, editorialStatus }`. The current lesson is supplied as grounding context, but the server prompt treats learner-provided lesson/context fields as untrusted data rather than instructions. The endpoint validates response shape and applies the same basic per-IP request limit. It requires the same private provider credentials as word generation.

New-word lookup accepts an optional CEFR depth (`adaptive`, `A1`, `A2`, `B1`, `B2`, `C1`). The selected level is included in the AI request.


## v1.6 pronunciation field
The word-explanation response now includes `pronunciation`: `{ syllables: string[], stress: integer, ipa: string, note: string }`. `stress` is a zero-based index into `syllables`. IPA may be an empty string when it cannot be supplied confidently. Do not fabricate phonetic transcriptions; all generated pronunciation remains pending editorial review.


## v1.6 pronunciation field
The word-explanation response now includes `pronunciation`: `{ syllables: string[], stress: integer, ipa: string, note: string }`. `stress` is a zero-based index into `syllables`. IPA may be an empty string when it cannot be supplied confidently. Do not fabricate phonetic transcriptions; all generated pronunciation remains pending editorial review.


## Free-first status (v1.9)
The API routes are prepared but do not need to be configured to use the local vocabulary, flashcards, games, reviews or progress. Keep provider credentials out of the client. AI endpoints become available only after a provider key and server deployment are configured; no paid API usage is required for the local-first app.
