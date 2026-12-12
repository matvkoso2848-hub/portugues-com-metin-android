# v2.19.0 test report

## Automated checks
- `node --check app.js`: PASS.
- `node --check server.js`: PASS.
- `node --check sw.js`: PASS.
- Version metadata, service-worker cache name and navigation entries: checked.
- Eight game modes and statistics indexes 0–7: checked in source.
- Backup validator accepts game-stat keys 0–7; existing older keys 0–5 remain valid.
- Music feature source includes IndexedDB file storage, import validation, playlist persistence, persistent audio element, seek, shuffle and repeat controls.
- Music player is outside the main app render root, so view changes do not destroy the audio element.
- No external audio is auto-downloaded or embedded; user chooses files from device or downloads through linked official sources.

## Manual checks still required
- Test left/right swipes on real Android touch screens and ensure vertical page scrolling remains natural.
- Test keyboard access and screen-reader labels for cards and new games.
- Import and play sample MP3, M4A, OGG and WAV files on Android and desktop browsers; format support depends on the browser/OS.
- Confirm IndexedDB quota behavior and persistence after browser restart; storage limits vary by device.
- Test playlist ordering, deletion, shuffle, repeat-one/repeat-all and track-end behavior.
- Verify background playback and lock-screen behavior on target Android browsers; browser/OS suspension may stop playback.
- Manually play all eight game modes and confirm progress statistics.
- Continue the outstanding EPUB reader, Android layout and native-speaker editorial checks from earlier releases.

## Not claimed
- No full real-device or end-to-end browser test is claimed in this report.
- No cloud sync, account service, third-party music download integration or universal background playback is included.
