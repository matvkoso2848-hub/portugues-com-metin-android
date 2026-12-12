# v2.24.0 — Audio playback repair

## Changes
- Reworked browser speech synthesis for vocabulary pronunciation and listening dialogues.
- Selects an exact Portuguese locale voice when available (`pt-PT` or `pt-BR`), then falls back to another Portuguese voice, then the device default.
- Calls `resume()` before playback to recover a paused speech engine.
- Plays dialogue turns sequentially after each utterance ends instead of queueing every line at once.
- Adds an accessible live playback status and clearer messages for unsupported browsers, missing voices, blocked playback and synthesis errors.
- Keeps the selected Portuguese variety as the requested utterance language.
- Bumps the service-worker cache to `pcm-v2240` so clients fetch the repaired JavaScript.

## Illustration commitment
The eight vocabulary entries introduced in v2.22–v2.23 retain matching text-free SVG illustrations: `comprar`, `compra`, `vender`, `venda`, `abrir`, `aberto`, `fechar` and `fechado`. Both pt-PT and pt-BR use localized text content with the same concept-matched artwork. Future vocabulary releases must include and precache a matching illustration for every new word.

## Testing limitations
Automated checks cover JavaScript syntax, simulated speech voice selection and sequential dialogue playback, asset references, service-worker cache version and package integrity. Actual speech output depends on the browser and operating-system speech engine and installed Portuguese voices. A real Android device test is still required; this release cannot guarantee that every device has an installed Portuguese voice.
