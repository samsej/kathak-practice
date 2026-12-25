# Kathak practice

A practice site for Kathak students: https://samsej.github.io/kathak-practice/

- A practice metronome for 16 Hindustani taals, with photo-real hands that show the clap, khali and finger count on every beat.
- A library of 48 chapters on Kathak in 10 sections. Chapters have verses with transliteration, meaning and a Listen button, pictures, videos, step-by-step explanations, a quiz and a progress section.

Plain HTML and JavaScript with no build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

- `index.html`: the home page (`#home`), the library (`#library`), a page for each section (`#nayika`) and the chapters (`#nayika--ashtanayika`, with one slide open: `#nayika--ashtanayika--khandita`). Every chapter uses the same slides: its set of items if it has one, its sections (`LAYOUT.parts` in `syllabus1.js` makes one slide for each `<h2>`), and the lesson. Chapters with a set of items show them first
- `img/cover-*.webp`: the picture of each section. `img/nayika-*.webp`, `img/rasa-*.webp`: the slides of the eight nayikas and nine rasas; `img/kind-*`, `mood-*`, `sattvika-*`, `order-*`: the kinds of nayika, the passing moods, the involuntary signs and the pieces of a recital (`OWN` in `index.html`). All were made with AI for this site
- `library1.js`, `library2.js`: the chapters
- `quizzes.js`: three questions for each chapter
- `videos.js`: YouTube videos for each chapter. To add one, copy a line and change the video id, title, credit, length and note
- `syllabus1.js`, `syllabus2.js`, `syllabus3.js`: what each library page shows, in the order a dance syllabus teaches it: the Kathak term, a definition, the verse, every item with how to do it, what it is for and where Kathak uses it, a table, and what to remember. The format is at the top of `syllabus1.js`. The text here takes the place of `body` in the library files and `html` in `more.js`
- `more.js`: the recap for each chapter, and older text used only where the syllabus files give none
- `verses.js`: the Sanskrit verses and their meanings. The transliteration is worked out by `speak.js`, which also reads verses aloud with the device's voice
- `steps.js`, `sanskrit.js`: the items of a page (head movements, turns, heroines) and the verse for each
- `pictures.js`: photographs and paintings on Wikimedia Commons, with credits
- `face.js`: the drawn face that shows head, eye, brow and neck movements
- `clips.js`, `clips/`: short AI-made scenes, labelled as such on the page
- `reading1.js`, `reading2.js`, `reading3.js`: the lesson "Read in depth" of each chapter, one slide for each heading, by chapter id (one paragraph a line, `# ` starts a heading, `*word*` is italic)
- `library3.js`: chapters added later, each kept in one piece with its verses and quiz
- `mudras.js`: finger positions for the 28 mudras
- `taal.html`: the practice page
- `taals.js`: thekas, claps and khali for each taal
- `padhants.js`, `padhants/`: recorded padhants that can lead a taal, shown on the page as Nrutya (Raas Taal has 8, Dhamaar 7, Pancham Sawari 7), with their tempo and length
- `notation.js`: the recited bols of a padhant, avartan by avartan, in Bhatkhande notation
- `tools/prepare_padhant.py`: finds the beat in a new recording and makes the mp3 the site needs
- Theka speeds and tatkar: `parts()` in `sound.js` says which bols or steps fall inside a beat at 0.5, 1, 2, 3 or 4 a beat. The sound, the boxes and the feet all read it. The steps of each taal are set in `tatkar()` in `taals.js`
- `find.js`: the search and contents panel used by both pages. It reads the library, taal and padhant files itself, so new chapters and recordings are found without extra work. When a content file changes, raise the `?v=` on `find.js` in both pages too. Links it uses: `#section--chapter--item` in the library, `taal.html#taal` and `taal.html#taal--padhant`
- `sound.js`: synthesised tabla, ghungroo and click, the beat clock, and the pitch-true stretching that keeps a recording on the beat at any tempo
- `hand.js`: the posable 3D hand, for the gestures in the library
- `stage.js`: the clap, khali and count on the taal page, drawn from twelve photo-real cut-outs `img/taalhand-*.webp`: the left palm, the open right hand palm down, and palm up (open, ready, or the thumb on one finger). To count, the open hand turns so that one finger lands on the marked spot of the left palm. To turn the palm over, four photos of the hand on the way (`turn-1` to `turn-4`) follow each other, one at a time. The counting finger is gold (`GOLD`, and `BENT` for khali). `AT` says where each cut-out lies, so new pictures need new numbers there. The list of files, with their `?v=`, is `HANDS` in `taal.html`
- `foot.js`: the two feet for tatkar, drawn from six photo-real pictures `img/feet-*.webp` (front and behind; flat, on the heel, lifted). Each shows the left foot of the picture, the other is its mirror image. `AT` holds the heights at which the pictures are matched, so new pictures need new numbers there. The list of files, with their `?v=`, is `FEET` in `taal.html`
- `hands.js`: the skin of the two hands from the MakeHuman base mesh in MPFB2 (CC0), fitted to the joints of the hands in `@webxr-input-profiles/assets` (MIT, © 2019 Amazon)

- `read.js`: the Read page button. It reads a lesson from the page itself (new chapters need nothing), family trees are left out. On the taal page `pageStory()` in `taal.html` says what is being shown. It uses the voices of the device: an Indian English one if there is one, and the verse voice of `speak.js` for Sanskrit and bols
- `app.js`, `sw.js`, `manifest.webmanifest`, `img/icon-*.png`: the site as an installed app. `sw.js` saves both pages and every script they name, so it needs no list to keep up; a changed page is noticed and saved the next time the site opens with internet. In the installed app `app.js` also saves the padhants (about 15 MB). Saved recordings are never fetched again: if an mp3 changes, give it a new name, or raise the number in `AUDIO` in `sw.js`

## Adding a padhant

1. `python3 tools/prepare_padhant.py look "Aamad.m4a" --beats 14` prints the tempo, how strongly the music repeats at each cycle length, and the loudness of every beat. The cycle length must match the taal. The voice normally starts on a sam and lands on a sam.
2. `python3 tools/prepare_padhant.py make "Aamad.m4a" --beats 14 --bpm 85 --sam 10.587 --cycles 4 --out padhants/dhamaar-aamad.mp3` writes the mp3. `--sam` is the time of the first sam in seconds. `--cycles` counts the landing cycle too.
3. Add a line to `padhants.js` under the taal's id.
4. To show the recited bols, add them to `notation.js` under the same id. Without that the page shows the theka. The format is explained at the top of the file.
5. Raise the `?v=` number of each changed script in `taal.html`, and listen to check that beat 1 falls on sam.

Each mp3 starts with a short pulse, and sam comes exactly one second after it. The page looks for the pulse because browsers add different delays when they decode a file. The beat in the mp3 is exactly 60 / bpm seconds, so at the recorded tempo the page plays it untouched.

Thekas follow common Hindustani teaching and can vary by gharana. If your teacher does something differently, follow your teacher.
