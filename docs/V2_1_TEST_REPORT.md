# Version 2.1.0 — Test report

## Automated checks
- `node --check app.js`: passed.
- `node --check server.js`: passed.
- Static inspection confirms all six game modes use the once-per-round result recorder.
- First Hard interval rule: 2 days; Again: 1 day; Good: 4 days; Easy: 7 days on a first review.
- Existing adaptive interval cap and backup format v4 are unchanged.
- Service-worker cache key updated to `pcm-v210`.
- ZIP integrity and asset checks: see package verification.

## Not claimed
- No full interactive browser automation or physical-device acceptance test was performed.
- No live AI provider call, cloud sync, account system or production deployment was performed.

## Data compatibility
- No new storage keys or backup fields were introduced. Existing v1-v4 backup compatibility remains unchanged.
- Existing game statistics are retained. Since historical data may include retry counts from earlier versions, only new rounds follow the corrected first-response rule.
