# v2.25.0 — Portuguese variety visual identities

## Changes
- Added an application-wide visual theme for European Portuguese (`pt-PT`) and a distinct theme for Brazilian Portuguese (`pt-BR`).
- Theme selection changes page background atmosphere, palette, surface/card styling, navigation and control accents, heading/body font stacks and browser theme colour.
- The selected variety is applied immediately on switching and restored on startup from the existing local preference.
- Added accessible variety-button labelling and pressed state.
- Updated the document language to the selected locale (`pt-PT` / `pt-BR`).
- Bumped the service-worker cache to `pcm-v2250`.

## Deferred visual work
This release does not add generated city photographs, flags as bespoke artwork, the interactive map or the final app redesign. Those remain a dedicated later phase. The eight vocabulary entries added in v2.22–v2.23 still use their existing SVG illustrations and are not claimed as migrated to WebP.

## Testing
See `V2_25_TEST_REPORT.md`.
