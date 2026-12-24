# Kathak practice

A practice metronome for 15 Hindustani taals, with 3D hands that show the clap, wave and finger count on every beat.

Plain HTML and JavaScript with no build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

- `taal.html`: the practice page
- `taals.js`: thekas, claps and waves for each taal
- `sound.js`: synthesised tabla, ghungroo and click, and the beat clock
- `stage.js`: the animated hands
- `hands.js`: hand models from `@webxr-input-profiles/assets` (MIT, © 2019 Amazon)

Thekas follow common Hindustani teaching and can vary by gharana. If your teacher does something differently, follow your teacher.
