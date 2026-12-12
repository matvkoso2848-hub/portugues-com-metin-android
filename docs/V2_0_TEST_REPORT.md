# Version 2.0.0 — Test report

## Automated checks
- `node --check app.js`: passed.
- `node --check server.js`: passed.
- Adaptive interval rules: verified for first review and repeated Again/Hard/Good/Easy ratings; interval cap verified at 180 days.
- Review state labels: first review, due now, overdue and future scheduled states verified.
- Backup format: export version 4 includes `reviewMeta`; import accepts versions 1, 2, 3 and 4; metadata validation and empty-metadata migration are present.
- Service-worker cache key updated to `pcm-v200`.
- All 20 SVG assets parsed as XML and checked for visible `<text>` elements: none found.
- ZIP archive integrity: passed.

## Runtime smoke checks
- Local server startup and `/api/health` endpoint checked.
- AI endpoints remain unconfigured unless the owner later adds a private API key.

## Not claimed
- No full interactive browser automation or physical-device acceptance test was available in this environment.
- No paid API calls, cloud sync, account system or production deployment were performed.
