# Personal study tools

## Study lists
- Lists are stored locally and scoped to the active Portuguese variety.
- A learner creates a list in the Vocabulary view.
- Open any word lesson and add that word to one of the learner's lists.
- Lists can be deleted without deleting the underlying vocabulary or learning progress.
- The Games view can use a selected list. If it has too few words for the selected activity (especially a crossword at a chosen difficulty), the game falls back to the complete vocabulary pool rather than generating an invalid exercise.

## Word notes
- Each word lesson has a free-text note field (maximum 1,000 characters).
- Notes are scoped by Portuguese variety and word ID.
- Notes are stored only in local browser storage and are included in backup exports.

## Backups
- Backup format v2 includes notes, lists and selected practice list.
- Restore continues to accept format v1 backups and initializes the new fields as empty.
- Restoring replaces current local learner data after confirmation.

## Privacy and limitations
- Notes and lists do not leave the device unless the learner exports and shares a backup file.
- No AI key, cloud service or paid account is required.

## Music library — v2.19.0
- Learners can import audio files from the device using the browser file picker.
- Audio files are stored as blobs in IndexedDB, separately from localStorage learning records. This keeps larger media out of the JSON learning backup.
- Learners can create playlists from imported tracks, play tracks, seek, skip, shuffle and choose repeat-off/repeat-all/repeat-one behavior.
- A persistent player dock sits outside the main app render area so navigation between learning sections does not destroy the active audio element.
- Storage capacity and supported codecs depend on the browser and device. Each imported file is limited to 120 MB by the app, but browser quota may be lower.
- Background/lock-screen playback is best-effort and depends on browser and operating-system policies.
- The Music view links to official music sources. Users must download through the source's own controls and check the individual track's terms. The app does not bypass DRM or scrape streaming services.
