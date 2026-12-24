# Kathak practice

A practice site for Kathak students: https://samsej.github.io/kathak-practice/

- A practice metronome for 15 Hindustani taals, with 3D hands that show the clap, khali and finger count on every beat.
- A library of 37 short chapters on Kathak in 10 sections, with a quiz in every chapter and a 3D hand for the 28 single-hand mudras.

Plain HTML and JavaScript with no build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

- `index.html`: the home page and library
- `library1.js`, `library2.js`: the chapters
- `quizzes.js`: three questions for each chapter
- `videos.js`: YouTube videos for each chapter. To add one, copy a line and change the video id, title, credit, length and note
- `mudras.js`: finger positions for the 28 mudras
- `taal.html`: the practice page
- `taals.js`: thekas, claps and khali for each taal
- `sound.js`: synthesised tabla, ghungroo and click, and the beat clock
- `hand.js`: the posable 3D hand
- `stage.js`: the clap, khali and count animation
- `hands.js`: hand models from `@webxr-input-profiles/assets` (MIT, © 2019 Amazon)

Thekas follow common Hindustani teaching and can vary by gharana. If your teacher does something differently, follow your teacher.
