# Kathak and Bharatanatyam practice

A practice site for students of Kathak and Bharatanatyam, alone or in a class: https://kathak.samsej.com/

The two dances never mix. `Dance` in `bar.js` says which one the page shows: the dance of the class for its students and gurus, the own choice in the bar for everyone else. The site has three parts, the same for everyone: Taal, Syllabus with exams, Library. Four groups use the site, and `Gate.tier()` in `gate.js` tells them apart: visitors, individuals with an account, students of a class, teachers.

- A practice metronome for 20 Hindustani taals, with photo-real hands that show the clap, khali and finger count on every beat.
- A library of 79 chapters in 11 sections: foundations, ancient texts, the classical dances of India, nritta, nritya and natya, abhinaya, hasta mudras, anga bheda, rasa, the Kathak gharanas, nayak and nayika, and the ten pranas of taal. Beside them stands "Kathak in Practice" with 11 more chapters. Chapters have verses with transliteration, meaning and a Listen button, pictures, slides, tables and videos, and each section has a quiz.

Plain HTML and JavaScript with no build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

- `index.html`: the home page (`#home`), the library in six steps (`#library`, or one step: `#library--feeling`; the steps are `SHELVES` in `bar.js`), a landing page for each section (`#nayika`), its quiz (`#nayika--knowledge-check`) and the chapters (`#nayika--ashtanayika`, with one slide open: `#nayika--ashtanayika--khandita`). A chapter has the menu on the left and the lesson on the right. Below 840 px the menu opens from the round button
- `theme.css`: **every colour of the site**, named and explained. Change a value there and both pages, search and the page reader follow. Two copies the browser needs before the page opens stay outside it: `theme-color` in both pages and the two colours in `manifest.webmanifest` (use the value of `--bg`)
- `course.js`: **the examination syllabus**, seven levels, line by line, with links, exam questions and definitions. The format is explained at its top. `index.html` draws it at `#syllabus`
- `topics1.js` to `topics4.js`: the chapters that the syllabus asks for and the library does not have (notation and terms, lives, stories and song, dance and society). Same text format as `hub1.js`; the written taals and layakaris in `topics1.js` are made from `taals.js`
- `hub1.js`, `hub2.js`, `hub3.js`: **the chapters as they are shown**, in the order of the syllabus. The small text format is explained at the top of `hub1.js`
- `hub.js`: turns that text into `LIBRARY`, and leads older addresses to the chapter that took their place (`HUB.find`)
- `img/cover-*.webp`: the picture of each section. `img/nayika-*.webp`, `img/rasa-*.webp`: the slides of the eight nayikas and nine rasas; `img/kind-*`, `mood-*`, `sattvika-*`, `order-*`: the kinds of nayika, the passing moods, the involuntary signs and the pieces of a recital (`OWN` in `index.html`). All were made with AI for this site
- `library1.js`, `library2.js`: the earlier chapters. They are no longer shown themselves. `hub.js` takes their videos, quiz questions and sources (`old:` in the hub files)
- `questions.js`: every question of the quizzes and the exam practice, by chapter and in three grades; `asks.js` makes the sets
- `videos.js`: YouTube videos for each chapter. To add one, copy a line and change the video id, title, credit, length and note
- `syllabus1.js`, `syllabus2.js`, `syllabus3.js`: the words for the slides of `steps.js` (how, what for, in Kathak) and longer passages that a hub chapter calls in with `~items`, `~html`, `~def`
- `more.js`: recaps, called in with `~recap`, and older text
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
- `tabla.wav`: seven recorded tabla strokes in one file, made by `tools/tabla_strokes.py` (CC0, see THIRD_PARTY.md). After a change raise its `?v=` in taal.html
- `sound.js`: the tabla from those strokes, synthesised ghungroo and click, the beat clock, and the pitch-true stretching that keeps a recording on the beat at any tempo
- `listen.js`, `listen-net.js`, `rehearse.js`: Rehearse with the mic. `listen.js` finds each spoken syllable in the microphone sound, on the same clock as the beats, and names its first sound and vowel with a small trained network (`listen-net.js`, fetched only when the button is pressed). `rehearse.js` turns the bols of a taal or a nrutya into expected syllables, pairs them with what was heard, marks the boxes and works out the score. The voice stays in the page's memory, so the student can hear it back, and is never saved or sent
- `gate.js`: **who may open what**. A visitor has every taal with its theka, but no nrutya (`padhant()`), and `CHAPTERS_OPEN` chapters; the sentence `NOTE` says so. `SUBSCRIPTION = true` will hold back everyone without a paid plan, except students of a class. For a student `scope()` works out what belongs to the own level and all before it, from the lines of `course.js`; the batch says whether the rest is open with a word of guidance, closed, or plainly open. Everything else shows an invitation to sign in. It guides visitors only: the files of the site are public
- `log.js`: the student's history (recitations, practice, chapters, quizzes, videos, verses), kept in the browser, and the page My progress (`index.html#progress`) with its export and clear buttons
- `tools/letter-*.html`: the two emails, to paste into Supabase (Authentication, Emails); subjects “Confirm your email for Kathak practice” and “Choose a new password for Kathak practice”
- `move.js`: the earlier addresses (GitHub Pages, pages.dev) lead to kathak.samsej.com and hand over the browser's history once
- `account.html`, `account.js`, `cloud.js`, `tools/accounts.sql`, `privacy.html`, `plain.css`: accounts. `cloud.js` copies the log and the library marks to and from Supabase for a signed-in student; `accounts.sql` makes the tables and the rules about who may read what. The address and key in `cloud.js` are public by design. Switched off on github.io, where passwords are not allowed. `_headers` is read by Cloudflare Pages
- `bar.js`: the bar at the top and the whole footer of every page, written only here. `top.css` is their look, `me.js` the student's picture and its menu. These, like `theme.css`, have no version number: one change shows everywhere
- `admin.js`: the page `#admin`, where teachers confirm, correct and add questions. Their changes live in the database (`tools/accounts.sql`, table `content`), and `asks.js` lays them over `questions.js`. A `*` behind the grade in `questions.js` marks an answer that waits for a teacher
- `class.js`, `tools/class.sql`: classes. The page `#class`: for a guru and the teachers the overview, students in batches (level, how far they may look, what they practise), lessons and register, messages, fees, report cards and settings; for a student what to do, messages, lessons, report cards. “See the site as they do” shows a teacher the site as a batch sees it (`Who.as()` in `bar.js`). For each batch the teachers can change what the three parts hold; the differences from the level travel in the batch's plan (`Gate.tuned`). `class.sql` (run after `accounts.sql`) makes the tables and decides who may see what. A student joins with a personal link, `account.html#join=...`, and shares practice from that day on. The class's logo and name take the place at the top left (`bar.js`)
- `video.js`: the tab Videos of a class. A student records or chooses a video and sends it; a teacher marks moments in it, with a ring on the picture, and sends an answer. The files lie in a private store of Supabase; tables, rights and limits are in `tools/class.sql`
- `live.js`, `functions/api/turn.js`: the live class. Picture and sound go straight between the guru's device and each student's (WebRTC); students do not see each other. The two devices find each other through the `live_` functions of `tools/class.sql`. The function is run by Cloudflare Pages and names a relay for networks that allow no direct way, once its two secrets are set
- `coach.js`, `coach/`: practice with AI. The teacher holds a pose or mudra before the camera once; the student's device compares the student with it and says what to change. `coach/` holds Google's MediaPipe (0.10.21, Apache License 2.0) and its two models. Do not take a newer version unread: from some version on it reports its use to Google, which the privacy page rules out
- `shelf.js`, `voice.js`: the documents and videos a teacher shares with batches and classes, and spoken messages. The files lie in the private store `class-files`; the page Teaching (Learning for a student) in `class.js` leads to them and to everything else that is taught
- `today.js`: the first page of a student of a class: next lesson, what to practise now, the question of the day, news from the teacher, the own level
- `bharata.js`: Bharatanatyam on the taal page and in the syllabus: the talas with their jatis, claps, finger counts and waves, and the seven levels of the Bharatanatyam examinations. `bharata2.js`: its library sections (addresses begin with `bn-`), its questions, and what is taken out of the sections that both dances share. Loaded only when the page shows Bharatanatyam. The list `KATHAK` in `hub.js` names the sections that only Kathak has. A third dance would be a line in `DANCES` in `bar.js` and two such files
- `guide.js`, `tools/guide.sql`: the page `#guide`, for the super admin only. Its text is kept in the database and is not in this repository
- `hand.js`: the posable 3D hand, for the gestures in the library
- `stage.js`: the clap, khali and count on the taal page, drawn from twelve photo-real cut-outs `img/taalhand-*.webp`: the left palm, the open right hand palm down, and palm up (open, ready, or the thumb on one finger). To count, the open hand turns so that one finger lands on the marked spot of the left palm. To turn the palm over, four photos of the hand on the way (`turn-1` to `turn-4`) follow each other, one at a time. The counting finger is gold (`GOLD`, and `BENT` for khali). `AT` says where each cut-out lies, so new pictures need new numbers there. The list of files, with their `?v=`, is `HANDS` in `taal.html`
- `foot.js`: the two feet for tatkar, drawn from six photo-real pictures `img/feet-*.webp` (front and behind; flat, on the heel, lifted). Each shows the left foot of the picture, the other is its mirror image. `AT` holds the heights at which the pictures are matched, so new pictures need new numbers there. The list of files, with their `?v=`, is `FEET` in `taal.html`
- `hands.js`: the skin of the two hands from the MakeHuman base mesh in MPFB2 (CC0), fitted to the joints of the hands in `@webxr-input-profiles/assets` (MIT, © 2019 Amazon)

- `read.js`: the Read page button. Pressed again it pauses, and once more it goes on from the same sentence; only the cross ends the reading. It reads a lesson from the page itself (new chapters need nothing), family trees are left out. On the taal page `pageStory()` in `taal.html` says what is being shown. It uses the voices of the device: an Indian English one if there is one, and the verse voice of `speak.js` for Sanskrit and bols
- `app.js`, `sw.js`, `manifest.webmanifest`, `img/icon-*.png`: the site as an installed app. `sw.js` saves the pages and every script they name, so it needs no list to keep up; `theme.css` is asked for afresh at every visit; a changed page is noticed and saved the next time the site opens with internet. In the installed app `app.js` also saves the padhants (about 15 MB). Saved recordings are never fetched again: if an mp3 changes, give it a new name, or raise the number in `AUDIO` in `sw.js`

## Adding a padhant

1. `python3 tools/prepare_padhant.py look "Aamad.m4a" --beats 14` prints the tempo, how strongly the music repeats at each cycle length, and the loudness of every beat. The cycle length must match the taal. The voice normally starts on a sam and lands on a sam.
2. `python3 tools/prepare_padhant.py make "Aamad.m4a" --beats 14 --bpm 85 --sam 10.587 --cycles 4 --out padhants/dhamaar-aamad.mp3` writes the mp3. `--sam` is the time of the first sam in seconds. `--cycles` counts the landing cycle too.
3. Add a line to `padhants.js` under the taal's id.
4. To show the recited bols, add them to `notation.js` under the same id. Without that the page shows the theka. The format is explained at the top of the file.
5. Raise the `?v=` number of each changed script in `taal.html`, and listen to check that beat 1 falls on sam.

Each mp3 starts with a short pulse, and sam comes exactly one second after it. The page looks for the pulse because browsers add different delays when they decode a file. The beat in the mp3 is exactly 60 / bpm seconds, so at the recorded tempo the page plays it untouched.

Thekas follow common Hindustani teaching and can vary by gharana. If your teacher does something differently, follow your teacher.
