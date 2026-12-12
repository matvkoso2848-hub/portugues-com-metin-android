# Architecture — v1.2

## Current static application
- `index.html`: semantic shell and navigation.
- `styles.css`: responsive cream/sage interface.
- `app.js`: localized starter catalogue, local progress, games, crossword, on-demand lookup client and generated lesson renderer.
- `assets/images/`: original text-free SVG learning illustrations.
- `localStorage`: selected variety, learner collection, reviews, progress and generated word entries on this device.

## On-demand vocabulary flow
The vocabulary screen calls `POST /api/word-explanation` with the requested word and `pt-PT`/`pt-BR` variety. The client validates the response, supports multiple senses, stores successful generated entries locally and adds them to the learner's personal collection. The server endpoint is specified in `api/WORD_EXPLANATION_API.md` but is not included or deployed in this static release.

## Production architecture required
Implement the API behind a server-side route. Keep provider credentials in server environment variables. Combine licensed lexical dictionaries and conjugation resources with AI explanations; validate generated content against a schema and trusted references. Cache shared lexical content by word, variety and content version. Keep learner progress separate from the shared dictionary. Add authentication, authorization, rate limits, observability, backups and editorial correction tools before public launch.

## Data model direction
Keep lexical concepts separate from localized entries (`pt-PT`, `pt-BR`). A localized entry should support multiple senses, context labels, definitions, examples, grammar, inflections, synonyms, antonyms, related terms, expressions, source metadata, review status and content version. Learner progress should reference stable lexical entry IDs and remain independent of shared content.

## Offline and persistence limitations
The starter catalogue remains available offline. On-demand generation requires a network connection and a deployed API. Generated entries currently persist in browser localStorage only; they are not synchronized between devices.
