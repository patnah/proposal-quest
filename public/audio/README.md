# Audio files needed here

The game looks for these exact filenames in `/public/audio/`. None are bundled with
this repo — download royalty-free/CC0 tracks and drop them in with these names.
If a file is missing, the game logs a console warning and continues silently
(gameplay is never blocked by audio).

| Filename | Used for | Suggested length | Suggested source |
|---|---|---|---|
| `bg-music.mp3` | Looping ambient fantasy/adventure background music | 1–3 min loop | [Pixabay Audio](https://pixabay.com/music/search/fantasy%20adventure/) — search "fantasy adventure loop" |
| `dragon-roar.mp3` | Distant roar, plays every 60–90s at low volume | 2–5 sec | [Freesound.org](https://freesound.org/search/?q=dragon+roar) — search "dragon roar" (filter by CC0) |
| `correct.mp3` | Short positive chime for a correct answer | <1 sec | [Pixabay Audio](https://pixabay.com/sound-effects/search/success%20chime/) — search "success chime" |
| `incorrect.mp3` | Short negative/damage tone for an incorrect answer | <1 sec | [Pixabay Audio](https://pixabay.com/sound-effects/search/error%20buzz/) — search "error buzz" or "wrong" |
| `transition.mp3` | Whoosh/magic sound for stage transitions and cutscenes | 1–2 sec | [Pixabay Audio](https://pixabay.com/sound-effects/search/magic%20whoosh/) — search "magic whoosh" |

To swap in different tracks, just replace the file at the same path/filename —
no code changes needed. All playback logic lives in `src/lib/audioManager.ts`.
