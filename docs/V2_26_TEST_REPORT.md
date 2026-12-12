# v2.26.0 — test report

- `node --check app.js`: PASS.
- `node --check sw.js`: PASS.
- Version consistency across `VERSION`, `package.json`, app title and service-worker cache: PASS (2.26.0 / `pcm-v2260`).
- Weekly activity helper uses the existing local `studyLog` and does not create or migrate stored data: PASS by static inspection.
- Weakest-game suggestion considers only games with recorded attempts and handles the no-attempts case: PASS by static inspection.
- Home and progress summaries use the same seven-day activity calculation: PASS by static inspection.
- Existing vocabulary catalogue image paths and service-worker precache: PASS (50 referenced paths verified in the prior baseline; unchanged in this release).
- ZIP integrity: to be verified after packaging.

Limitations:
- No full manual regression of every game, reader, music playback or Android offline behavior was performed.
- The activity summary counts the existing `studyLog` events; it is an activity count, not measured time spent studying.
