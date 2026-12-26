// Topics the examination syllabus asks for and the library does not have, 1 of 4: writing taal, laya and terms.
// They are shown under Syllabus (course.js), not in the library. Same text format as hub1.js; src: where facts were checked.
{
const S = (id, name, hi, blurb, cover) => { HUB.section(id, 'syllabus', name, hi, blurb); Object.assign(HUB.list.at(-1), {course:true, cover}); };
const C = (...a) => HUB.chapter(...a);

S('padhati', 'Rhythm, Notation and Terms', 'ताल, लिपि और परिभाषा', 'How to write a taal, how to fit bols into any laya, and the terms that the examinations ask you to define.', 'tabla-hands');

C('taal-lipi', 'Taal Lipi: the Notation System', 'ताल लिपि', 'The signs with which a taal is written, in both systems.', `
**Taal lipi** is the way to write a taal on paper. *Lipi* means script. With a few signs you can show where the claps fall, how long each bol lasts and where the cycle ends, so that another dancer can read your composition without hearing it.
~pic palm-leaves | For centuries compositions were learned by heart. Written signs came late.
# Why We Write Taal
- You can **remember** a long composition.
- You can **check** that a tihai really lands on sam.
- Two students in two cities can learn the **same** piece.
- In the examination you must show the taal, and not only speak it.
# Two Systems
Two musicians gave Hindustani music its written signs, each in his own way.
- **Pt. Vishnu Narayan Bhatkhande** (1860 to 1936) made the simpler system. Most books today use it, and so does this site.
- **Pt. Vishnu Digambar Paluskar** (1872 to 1931) founded the Gandharva Mahavidyalaya in Lahore in 1901. His system gives a sign to the length of every single bol.
Learn one well. Ask your teacher which one your centre expects, and never mix the two in one answer.
# The Signs Compared
| What | Bhatkhande | Paluskar |
| Sam | X | 1 |
| Khali | 0 | + |
| Other claps | 2, 3, 4, the number of the clap | the number of the beat on which the clap falls |
| Vibhag | an upright line between the groups | no line in the older books |
| More than one bol in a beat | an arc under the bols of that beat | a sign under each bol for its length |
| A bol that is held | ऽ, or a dash | ऽ, or a dash |
# The Arc
The **arc** under the bols is the sign you will use most. Everything above one arc is spoken in **one matra**.
~html taal-arc
# How to Write a Taal, Step by Step
- Write the **name** of the taal, and then its **matras, vibhags, tali and khali**.
- Number the matras in one row.
- Write one bol under each number.
- Draw an upright line after each vibhag.
- Put **X**, **0** and the clap numbers below the first beat of each vibhag.
- Close with the sam of the next cycle, so that the reader sees where it comes home.
> X is sam, 0 is khali, a number is a clap, and one arc is one matra.
`, {src:[['Gandharv Kendra on taal notation','https://sites.google.com/view/gandharvshastra/TheoryofMusic/TaalShastra/taal-notation-system']]});

C('taal-likhit', 'Taals on Paper', 'लिखित ताल', 'The taals of the first examinations, in barabar and dugun, with their signs.', `
Here are the taals that the first levels ask you to write. Each one is shown twice: in **barabar**, one bol to a beat, and in **dugun**, two bols to a beat. In dugun the whole theka passes **twice** in one cycle.
# Teentaal
~html likhit-teentaal
# Dadra
~html likhit-dadra
# Keherwa
~html likhit-kaharwa
# Jhaptaal
~html likhit-jhaptaal
# Ektaal
~html likhit-ektaal
# Rupak
~html likhit-rupak
# How to Check Your Dugun
- Count the arcs. There must be as many as there are matras.
- Each arc must hold **two** bols. A bol such as *tirakita* counts as one, because it fills one matra in barabar.
- In a taal with an even number of matras, the second theka starts exactly in the middle. In Rupak, with 7, it starts halfway through beat 4.
- The claps do not move. Only the bols go faster.
# Try It
Cover the dugun of Jhaptaal and write it yourself. Then look. Did you put *dhi na* under the first arc, and the second *dhi na dhi dhi na* from beat 6 onward? You can hear every one of these on the [taal practice page](taal.html), with the speed set to dugun.
> The hand keeps the same claps. The bols pass twice.
`);

C('gat-palta-baant', 'Gat Palta, Baant and Toda', 'गत पलटा, बाँट और तोड़ा', 'Four short definitions for the first examination.', `
These words come up in the very first papers. Learn each one as a sentence you can say, and then as something you can show.
~slides The terms, one by one
@ gat-nikas | Gat Nikas | गत निकास | coming out with a gait | order-gat
**Gat** is a way of moving, and **nikas** is coming out. The dancer takes a pose, walks forward with a stylised gait and shows one image, such as a veil, a flute or a pot.
**Remember:** one image, no story.
@ gat-palta | Gat Palta | गत पलटा | the turn that changes the image | kathak-spin
**Palta** is a turn. With a quick turn the dancer leaves one gat, or one character, and begins the next. Radha turns, and Krishna stands there.
**Remember:** the palta is the doorway between two images.
@ baant | Baant | बाँट | sharing out the bols | feet-front-flat
**Baant** means division. The bols of one phrase of tatkar are divided and arranged again in new orders, while the taal stays the same. Nothing new is added. The same few bols keep changing places.
**Example:** from *ta thei thei tat* come *thei tat ta thei* and *tat ta thei thei*.
@ toda | Toda | तोड़ा | a composition of dance bols | order-tukra
A **toda** is a composition made of dance bols such as *ta thei tat* and *tigdha digdig thei*. It is usually longer than a tukda and ends with a tihai on sam.
@ tatkar | Tatkar | तत्कार | footwork | feet-back-flat
**Tatkar** is the basic footwork of Kathak, danced on the bols *ta thei thei tat, aa thei thei tat*. It keeps the taal in the feet.
~end
# Gat Nikas, Gat Palta, Gat Bhav
| Term | What is shown | Story? |
| Gat nikas | one image and a walk | no |
| Gat palta | the turn from one image to the next | no |
| Gat bhav | a whole tale, one dancer in every role | yes |
# In Kathak
Baant is where a young dancer first begins to compose. Take four bols and see how many orders you can find. Then dance your favourite ones in a row and close with a tihai. Read more in [Nritta: the Pieces](#more--nritta-pieces) and [Nritya: the Pieces](#more--story-pieces).
> Nikas shows one image, palta changes it, and baant rearranges the feet.
`);

C('anga-pratyanga-upanga', 'Anga, Pratyanga and Upanga', 'अंग, प्रत्यंग और उपांग', 'The three groups into which the books divide the body.', `
The old books divide the dancing body into three groups: the **major limbs**, the **joining limbs** and the **small parts**, most of them in the face. When you know the groups, a movement stops being "move your arm" and becomes something you can name.
~pic all-dances | Every classical style builds on the same three groups.
~slides The three groups
@ anga | Anga | अंग | the major limbs | dance-kathak
The six angas are the **head, hands, chest, sides, waist and feet**.
**In Kathak:** the anga carry the line of a tukda. If they are untidy, no fine detail will save it.
@ pratyanga | Pratyanga | प्रत्यंग | the limbs that join | kathak-spin
The six pratyangas are the **shoulders, arms, back, belly, thighs and shanks**. Some teachers add the wrists, elbows, knees and neck.
**In Kathak:** they carry a movement from the centre of the body out to the hand.
@ upanga | Upanga | उपांग | the small parts | close-face
The upangas are the parts of the face: **eyes, eyebrows, eyelids, pupils, nose, cheeks, lips, teeth, tongue, jaw and chin**. The Abhinaya Darpana also names small parts lower down, such as the heels, ankles, fingers and toes.
**In Kathak:** abhinaya lives here. A seated thumri is danced almost wholly with the upangas.
~end
# The Three Compared
| Group | Size | Work |
| Anga | large | makes the shape |
| Pratyanga | middle | joins the parts and lets movement flow |
| Upanga | small | makes the feeling visible |
# The Books Differ
The Natyashastra speaks of anga and upanga. The Abhinaya Darpana adds pratyanga and gives longer lists. If your book has one name more or less than this page, give the list of your book and say which text it follows.
# Try It
Dance the same small tukda three times. Think only of the angas the first time, only of the pratyangas the second, and only of the face the third. Which one had you been forgetting?
> Anga makes the shape, pratyanga joins it, and upanga makes it speak.
`);

C('layakari-teentaal', 'Teentaal in Five Layakaris', 'तीनताल की लयकारी', 'Aadhi, pauni, kuadi, aadi and biadi, written out beat by beat.', `
**Layakari** is fitting the bols into a different speed while the taal stays the same. Dugun and chaugun are easy, because each beat simply holds two or four bols. In the five layakaris on this page the bols and the beats do not meet every time. That is what makes them difficult, and exciting.
~pic tabla-hands | The tabla keeps the plain theka while the dancer plays against it.
# The Five at a Glance
| Layakari | Speed | Meaning | One theka of Teentaal takes |
| Aadhi | ½ | 1 bol in 2 beats | 32 beats |
| Pauni | ¾ | 3 bols in 4 beats | 21⅓ beats |
| Kuadi | 1¼ | 5 bols in 4 beats | 12⅘ beats |
| Aadi | 1½ | 3 bols in 2 beats | 10⅔ beats |
| Biadi | 1¾ | 7 bols in 4 beats | 9⅐ beats |
# The Method
Every layakari is written in the same three steps.
- Write the speed as a fraction. Aadi is **3/2**.
- Divide each **beat** into as many small parts as the **upper** number. In aadi each beat has 3 parts.
- Give each **bol** as many parts as the **lower** number. In aadi each bol lasts 2 parts, so it is written with one avagraha: धाऽ.
To end on sam, count back. In aadi the theka takes 10⅔ beats, so it starts after 5⅓ beats have passed. The dots below are that waiting time.
# Aadhi, Half Speed
Each bol lasts two whole beats. One theka fills **two cycles**.
~html laya-aadhi
# Pauni, Three Quarters
Each beat has 3 parts, and each bol takes 4 of them.
~html laya-pauni
# Kuadi, One and a Quarter
Each beat has 5 parts, and each bol takes 4 of them.
~html laya-kuadi
# Aadi, One and a Half
Each beat has 3 parts, and each bol takes 2 of them.
~html laya-aadi
# Biadi, One and Three Quarters
Each beat has 7 parts, and each bol takes 4 of them.
~html laya-biadi
# Please Note
These are the values printed in the examination syllabus. Some gharanas use the words kuadi and biadi for other speeds, so tell your examiner the fraction as well as the name.
# Try It
Clap a slow beat and say *ta ki ta* on each one. Now stress only every second syllable: **ta** ki **ta** ta **ki** ta. The stressed syllables are aadi laya. You are saying three bols in two beats.
> Upper number: parts in a beat. Lower number: parts in a bol.
`);

C('visharad-terms', 'Terms for Visharad', 'विशारद की परिभाषाएँ', 'Tipalli, farmaishi, laag-daant, anulom and the others, one at a time.', `
These are the special terms of the Visharad papers. Some describe how a composition is built, and some describe how the body moves.
~pic kathak-spin | Behind one turn stand several of these words: bhramari, laya and sam.
# How a Composition Is Built
~slides Compositions
@ tipalli | Tipalli | तिपल्ली | three sections, three speeds | order-tukra
A composition in three parts, or **pallas**. Each part moves in a faster laya than the one before, for example barabar, then aadi, then dugun. The words may be the same in all three or different in each.
**Listen for:** the taal does not hurry. Only the bols do.
@ kavitta | Kavitta | कवित्त | a poem set to taal | nayika-poet
A poem, often about Krishna or Shiva, recited in taal together with dance and drum bols. The hands show the meaning while the feet keep the rhythm. It ends with a tihai.
@ farmaishi | Farmaishi Paran | फ़रमाइशी परन | a piece danced by request | tabla-hands
*Farmaish* is a request. The piece is a **chakkardar**: it is danced three times. In the first round the **first** *dha* of the tihai falls on sam, in the second round the **second** *dha*, and in the third round the **third** *dha*. Listeners asked for it again and again, and so it got its name.
@ kamali | Kamali Chakkardar | कमाली चक्करदार | the wonder | order-ladi
A still more difficult relative. Each tihai ends in three *dha*, which makes 27 in all. The 1st, the 14th and the 27th fall on sam.
@ bedam | Bedam Tihaai | बेदम तिहाई | no breath between | feet-front-heel
*Dam* is breath. In a bedam tihaai the phrase is said three times with **no pause**. When there is a rest between the phrases, it is a **damdar** tihaai.
@ parmelu | Parmelu | परमेलु | a mixture | order-aamad
A composition that mixes the bols of different sources: dance, tabla, pakhawaj, and sometimes sounds of nature such as birds. The old name *pramelu* is linked with the idea of a meeting.
~end
# How the Body Moves
~slides Movement
@ tribhanga | Tribhanga | त्रिभंग | three bends | aharya-krishna
The body bends at three places, the **neck, the waist and the knee**, each against the other. It is the pose of Krishna with the flute.
@ sudhanga | Sudhanga | सुढंग | dance in good form | dance-kathak
Pure dance in good form: correct, clear and beautiful, with the anga in their right places. The word appears in the raas poetry of Braj, next to *laag-daant*.
@ laag-daant | Laag-Daant | लाग-डाँट | reaching and checking | style-arabhati
In the dance words of Braj, *laag* is a light springing or reaching movement, and *daant* is the sudden check that stops it. In everyday Hindi the pair means rivalry, and some teachers use it for a friendly contest of dancer and drummer.
@ anulom | Anulom | अनुलोम | with the grain | feet-front-flat
Going in the natural order. In layakari it means moving from slow to fast: barabar, dugun, tigun, chaugun.
@ pratilom | Pratilom | प्रतिलोम | against the grain | feet-back-flat
The same road backwards: chaugun, tigun, dugun, barabar. Anulom and pratilom together make a fine test of steady laya.
@ bhramari | Bhramari | भ्रमरी | turning | rasa-adbhuta
A turn around the body's own line. Kathak says **chakkar**. The Abhinaya Darpana gives [seven kinds](#anga--bhramari-bheda).
@ nyas-vinyas | Nyas-Vinyas | न्यास-विन्यास | placing and arranging | order-thaat
*Nyas* is placing the foot or hand in its position. *Vinyas* is arranging such placements in a flowing order. Together they mean that each movement starts and ends in a planned place.
~end
# Ask Your Teacher
For **sudhanga, laag-daant, anulom, pratilom** and **nyas-vinyas** teachers and books do not all give the same definition. The meanings here are the common ones. Write the definition of your own guru in the examination.
# Try It
Take any tihai you know. Say it bedam. Then add one beat of silence after each phrase and say it damdar. On which beat must you start now?
> Tipalli changes speed, farmaishi changes which dha meets sam, and bedam takes no breath.
`, {src:[['Tabbhi Bola, definitions','https://www.tabbhibola.com/vyakhya']]});

C('laya-taal-udgam', 'The Origin of Laya and Taal', 'लय और ताल का उद्गम', 'Where rhythm comes from, and what it does for Kathak.', `
Before there was music there was **laya**. The heart beats, the breath comes and goes, day follows night, and the tide returns. Laya is this even movement. When people began to measure it, count it and give it a shape, **taal** was born.
~pic tandava-ananda | In tradition the first rhythm is the sound of Shiva's drum.
# The Traditional Account
- The syllables of rhythm are said to come from Shiva's **damaru**.
- A popular saying takes **ta** from tandava and **la** from lasya. So taal joins Shiva and Parvati, strength and grace.
- Another tradition says that the gods used the *mridang* to accompany Shiva's dance, and that Ganesha played it.
The scholars derive the word from the root *tal*, a base or foundation: that on which song, playing and dance stand.
# From Verse to Cycle
- **The Vedas:** verses were chanted in fixed metres with short and long syllables. A priest marked them with the hand.
- **The Natyashastra** gives a full system of taal, with sounded and silent movements of the hand and three layas: druta, madhya and vilambita.
- **The Sangita Ratnakara**, 13th century, lists 120 **deshi** taals, the taals of the regions.
- **Later centuries:** the drum itself began to carry the taal with a fixed pattern of strokes, the **theka**. The pakhawaj did so for dhrupad, and the tabla for khyal, thumri and Kathak.
# Laya and Taal Are Not the Same
| Laya | Taal |
| the even flow | the measured cycle |
| exists in nature | made by people |
| can be slow, medium or fast | has a fixed number of matras |
| has no beginning | begins and ends on sam |
# Why They Matter in Kathak
- **Tatkar** makes the taal audible in the feet.
- **Sam** gives every composition its aim. A tukda, a paran and a tihai all travel towards it.
- **Layakari** lets a dancer show intelligence as well as speed.
- **Padhant** proves that the dancer knows the taal and has not only learned steps.
- **The talk with the tabla** is possible only because both keep the same count.
- **Abhinaya** needs laya too. A sad line in fast laya loses its sadness.
# Try It
Sit quietly and feel your pulse. Clap with it for a minute. That is laya. Now stress every fourth clap and give one silent wave in each sixteen. You have just made a taal.
> Laya flows, taal measures, and Kathak lives between two sams.
`);

C('rare-taals', 'The Rarer Taals', 'अप्रचलित ताल', 'Gaj-jhampa, Choti Sawari, Shikhar and Matta, with their signs.', `
The Visharad papers ask for taals you will seldom hear in a concert. They have uneven groups or many claps, and a tihai that works in Teentaal will not fit here. Learn to clap each one before you learn a single composition in it.
~pic guru-student | Clap first. The bols come afterwards.
# Gaj-Jhampa, 15 Matras
*Gaja* is the elephant. The groups are 4 + 4 + 3 + 4, and the short third group gives the cycle its swaying step.
~html likhit-gajjhampa
# Choti Sawari, 15 Matras
The "small sawari" also has 15 matras. Here it is in groups of 4 + 4 + 4 + 3, with a clap on each group and no khali.
~html likhit-choti-sawari
# Shikhar, 17 Matras
*Shikhar* is a mountain peak. Seventeen is a prime number, so nothing divides it evenly.
~html likhit-shikhar
Some books group the same bols as 6 + 6 + 2 + 3, with a khali on beat 7.
# Matta, 18 Matras
*Matta* is one who is drunk with joy. It has nine vibhags of two matras, six claps and three khalis, on beats **3, 9 and 17**.
~html likhit-matta
# Compared With the Others
| Taal | Matras | Vibhags | Tali | Khali |
| Raas | 13 | 4 + 3 + 2 + 4 | 1, 5, 7, 11 | 3, 9 |
| Dhamaar | 14 | 5 + 2 + 3 + 4 | 1, 6, 11 | 8 |
| Gaj-jhampa | 15 | 4 + 4 + 3 + 4 | 1, 5, 12 | 9 |
| Pancham Sawari | 15 | 3 + 2 + 2 + 2 + 2 + 4 | 1, 4, 8, 12 | 6, 10 |
| Choti Sawari | 15 | 4 + 4 + 4 + 3 | 1, 5, 9, 13 | none |
| Shikhar | 17 | 4 + 4 + 3 + 2 + 4 | 1, 5, 9, 12, 14 | none |
| Matta | 18 | nine groups of 2 | 1, 5, 7, 11, 13, 15 | 3, 9, 17 |
# Ask Your Teacher
Rare taals are written in more than one way. The theka of **Choti Sawari** differs most from book to book, so ask your teacher for the one your centre uses.
# Try It
Open each of them on the [taal practice page](taal.html) and keep the claps with the hands you see there. Ten cycles without a mistake, and you are ready for the bols.
> 15 is Gaj-jhampa and both Sawaris, 17 is Shikhar, 18 is Matta.
`, {src:[['DigiTabla, list of taals','https://digitabla.com/reference/tals-and-thekas/extended-list/'],['Tabla Theka, Gaj Jhampa','https://tablatheka.com/2022/07/gaj-jhampa-taal-15-beats.html']]});

HUB.list.at(-1).quiz = [
['Which sign marks khali in Bhatkhande notation?',['X','0','+'],1,'X is sam. The plus sign is Paluskar\'s khali.'],
['What does one arc under the bols mean?',['One vibhag','One matra','One avartan'],1,'All the bols above it are spoken in one matra.'],
['In dugun, how often does the theka pass in one cycle?',['Once','Twice','Four times'],1,'Two bols share each beat.'],
['What does baant do?',['It rearranges the bols of a phrase','It ends a piece','It slows the taal'],0,'Nothing new is added. The same bols change places.'],
['Which of these is an upanga?',['The waist','The eyebrow','The thigh'],1,'The waist is an anga and the thigh a pratyanga.'],
['How many bols go into how many beats in kuadi laya?',['3 in 2','5 in 4','7 in 4'],1,'Kuadi is 1¼.'],
['In aadi laya, how many beats does one theka of Teentaal take?',['8','10⅔','12⅘'],1,'16 divided by 1½.'],
['What is a tihaai without a pause called?',['Damdar','Bedam','Tipalli'],1,'Dam is breath, and bedam is without it.'],
['In a farmaishi piece, which dha meets sam in the second round?',['The first','The second','The third'],1,'First, second, third: one for each round.'],
['How many matras has Shikhar taal?',['15','17','18'],1,'Matta has 18, and Gaj-jhampa has 15.'],
['On which beats are the khalis of Matta?',['3, 9 and 17','4, 9 and 11','5, 11 and 13'],0,'The other six vibhags begin with a clap.'],
['Which text lists 120 deshi taals?',['Sangita Ratnakara','Gita Govinda','Abhinaya Darpana'],0,'Sharngadeva wrote it in the 13th century.'],
['Tribhanga bends the body at the neck, the waist and …',['the elbow','the knee','the wrist'],1,'It is Krishna\'s pose with the flute.']];

// ---------- the written taals: made from taals.js, so that both pages always agree ----------
// the bols of one beat
const cell = (l, arc) => arc ? `<span class="arc">${l.join(' ')}</span>` : l.join(' ');
// one row of the theka: the beat numbers, the bols (n to a beat) and the signs
const rows = (t, n) => {
  const start = t.beats.map((b, i) => t.signs ? +t.signs.split(' ').some(s => +s.split('@')[1] === i + 1) : !i || t.beats[i - 1].v !== b.v), bar = i => i && t.beats[i].v !== t.beats[i - 1].v ? ' class="bar"' : '';
  const at = k => t.beats[k % t.n].bol, cut = t.n > 9 ? Math.ceil(t.vib.length / 2) : t.vib.length, parts = [[0, t.beats.findIndex(b => b.v === cut)], [t.beats.findIndex(b => b.v === cut), t.n]].map(([a, b]) => [a, b < 0 ? t.n : b]).filter(([a, b]) => a >= 0 && b > a);
  return parts.map(([a, b]) => `<div class="wide"><table class="likhit"><tbody><tr>${t.beats.slice(a, b).map((x, i) => `<th${bar(a + i) && i ? ' class="bar"' : ''}>${a + i + 1}</th>`).join('')}</tr>${[1, 0].map(l => `<tr>${t.beats.slice(a, b).map((x, i) => `<td${bar(a + i) && i ? ' class="bar"' : ''}${l ? ' lang="hi"' : ''}>${cell(Array.from({length:n}, (_, k) => at((a + i) * n + k)[l]), n > 1 || x.bol[2].length > 1)}</td>`).join('')}</tr>`).join('')}<tr>${t.beats.slice(a, b).map((x, i) => `<td class="sign${bar(a + i) && i ? ' bar' : ''}">${start[a + i] ? x.mark : ''}</td>`).join('')}</tr></tbody></table></div>`).join('');
};
const facts = t => { const at = f => t.beats.flatMap((b, i) => b.j === 0 && f(b.mark) ? [i + 1] : []), say = l => l.length ? l.join(', ') : 'none'; return `<p><b>Matras:</b> ${t.n}. <b>Vibhags:</b> ${t.vib.length}, of ${t.vib.map(v => v.length).join(' + ')}. <b>Tali:</b> ${say(at(m => m !== '0'))}. <b>Khali:</b> ${say(at(m => m === '0'))}.</p>`; };
window.LIKHIT = {rows, facts, both:t => `${facts(t)}<h3>Barabar</h3>${rows(t, 1)}<h3>Dugun</h3>${rows(t, 2)}`, one:t => facts(t) + rows(t, 1)};
const make = (id, html) => SYLLABUS[id] = {html};
for (const t of TAALS) make('likhit-' + t.id, ['gajjhampa', 'choti-sawari', 'shikhar', 'matta'].includes(t.id) ? LIKHIT.one(t) : LIKHIT.both(t));
make('taal-arc', `<div class="wide"><table class="likhit"><tbody><tr><th>1 bol</th><th>2 bols</th><th>4 bols</th><th>1 bol, held for half</th></tr><tr>${['धा', 'धा धिं', 'ति र कि ट', 'धा ऽ'].map((x, i) => `<td lang="hi">${i ? `<span class="arc">${x}</span>` : x}</td>`).join('')}</tr><tr>${['one matra', 'half a matra each', 'a quarter each', 'half sounded, half held'].map(x => `<td>${x}</td>`).join('')}</tr></tbody></table></div>`);
// the theka of Teentaal at up/low of the speed: every beat has `up` parts and every bol lasts `low` of them, and the last bol ends on sam
const laya = (up, low) => {
  const t = TAALS[0], len = 16 * low / up, cycles = Math.ceil(len / 16), parts = cycles * 16 * up, first = parts - 16 * low, u = Array.from({length:parts}, (_, i) => i < first ? '·' : (i - first) % low ? 'ऽ' : t.beats[(i - first) / low].bol[1]);
  return Array.from({length:cycles * 4}, (_, r) => r).filter(r => (r + 1) * 4 * up > first).map(r => `<tr><th scope="row">${cycles > 1 ? `Cycle ${Math.floor(r / 4) + 1}, beats ` : 'Beats '}${r % 4 * 4 + 1} to ${r % 4 * 4 + 4}</th>${[0, 1, 2, 3].map(b => { const l = u.slice((r * 4 + b) * up, (r * 4 + b + 1) * up); return `<td lang="hi">${up > 1 ? `<span class="arc">${l.join(' ')}</span>` : l[0]}</td>`; }).join('')}<td class="sign">${['X', '2', '0', '3'][r % 4]}</td></tr>`).join('');
};
for (const [id, up, low, say] of [['aadhi', 1, 2, 'It starts on sam and ends after two cycles.'], ['pauni', 3, 4, 'It starts after 10⅔ beats and ends with the second cycle.'], ['kuadi', 5, 4, 'It starts after 3⅕ beats.'], ['aadi', 3, 2, 'It starts after 5⅓ beats.'], ['biadi', 7, 4, 'It starts after 6 6/7 beats.']])
  make('laya-' + id, `<p>${say} The sign at the end of each row is that of its first beat.</p><div class="wide"><table class="likhit laya"><tbody>${laya(up, low)}</tbody></table></div>`);
}
