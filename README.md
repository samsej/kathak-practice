# Kathak practice

A practice site for Kathak students: https://samsej.github.io/kathak-practice/

- A practice metronome for 16 Hindustani taals, with 3D hands that show the clap, khali and finger count on every beat.
- A library of 48 chapters on Kathak in 10 sections. Chapters have verses with transliteration, meaning and a Listen button, pictures, videos, step-by-step explanations, a quiz and a progress section.

Plain HTML and JavaScript with no build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

- `index.html`: the home page and library
- `library1.js`, `library2.js`: the chapters
- `quizzes.js`: three questions for each chapter
- `videos.js`: YouTube videos for each chapter. To add one, copy a line and change the video id, title, credit, length and note
- `more.js`: the fuller text, main picture and quick recap for each chapter
- `verses.js`: the Sanskrit verses and their meanings. The transliteration is worked out by `speak.js`, which also reads verses aloud with the device's voice
- `steps.js`, `sanskrit.js`: the one-at-a-time sections and the verse for each item
- `pictures.js`: photographs and paintings on Wikimedia Commons, with credits
- `face.js`: the drawn face that shows head, eye and neck movements and the nine rasas
- `clips.js`, `clips/`: short AI-made scenes, labelled as such on the page
- `library3.js`: chapters added later, each kept in one piece with its verses and quiz
- `mudras.js`: finger positions for the 28 mudras
- `taal.html`: the practice page
- `taals.js`: thekas, claps and khali for each taal
- `padhants.js`, `padhants/`: recorded padhants that can lead a taal (Raas Taal has 8, Dhamaar 7, Pancham Sawari 7), with their tempo and length
- `sound.js`: synthesised tabla, ghungroo and click, the beat clock, and the pitch-true stretching that keeps a recording on the beat at any tempo
- `hand.js`: the posable 3D hand
- `stage.js`: the clap, khali and count animation
- `hands.js`: hand models from `@webxr-input-profiles/assets` (MIT, © 2019 Amazon)

Thekas follow common Hindustani teaching and can vary by gharana. If your teacher does something differently, follow your teacher.
