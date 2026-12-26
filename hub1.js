// The library's 11 sections and their chapters, in the order of the syllabus the teacher asked for. The wording is our own.
// HUB.section(id, category, name, Devanagari, description)      starts a section
// HUB.chapter(id, name, Devanagari, one line, text, {old, read, watch})      adds a chapter to it
//   old:  the chapter of library1-3.js that it grew from: old addresses lead here, and its videos, clip and quiz are used
//   watch: another chapter whose videos and clip belong here, or '' for none (normally those of `old`, once in a section)
//   read: the long lesson from reading1-3.js that stands at the end as further reading
// The text, one block a line:
//   # heading    ## smaller heading    - bullet    | a | b |  table row (the first row is the head)    > remember
//   anything else is a paragraph; **bold**, *italic*
//   ~pic name | caption           a picture of our own from img/        ~photo name | caption    one from pictures.js
//   ~verse id [n]                 the verses of verses.js               ~def id, ~html id, ~recap id   parts of syllabus1-3.js and more.js
//   ~items id: a, b, c            slides from steps.js or syllabus1-3.js, all of them if none is named
//   ~slides name … ~end           slides written here: "@ id | name | Devanagari | meaning | picture", then its text
window.HUB = {list:[],
  section(id, kind, name, hi, blurb) { this.list.push({id, kind, name, hi, blurb, chapters:[]}); },
  chapter(id, name, hi, line, text, o = {}) { this.list.at(-1).chapters.push({id, name, hi, line, text, ...o}); }};
{
const S = (...a) => HUB.section(...a), C = (...a) => HUB.chapter(...a);

// ---------- 1 ----------
S('foundations', 'foundation', 'Foundations of Indian Classical Dance', 'भारतीय शास्त्रीय नृत्यस्य मूलाधारा', 'Where dance came from, who performed it first, why we bow to the earth, and the two energies that every dancer carries.');

C('origination', 'Origination of Dance', 'नाट्य की उत्पत्ति', 'How drama and dance began, as the Natyashastra tells it.', `
Every dance class in India rests on one old story. It stands in the first chapter of the *Natyashastra*, the book of **Sage Bharata**, and it explains why **natya**, the art of drama, dance and music together, was made at all. The answer is not only to amuse people. Natya was made to teach them.
# Why Was the Fifth Veda Created?
The story is set in the **Treta Yuga**, the second of the four ages. Life was no longer simple. People had begun to want too much and to envy each other, and their days swung between pleasure and pain.
The four Vedas already held wisdom, but not everyone was allowed to study them, and few could follow them. So the gods, with **Indra** in front, went to **Brahma**. They asked for something that could be seen as well as heard, something that would please the eye and the ear and still show people how to live.
Above all, they asked that it be open to everybody.
~pic gods-ask-brahma | Indra and the other gods ask Brahma for an art that everyone can enjoy.
# Creation of the Natya Veda
Brahma sat in meditation and called the four Vedas to mind. From each he took one thing, and he joined the four into a new Veda. It is called the **Natya Veda**, or the fifth Veda.
- **Pathya**, the spoken word, from the **Rigveda**
- **Gita**, song, from the **Samaveda**
- **Abhinaya**, expression, from the **Yajurveda**
- **Rasa**, the flavour of feeling, from the **Atharvaveda**
~verse fifth-veda
Look at the four together and you see a whole performance. There are words to say, a melody to say them in, a body to show them, and a feeling that reaches the person watching. A Kathak dancer who recites a kavitt, dances it and moves the audience is using all four gifts at once.
~pic brahma-vedas | Brahma draws the Natya Veda from the four Vedas.
# Sage Bharata and the First Performance
Brahma first offered the new art to the gods. Indra answered that the gods were not suited to it. It needed people who could learn, remember, practise and perform.
So Brahma gave the Natya Veda to **Sage Bharata**. Bharata taught it to his **hundred sons**, and each one received the part that suited him. They began with three styles, the strong, the noble and the spoken. When Brahma asked for the graceful style as well, he created the **apsaras** to perform it. The musicians Svati and Narada joined them.
The first play was given at Indra's flag festival. The next chapter tells what happened there.
~pic bharata-teaches | Bharata teaches his sons the new art.
# Significance of Natya in Indian Culture
Natya is a mirror of the world. In it you meet the good and the wicked, the brave and the frightened, and you learn from all of them without being scolded.
- **It teaches.** Duty, courage and kindness are easier to understand in a story than in a rule.
- **It comforts.** Bharata says that drama gives rest to those who are tired, sad or unlucky.
- **It gathers every art.** Poetry, music, costume, painting and movement meet on one stage.
- **It is for all.** The fifth Veda was made for people of every kind.
This is why dancers treat the stage with respect, and why a Kathak class still begins with a salutation and not simply with a warm-up.
~pic temple-audience | A king, families and children watch the same dance. Natya was made for all of them.
`, {old:'fifth-veda', read:'fifth-veda'});

C('first-performance', 'The First Performance', 'प्रथम नाट्य प्रयोग', 'The play that Bharata and his sons gave, and how it was attacked and saved.', `
Bharata and his hundred sons were ready. They needed a day worthy of the first play ever given, and Brahma chose it for them: the **Indradhvaja festival**, when the gods celebrate Indra's victory with a tall decorated banner staff.
~slides The story in four scenes
@ festival | The festival | ध्वज महोत्सव | A play before the gods | banner-festival
Bharata opened with a **nandi**, a blessing in verse. Then his sons acted the battle in which the gods defeated the **daityas** and **danavas**.
The gods were delighted, and they gave presents to the actors: a banner, a crown, a throne, a voice.
@ vighnas | The Vighnas attack | विघ्न | Obstacles in the air | vighnas
The asuras were watching too, and what they saw was their own defeat. They felt insulted.
With the **Vighnas**, the spirits of obstacle, they made themselves invisible and froze the performers. No one could speak, move or remember a line. The play stopped.
@ jarjara | Indra and the Jarjara | जर्जर | The staff that protects | indra-jarjara
Indra understood what had happened. He seized the jewelled banner staff and struck down the troublemakers around the stage.
Since that day the staff is called **Jarjara**, the one that shatters. It became the sign of protection for every stage.
@ theatre | The first theatre | नाट्यगृह | A house for natya | theatre-built
The danger was not over, so Bharata asked Brahma for help. **Vishvakarma**, the architect of the gods, built a proper playhouse.
Brahma then gave each part of it to a deity to guard, and he spoke to the asuras. Drama, he told them, takes no side. It shows the whole world as it is.
~end
# What Brahma Said About Drama
~verse first-play
# The Guardians of the Eight Directions
The sides of the theatre were placed in the care of the **lokapalas**. Their hand gestures are in the chapter [Dikpala Hasta](#mudras--dikpala-hasta).
- **Indra**, east
- **Agni**, south-east
- **Yama**, south
- **Nirriti**, south-west
- **Varuna**, west
- **Vayu**, north-west
- **Kubera**, north
- **Ishana**, north-east
# What the Story Teaches
The stage is a protected place. A performer enters it with care, asks for a blessing, and respects the people who watch. The **vandana** that opens a Kathak recital still does this work.
> The first play was attacked, saved by the Jarjara, and given a theatre guarded by the gods.
`, {old:'first-play', read:'first-play'});

C('bhumi-pranam', 'Significance of Bhumi Pranam', 'भूमि प्रणाम का महत्व', 'Why dancers bow to the earth and to the guru before they begin.', `
**Bhumi** is the earth and **pranam** is a respectful bow. Before the first step of a class or a recital, a dancer greets the ground that is about to be struck by the feet, and asks its pardon.
~pic bhumi-pranam | The fingertips touch the ground, then the eyes. The dancer asks the earth for permission.
~html bhumi-pranam
~verse bhumi-pranam
> Bhumi pranam asks the earth for pardon, thanks the guru and makes the mind ready.
`, {old:'bhumi-pranam', read:'bhumi-pranam'});

C('tandava', 'Tandava', 'ताण्डव', 'The strong and vigorous dance of Shiva.', `
**Tandava** is the vigorous side of dance, and it belongs to **Shiva**. The name comes from **Tandu**, the attendant who taught Shiva's dance to Bharata. As Nataraja, Shiva dances five acts at once: **srishti**, making; **sthiti**, keeping; **samhara**, dissolving; **tirobhava**, veiling; and **anugraha**, grace.
~photo shiva | Shiva dances while the gods play for him.
You know tandava by these signs:
- strong movement with a firm stop
- the full weight of the foot in the floor
- wide, clear lines of the arms and body
- complex rhythm, often to the deep bols of the pakhawaj
Its rasas are **vira**, **raudra** and **adbhuta**. In Kathak you meet it in parans, in a Shiv stuti and in a powerful tatkar.
# Kinds of Tandava
~slides Kinds of Tandava
@ ananda | Ananda Tandava | आनन्द ताण्डव | The dance of bliss | tandava-ananda
This is Shiva as **Nataraja**, inside a ring of flames. Everything in the image has a meaning.
- **Damaru**, the drum: the first sound, creation
- **Agni**, the fire: what is old is burned away
- **Abhaya hasta**, the raised palm: do not be afraid
- **Apasmara**, the small figure under the foot: ignorance, held down
- **The lifted foot**: freedom
**How to dance it:** a steady centre, a lifted leg and a calm face.
@ rudra | Rudra Tandava | रुद्र ताण्डव | The dance of anger | tandava-rudra
Shiva in his fierce form. His anger falls on pride and cruelty, and it clears the ground so that something new can grow.
- heavy, fast footwork
- arms that cut through the air
- wide eyes and raised brows, **raudra rasa**
Many teachers use this name for every fierce tandava. It is not in all the old lists of seven.
@ sandhya | Sandhya Tandava | सन्ध्या ताण्डव | The dance at twilight | tandava-sandhya
Danced on Kailasa at dusk, when day and night meet, while the gods play the instruments and Parvati looks on.
- medium tempo
- wide, open arms
- a quiet joy, with nothing forced
**What it shows:** balance, and the moment of change from one thing to another.
@ tripura | Tripura Tandava | त्रिपुर ताण्डव | The victory over three cities | tandava-tripura
Three asura brothers lived in three flying cities that could be destroyed only by one arrow, at the one moment when they stood in a line. Shiva waited, and shot.
- the archer's stance, **alidha**
- the drawing of the bow and the release exactly on sam
- **vira** that turns into **raudra**
Teachers often read the three cities as pride, illusion and past deeds, the ties that hold a person back.
@ kalika | Kalika Tandava | कालिका ताण्डव | The dance of Kali's power | tandava-kalika
Shiva dances with the fierce power of **Kali** beside him. It destroys evil and fear together.
- rapid stamping
- a hard rhythm that does not let go
- **raudra** and **bhayanaka**
**What it shows:** that a mother's force can be terrible when she protects.
@ uma | Uma Tandava | उमा ताण्डव | The dance with Uma | tandava-uma
**Uma** is Parvati, and here she and Shiva dance together. Strength learns to be gentle.
- strong steps with soft arms
- eyes that meet the partner
- vigour and tenderness side by side
Some old descriptions make this dance wilder. Follow your teacher's version.
@ gauri | Gauri Tandava | गौरी ताण्डव | The dance for Gauri | tandava-gauri
**Gauri**, the fair one, is another form of Parvati. Shiva dances for her, with the bull **Nandi** near him.
- a proud, upright line
- a pause in which he looks at her
@ samhara | Samhara Tandava | संहार ताण्डव | The dance of dissolution | tandava-samhara
At the end of an age, everything returns into Shiva. The dance grows until the world is gone.
- rising speed and force
- a sudden, complete stillness at the end
~end
# How Many Are There?
Books do not agree. The best-known list of seven has Ananda, Sandhya, Uma, Gauri, Kalika, Tripura and Samhara. Rudra Tandava is a popular name for the fierce dance. In an exam, give the list that your syllabus uses and name the source if you know it.
> Tandava is Shiva's dance: strong, wide, rhythmic, with vira, raudra and adbhuta rasa.
`, {old:'tandava-lasya', read:'tandava-lasya', watch:''});

C('lasya', 'Lasya', 'लास्य', 'The soft and graceful dance of Parvati.', `
**Lasya** is the graceful side of dance, and it belongs to **Parvati**. The word is linked with *las*, to shine or to play. Where tandava strikes, lasya bends. Its movements curve, flow and rarely stop suddenly.
~pic parvati-lasya | Parvati dances in a garden. Lasya is soft, and never weak.
Lasya lives close to **abhinaya**, above all to **angika**, the language of the body, and **sattvika**, the feeling from within. It suits these moods:
- **shringara**, love and beauty
- **bhakti**, devotion
- **karuna**, sorrow and compassion
In Kathak you find it in thaat, thumri, gat nikas and in the small movements called **kasak** and **masak**.
# Kinds of Lasya
Teachers sort lasya by the feeling it carries.
~slides Kinds of Lasya
@ vatsalya | Vatsalya Lasya | वात्सल्य लास्य | A mother's love | lasya-vatsalya
The love of a parent for a child. **Yashoda and little Krishna** are the example that every audience knows.
- **sneha**, affection
- **harsha**, joy in the child
- **chinta**, worry when he is out of sight
**How to dance it:** cradle, feed, scold and forgive. The eyes stay low, where a small child would be.
@ shringara | Shringara Lasya | शृङ्गार लास्य | Romantic love | lasya-shringara
Love between nayaka and nayika. It has two sides.
- **Sambhoga**, together: playful talk, admiration, a shared swing
- **Vipralambha**, apart: waiting, remembering, jealousy, hope
**How to dance it:** a look, a half smile, the edge of the veil. Radha and Krishna in Vrindavan give you both sides.
@ bhakti | Bhakti Lasya | भक्ति लास्य | Devotion | lasya-bhakti
The dance becomes a prayer. The dancer may stand before the divine in several ways.
- **dasya**, as a servant
- **sakhya**, as a friend
- **vatsalya**, as a parent
- **madhurya**, as a beloved
**How to dance it:** joined palms, offered flowers and a face at peace. Mirabai's bhajans are at home here.
@ karuna | Karuna Lasya | करुण लास्य | Sorrow and compassion | lasya-karuna
Grief, shown quietly. The movement becomes small and slow.
- a loved one is lost or far away
- a mother misses her child
- someone sees another person suffer
**How to dance it:** lowered eyes, a slow turn of the head, hands that do not finish. Sita alone in Lanka, or Yashoda when Krishna leaves for Mathura.
@ lalita | Lalita Lasya | ललित लास्य | Playful charm | lasya-lalita
Light, bright and full of small surprises.
- picking flowers, chasing a bee
- friends who tease each other
- Krishna at play with the gopis
**How to dance it:** quick glances, light feet and fine movements of the wrist.
~end
# Two Kinds in the Older Books
~items tandava-lasya: yauvata, churita
> Lasya is Parvati's dance: soft, curved and full of feeling, with shringara, bhakti and karuna.
`, {old:'tandava-lasya', watch:'tandava-lasya'});

C('tandava-vs-lasya', 'Tandava vs Lasya', 'ताण्डव और लास्य', 'The two energies side by side: origin, mood and movement.', `
Tandava and lasya are partners, not rivals. A dancer who has only one of them has half a dance. This table puts them next to each other.
| Point | Tandava | Lasya |
| Belongs to | Shiva | Parvati |
| Name from | Tandu, Shiva's attendant | *Las*, to shine or play |
| Quality | Strong, sharp, wide | Soft, curved, flowing |
| Rasas | Vira, raudra, adbhuta | Shringara, karuna, with bhakti |
| Movement | Leaps, stamps, sudden stops | Glances, wrists, slow bends |
| Footwork | Heavy and fast | Light and gentle |
| Tempo | Often fast | Often slow or medium |
| Kinds | Ananda, Sandhya, Tripura and others | Shringara, Vatsalya, Bhakti and others |
| Drum | Pakhawaj | Tabla |
| In Kathak | Paran, Shiv stuti, tatkar | Thaat, thumri, gat nikas |
~verse tandava-lasya
# Both in One Body
~photo ardha | Ardhanarishvara, half Shiva and half Parvati, painted about 1800.
Shiva is also shown as **Ardhanarishvara**, one half himself and one half Parvati. It is the best picture of this chapter. Tandava is not for men only and lasya is not for women only. In one Kathak recital, the same dancer moves from a thundering paran to a quiet thumri within minutes.
> Tandava is energy, lasya is grace, and a dance needs both.
`, {old:'tandava-lasya', watch:''});

// ---------- 2 ----------
S('texts', 'foundation', 'Deep Dive into Ancient Texts', 'प्राचीनग्रन्थानां गहनाध्ययनम्', 'The two books that every dancer hears about, the others that followed, and how they differ.');

C('natyashastra', 'Natyashastra', 'नाट्यशास्त्र', 'Bharata\'s great book of theatre, dance and music.', `
The **Natyashastra** is the oldest complete book on the performing arts of India that we still have. Its author is remembered as **Sage Bharata**. It covers everything a stage needs, from the walls of the theatre to the movement of an eyebrow.
~pic sage-writing | Tradition gives the whole work to one sage, Bharata.
# Origin and History
- Scholars usually place it between about 200 BCE and 200 CE. Other dates are also proposed.
- It is written in Sanskrit, mostly in verse, with about **6,000 verses** in **36 chapters**. Some copies count 37.
- It probably grew over several generations before it took its present shape.
- The great commentary on it is the **Abhinavabharati** by **Abhinavagupta** of Kashmir, about the year 1000.
# What Does the Natyashastra Cover?
It is a handbook for the whole art of natya.
- the birth of drama and the first play
- the theatre building and the rites before a play
- dance movements and poses
- rasa and bhava
- the four kinds of abhinaya
- language, metre and the making of a play
- music, instruments and taal
# Dance Techniques and Movements
Bharata divides the body into parts and names what each can do.
- **Anga**, the major limbs: head, hands, chest, sides, waist and feet
- **Upanga**, the small parts: eyes, brows, nose, cheeks, lips and chin
- **Karana**, a unit in which hands, body and feet move as one. There are **108**.
- **Angahara**, a chain of karanas. There are 32.
- **Chari**, movements of one leg, and **mandala**, combinations of them
- **Recaka**, circling movements of the neck, hands, waist and feet
- **Pindi**, group formations
# Dramaturgy and Dramatic Principles
- **Ten kinds of play**, called dasharupaka, from the great nataka to the short farce
- **Five stages** of the action, from the first wish to the final result
- **Characters**, among them the kinds of nayaka and nayika
- **Vritti**, the four styles, and **pravritti**, the manners of the regions
- **Dharmi**, natural or stylised practice
- **Rasa**, the aim of it all. Without rasa, Bharata says, nothing has meaning on stage.
# Music and Rhythm
- **Svara, grama, murchhana and jati**, the old system of notes and scales
- **Four families of instruments**: strings, wind, drums and solid instruments such as cymbals
- **Dhruva songs**, sung at entrances, exits and changes of mood
- **Taal**, counted with sounded and silent actions of the hand
- **Three layas**: druta, madhya and vilambita
- **The orchestra**, and where it sits
# Theatre Architecture and Production
- three shapes of theatre: oblong, square and triangular
- the parts of the stage, with the green room behind it
- pillars, wood carving and good sound
- the worship of the stage before it is used
- costume, make-up and ornaments for each character
- how to judge a performance
- the qualities of a good spectator
# Influence on Indian Classical Dance
Every classical style in India looks back to this book, though none of them follows it alone. Teachers also used later texts and what their own gurus passed on.
- the ideas of **nritta** and abhinaya, and of tandava
- eight rasas and the bhavas behind them
- names and uses for hand gestures
- names for the movements of head, eyes, neck and feet
- the language of taal
- the eight states of the **nayika**
- the salutation before a performance
- the bond of performer and audience
Kathak is not named in it. Kathak took its present form much later, but its theory of expression comes from here.
# Why Is the Natyashastra Important?
- It is the root of Indian stage theory.
- It gave the arts a common vocabulary.
- It joined dance, music and drama in one system.
- It explained how feeling reaches an audience.
- It is still taught, tested and discussed.
- It shows what theatre was like in ancient India.
~verse natyashastra
> Natyashastra: Bharata, 36 chapters, about 6,000 verses, and the first full theory of rasa.
`, {old:'natyashastra', read:'natyashastra'});

C('abhinaya-darpana', 'Abhinaya Darpana', 'अभिनय दर्पण', 'Nandikeshvara\'s mirror of gesture, the dancer\'s handbook.', `
The **Abhinaya Darpana** is a short, practical book about how a dancer uses the body. *Darpana* means mirror. The dancer looks into it to see how a gesture should be.
If the Natyashastra is a library for the whole theatre, the Abhinaya Darpana is the notebook that a dancer keeps in the practice bag.
# Origin and History
- Its author is **Nandikeshvara**.
- The date is not certain. Many scholars suggest somewhere between the 5th and the 13th century.
- It has about **324 verses** in Sanskrit.
- It opens with a conversation. Indra asks for a way to defeat a rival dancer, and Nandikeshvara gives him this shorter teaching.
- **Ananda Coomaraswamy** and Duggirala Gopalakrishnayya made it known in English in 1917 as *The Mirror of Gesture*.
# What Does the Abhinaya Darpana Cover?
It keeps mostly to **angika abhinaya**, expression through the body.
- the praise of dance and its divine origin
- nritta, nritya and natya
- the qualities of a dancer, a hall and an audience
- movements of the head, eyes and neck
- single, joined and special hand gestures
- stances, turns, steps, leaps and walks
# Angika Abhinaya – Body Movements and Gestures
The body is described from the head down.
- **Shiro bheda**, 9 movements of the head
- **Drishti bheda**, 8 glances
- **Griva bheda**, 4 movements of the neck
- **Mandala**, 10 standing postures, and **sthanaka**, 6 ways of standing still
- **Utplavana**, 5 leaps
- **Bhramari**, 7 turns
- **Chari**, 8 ways of stepping
- **Gati**, 10 walks
Each one has a name, a short rule and a list of uses. You will find them all in the section [Anga Bheda](#anga).
# Hasta Mudras – The Language of Hand Gestures
Hands take up the largest part of the book.
- **Asamyukta hasta**, 28 with one hand
- **Samyukta hasta**, 23 with both hands
- **Deva hasta**, for the gods
- **Dashavatara hasta**, for the avatars of Vishnu
- **Navagraha hasta**, for the nine planets
- **Bandhava hasta**, for relations in a family
- **Viniyoga**, the uses of each. One hasta can have dozens.
Older dancers learn the viniyoga by heart, as verses.
# Nritta and Dance Techniques
- *Nritta* is defined as dance without bhava.
- The dancer should have speed, steadiness, line and a feeling for taal.
- The feet mark the taal while the hands and eyes do other work.
- Leaps, turns and steps are taught as separate units.
- Anklets, the **kinkini**, are described, with their number and thread.
- A recital opens with prayer and flowers.
# Abhinaya and Expressive Techniques
The most quoted verse of the book ties the whole body together.
~verse abhinaya-darpana
- The **hand** shows the meaning.
- The **eyes** follow the hand.
- The **mind** goes with the eyes.
- Where the mind is, there is **bhava**.
- Where bhava is, there **rasa** is born.
# Influence on Indian Classical Dance
Dancers of many styles learn this book in their first years. It is short enough to memorise and exact enough to settle an argument.
- Hand gestures in most classical styles use its names.
- Exercises for head, eyes and neck come straight from it.
- Teachers use its verses as practice songs.
- Exams ask for the verses and the viniyoga.
- Kathak dancers use the same hastas, often in a lighter and more natural way.
# Why Is the Abhinaya Darpana Important?
- It is practical and clear.
- It keeps to what a dancer needs.
- It gives names and uses for each movement.
- It links technique with feeling.
- It is easy to learn by heart.
- It is still used in class every day.
~photo face | One look can say what a page of words cannot.
> Abhinaya Darpana: Nandikeshvara, about 324 verses, the body from head to foot.
`, {old:'abhinaya-darpana', read:'abhinaya-darpana'});

C('beyond-the-classics', 'Beyond the Classics', 'अन्य ग्रंथ', 'Nine more books that shaped dance, music and poetry.', `
The two famous books do not stand alone. Over many centuries, scholars, kings and poets wrote more about music, gesture, drama and love. These nine are the ones that dancers meet most often.
# Important Texts and Their Contributions
## 1. Sangita Ratnakara
- **By:** Sharngadeva, at the Yadava court of Devagiri
- **When:** 13th century
- **About:** music, instruments, taal and dance, in seven chapters
- **Gave us:** a full account of dance movements in its last chapter, and the idea that song, instruments and dance together make **sangita**
- **For Kathak:** Hindustani and Carnatic music both look back to it
## 2. Nritta Ratnavali
- **By:** Jaya Senapati, commander of the Kakatiya army
- **When:** 13th century
- **About:** dance alone, which is rare
- **Gave us:** both the **marga**, or classical, and the **desi**, or regional, dances of its time
- **For Kathak:** it shows that regional dances were studied with respect
## 3. Abhinavabharati
- **By:** Abhinavagupta of Kashmir
- **When:** about 1000
- **About:** the Natyashastra, explained line by line
- **Gave us:** the deepest account of **rasa**, and **shanta** as the ninth
- **For Kathak:** when we speak of nine rasas, we follow this line of thought
## 4. Dasharupaka
- **By:** Dhananjaya, with a commentary by Dhanika
- **When:** 10th century
- **About:** the ten kinds of play
- **Gave us:** clear definitions of the kinds of **nayaka** and **nayika**
- **For Kathak:** a base for gat bhav and thumri characters
## 5. Vishnudharmottara Purana
- **By:** unknown
- **When:** often placed between the 5th and the 8th century
- **About:** religion and the arts, with long passages on dance, painting and sculpture
- **Gave us:** the teaching that a painter must first understand dance
- **For Kathak:** it links the poses of dance with temple sculpture and painting
## 6. Silappadikaram
- **By:** Ilango Adigal, in Tamil
- **When:** often placed between the 2nd and the 6th century
- **About:** the story of Kannagi, Kovalan and the dancer **Madhavi**
- **Gave us:** a picture of a dancer's training, stage and music in old Tamil country
- **For Kathak:** proof that dance was a serious study long ago in the south too
## 7. Gita Govinda
- **By:** Jayadeva
- **When:** 12th century
- **About:** the love of **Radha and Krishna**, in songs called ashtapadis
- **Gave us:** a poem that dancers still perform in many styles
- **For Kathak:** its Radha is a nayika in every one of her moods
## 8. Hastalakshana Deepika
- **By:** unknown, known from Kerala
- **When:** the date is not certain
- **About:** **24 basic hand gestures** and their uses
- **Gave us:** the hand language of Kathakali and Mohiniyattam
- **For Kathak:** a useful comparison, since the same name can mean another shape
## 9. Abhinaya Chandrika
- **By:** Maheshvara Mahapatra
- **When:** often placed in the 17th century or a little earlier
- **About:** the dance of Odisha
- **Gave us:** stances, hands, costume and ornaments of the old Odishan dance
- **For Kathak:** it shows how one region wrote down its own tradition
# Quick Reference: Texts and Dance Forms
| Text | Most often linked with |
| Natyashastra | All classical styles |
| Abhinaya Darpana | Bharatanatyam, Kathak and most others |
| Sangita Ratnakara | Music everywhere, and dance |
| Nritta Ratnavali | The dances of the Andhra and Telangana country |
| Abhinavabharati | The theory of rasa in all styles |
| Dasharupaka | Drama, nayaka and nayika |
| Gita Govinda | Odissi, Manipuri, Kathak and others |
| Hastalakshana Deepika | Kathakali and Mohiniyattam |
| Abhinaya Chandrika | Odissi |
# Conclusion
No single book holds all of Indian dance. Each one is a window on its own time and place. Read them together and you see how an old art stayed alive by being written down, argued over and danced again.
> For Kathak, remember three besides the two classics: Sangita Ratnakara, Dasharupaka and Gita Govinda.
`, {read:'compare'});

C('natyashastra-vs-abhinaya-darpana', 'Natyashastra vs Abhinaya Darpana', 'नाट्यशास्त्र और अभिनय दर्पण', 'The two books compared, point by point.', `
Both books are in Sanskrit, both honour Brahma's gift of natya, and both are quoted in class. They do different jobs.
| Point | Natyashastra | Abhinaya Darpana |
| Author | Sage Bharata | Nandikeshvara |
| Date | About 200 BCE to 200 CE | Between the 5th and 13th century |
| Size | 36 chapters, about 6,000 verses | About 324 verses |
| Subject | The whole theatre | The dancer's body |
| Abhinaya | All four kinds | Mostly angika |
| Single hands | 24 | 28 |
| Joined hands | 13 | 23 |
| Head movements | 13 | 9 |
| Glances | 36 | 8 |
| Neck movements | 9 | 4 |
| Best used for | Theory, rasa, drama, music | Daily practice and viniyoga |
# In Simple Words
The **Natyashastra** tells you why and how a whole performance works. The **Abhinaya Darpana** tells you exactly what to do with your head, eyes, hands and feet.
Learn your gestures from the second, and use the first to understand what they are for.
~photo manuscript | A manuscript of a commentary on the Natyashastra, written in Nepal.
> When the two differ on a number, say which book you mean.
`, {old:'compare'});

// ---------- 3 ----------
S('dances', 'classical', 'Classical Dances of India', 'भारतस्य शास्त्रीयनृत्यानि', 'Eight classical styles, each with its home, its history, its gurus and its music.');
const dance = (id, name, hi, line, text, cap, o) => C(id, name, hi, line, text.replace('~~', `~pic dance-${id} | ${cap}`), o);

dance('bharatanatyam', 'Bharatanatyam', 'भरतनाट्यम्', 'The dance of Tamil Nadu, from temple and court to the world stage.', `
**Bharatanatyam** comes from **Tamil Nadu**. You recognise it by the half-sitting stance, **araimandi**, by its straight, geometric lines, and by feet that beat firmly on the floor. A full recital, the **margam**, moves from pure dance to deep abhinaya and back.
~~
# Place and Historical Development
- For centuries **devadasis** danced in the temples and courts of the Tamil country. Their art was called **sadir** or dasi attam.
- In the early 19th century four brothers at the Thanjavur court, the **Thanjavur Quartet**, arranged the order of items still used in the margam.
- Under colonial rule the art was attacked, and many hereditary dancers lost their living.
- In the 1930s **E. Krishna Iyer** and **Rukmini Devi Arundale** brought it to the public stage, and the name Bharatanatyam spread. She founded **Kalakshetra** in 1936.
# Important Banis and Styles
A **bani** is a school of style, much like a gharana in Kathak.
- **Pandanallur**, clean lines and slow, weighty adavus
- **Vazhuvoor**, soft, rounded and rich in poses
- **Thanjavur**, close to the Quartet's own family
- **Kalakshetra**, precise and geometric
# Famous Gurus and Exponents
- **Meenakshi Sundaram Pillai**, guru of the Pandanallur bani
- **Vazhuvoor Ramaiah Pillai**, guru
- **T. Balasaraswati**, unmatched in abhinaya
- **Rukmini Devi Arundale**, dancer and institution builder
- **Kamala Lakshmanan**, star of stage and film
- **Yamini Krishnamurthy**, brilliant and dramatic
- **Padma Subrahmanyam**, dancer and scholar of the karanas
# Musical Instruments
The music is **Carnatic**. The guru leads with cymbals and spoken syllables, called **nattuvangam**.
- voice
- nattuvangam cymbals
- mridangam
- violin
- flute
- veena
`, 'Bharatanatyam: the half-sitting stance and the pleated fan of the costume.');

dance('kathak', 'Kathak', 'कथक', 'The storyteller\'s dance of North India, and the subject of this site.', `
**Kathak** is the classical dance of **North India**. *Katha* is a story, and the **kathakar** tells it. The dancer stands upright, strikes the floor with the flat foot, turns in fast **chakkars** and speaks the bols aloud before dancing them.
~~
# Place and Historical Development
- It began, by tradition, with **kathakars** who told the epics in villages and temples of the north.
- The **Bhakti movement** filled it with the stories of Radha and Krishna.
- At the courts of the **Mughals**, of **Awadh** and of **Rajasthan** it gained polish, footwork and play with rhythm.
- In the 20th century schools such as **Kathak Kendra** in Delhi opened it to everyone.
# Major Gharanas
A **gharana** is a family of style, handed from guru to student. Each has a chapter in [All about Kathak Gharanas](#kathak).
- **Lucknow**, grace and abhinaya
- **Jaipur**, power and rhythm
- **Banaras**, natwari bols and clean lines
- **Raigarh**, a meeting of styles at one court
# Famous Gurus and Exponents
- **Bindadin Maharaj** and **Kalka Prasad**, founders of the later Lucknow style
- **Achchan, Lachhu and Shambhu Maharaj**, the three brothers
- **Birju Maharaj**, dancer, singer and choreographer
- **Sunder Prasad** and **Durga Lal** of the Jaipur gharana
- **Sitara Devi**, a fiery dancer linked with Banaras
- **Rohini Bhate** and **Kumudini Lakhia**, teachers and choreographers
# Musical Instruments
The music is **Hindustani**. A repeated melody, the **lehra**, keeps the taal while tabla and feet talk to each other.
- tabla
- pakhawaj
- sarangi
- harmonium
- sitar
- flute
- ghungroo, the bells on the dancer's feet
`, 'Kathak: the upright body, the wide skirt and the turn.', {old:'history'});

dance('kathakali', 'Kathakali', 'कथकळि', 'The painted dance drama of Kerala, played through the night.', `
**Kathakali** is the great dance drama of **Kerala**. *Katha* is story and *kali* is play. The actors do not speak. Singers tell the story while the actors show every word with hands, eyes and face, under heavy make-up and tall crowns.
~~
# Place and Historical Development
- It took shape in Kerala in the **17th century**. **Ramanattam**, a cycle of Rama plays by the ruler of Kottarakkara, is seen as its direct forerunner.
- It drew on **Kutiyattam**, **Krishnanattam**, temple ritual and the martial art **kalaripayattu**.
- The poet **Vallathol** founded **Kerala Kalamandalam** in 1930, and it saved the art from decline.
# Important Styles and Traditions
Older schools include **Kaplingadan** in the south and **Kalluvazhi** in the north.
The make-up tells you at once who has entered.
- **Paccha**, green: noble characters such as Rama, Krishna and Arjuna
- **Katthi**, knife: proud and wicked, such as Ravana
- **Thadi**, beard: red for the violent, white for Hanuman, black for hunters
- **Kari**, black: demonesses
- **Minukku**, radiant: women and sages
Traditional performances last through the night, by the light of one large lamp.
# Famous Gurus and Exponents
- **Pattikkamthodi Ravunni Menon**, the teacher of modern masters
- **Kalamandalam Krishnan Nair**, loved for his expressive face
- **Kalamandalam Ramankutty Nair**, famous in katthi roles
- **Kalamandalam Gopi**, noble heroes
- **Kottakkal Sivaraman**, women's roles
# Musical Instruments
Two singers lead. The drums follow each blink and step.
- chenda, a loud upright drum
- maddalam, a barrel drum
- chengila, a gong
- ilathalam, cymbals
- edakka, for women's roles
`, 'Kathakali: a green face for a noble character, with the white frame called chutti.');

dance('mohiniyattam', 'Mohiniyattam', 'मोहिनीयाट्टम्', 'The gentle, swaying solo dance of Kerala.', `
**Mohiniyattam** is the dance of **Mohini**, the enchantress form of Vishnu, and it comes from **Kerala**. The body sways like a palm in the wind, and the steps make almost no noise. The dress is off-white with a gold border, and the hair is tied in a knot at the side with jasmine.
~~
# Place and Historical Development
- The name appears in Kerala texts of the **18th century**.
- **Maharaja Swathi Thirunal** of Travancore, in the 19th century, was a composer and supported it at his court.
- It faded, and was taught again at **Kerala Kalamandalam** from the 1930s.
- **Kalamandalam Kalyanikutty Amma** collected, taught and wrote about it.
# Styles and Traditions
It is **lasya** almost throughout, with **shringara** as its main rasa.
- **The Kalamandalam style**, slow and formal
- **The Kalyanikutty Amma style**, rich in expression
- **The sopana approach** of Kavalam Narayana Panicker, Bharati Shivaji and Kanak Rele, tied to Kerala's own temple music
- Items such as **cholkettu**, **varnam**, **padam** and **tillana**
# Famous Gurus and Exponents
- **Kalamandalam Kalyanikutty Amma**
- **Thottassery Chinnammu Amma**
- **Kalamandalam Sathyabhama**
- **Kanak Rele**
- **Bharati Shivaji**
# Musical Instruments
The songs are often in Manipravalam, a mix of Malayalam and Sanskrit.
- voice
- edakka
- maddalam or mridangam
- veena
- flute
- violin
- kuzhitalam, small cymbals
`, 'Mohiniyattam: off-white and gold, with jasmine at the side of the head.');

dance('kuchipudi', 'Kuchipudi', 'कूचिपूडि', 'The dance drama of an Andhra village, lively and quick.', `
**Kuchipudi** takes its name from a village in **Andhra Pradesh**. It began as dance drama, played by troupes of men who also sang and spoke. Today it is known for quick, springing steps, for playful abhinaya, and for a dance on the rim of a **brass plate**.
~~
# Place and Historical Development
- Dance drama was played in the Andhra country in the time of the **Vijayanagara** kings.
- **Siddhendra Yogi**, often placed in the 17th century, is remembered for **Bhama Kalapam**, the story of proud Satyabhama.
- By tradition, the Brahmin families of the village promised to keep the art alive.
- In the 20th century **Vedantam Lakshminarayana Sastry** and **Vempati Chinna Satyam** made it a solo and theatre art for women as well as men.
# Styles and Traditions
- **Yakshagana and kalapam**, the older plays with song and speech
- **Tarangam**, danced on a brass plate, sometimes with a pot of water on the head
- **The solo recital**, close in shape to other concert dances
# Famous Gurus and Exponents
- **Vedantam Lakshminarayana Sastry**
- **Vempati Chinna Satyam**
- **Vedantam Satyanarayana Sarma**, famous as Satyabhama
- **Yamini Krishnamurthy**
- **Raja and Radha Reddy**
# Musical Instruments
The music is **Carnatic**, mostly in Telugu.
- voice
- nattuvangam cymbals
- mridangam
- violin
- flute
- veena
- tambura
`, 'Kuchipudi: the feet grip the rim of the plate.');

dance('odissi', 'Odissi', 'ओडिशी', 'The sculptural dance of Odisha, bent in three places.', `
**Odissi** comes from **Odisha** on the eastern coast. Its best-known pose is **tribhanga**, a bend at the neck, the waist and the knee, just like the figures on the state's temples. The other main stance, **chauka**, is square and strong. The jewellery is silver filigree.
~~
# Place and Historical Development
- Dancers carved in the **Udayagiri** caves near Bhubaneswar, about the 1st century BCE, are often called the earliest picture of it.
- **Maharis** danced in the Jagannath temple at Puri, and **gotipuas**, boys dressed as girls, danced outside it.
- In the 1950s a group of gurus and scholars, **Jayantika**, rebuilt it for the modern stage.
# Important Traditions and Styles
The love of **Radha and Krishna** in the **Gita Govinda** is its heart.
- **Mahari**, the temple tradition
- **Gotipua**, acrobatic and full of energy
- **Kelucharan Mohapatra's style**, lyrical and finely worked
- **Pankaj Charan Das's style**, close to the maharis
- **Deba Prasad Das's style**, bold, with tribal touches
- **Mayadhar Raut's style**, known for sanchari and mudras
# Famous Gurus and Exponents
- **Pankaj Charan Das**
- **Kelucharan Mohapatra**
- **Deba Prasad Das**
- **Mayadhar Raut**
- **Sanjukta Panigrahi**, the first great star of modern Odissi
- **Sonal Mansingh** and **Madhavi Mudgal**
# Musical Instruments
Odissi has its own classical music, with its own ragas and taals.
- voice
- mardala, a barrel drum
- flute
- violin
- sitar
- harmonium
- manjira, small cymbals
`, 'Odissi: tribhanga, the pose of three bends, with silver ornaments.');

dance('manipuri', 'Manipuri', 'मणिपुरी', 'The rounded, devotional dance of Manipur.', `
**Manipuri** comes from **Manipur** in the north-east. Nothing in it is sharp. The body moves in rounded lines, the feet touch the floor softly, and no bells are worn on the ankles. The women's stiff, shining skirt, the **kumil**, and the thin veil make the dancers seem to float.
~~
# Place and Historical Development
- **Lai Haraoba**, a festival dance for the old gods of the land, is its oldest root.
- When Vaishnavism spread in the 18th century, **King Bhagyachandra** saw the Ras Lila in a dream, by tradition, and had it danced in **1779**.
- **Rabindranath Tagore** saw it in 1919 and brought teachers to Santiniketan.
- Since then it has been taught and danced all over the country.
# Important Styles and Traditions
- **Ras Lila**, Radha, Krishna and the gopis. There are several, among them Maharas, Kunjaras and Vasantaras.
- **Nata Sankirtana**, singing, drumming and dancing in a group. UNESCO listed it in 2013.
- **Pung cholom**, a drum dance with leaps
- **Kartal cholom**, a dance with cymbals
- **Lai Haraoba**, the ritual dance of creation
# Famous Gurus and Exponents
- **Guru Amubi Singh**
- **Guru Atomba Singh**
- **Guru Bipin Singh**
- **The Jhaveri sisters**, who made it known on many stages
# Musical Instruments
- pung, the drum
- kartal, cymbals
- pena, a string instrument with a bow
- flute
- conch
- esraj
The songs are in Manipuri, Sanskrit, Bengali and Brajabuli.
`, 'Manipuri: the embroidered kumil and the thin veil of a gopi.');

dance('sattriya', 'Sattriya', 'सत्रीया', 'The monastery dance of Assam, begun by Sankardev.', `
**Sattriya** was born in the **sattras**, the Vaishnava monasteries of **Assam**. For about five centuries, monks danced it as a form of worship. The costume is woven from Assam's own silks, with a bright waistcloth.
~~
# Place and Historical Development
- The saint and poet **Srimanta Sankardev**, 1449 to 1568 by tradition, spread devotion to Krishna through song, plays and dance.
- He wrote the **Ankiya Nat**, one-act plays in which this dance has its roots.
- His pupil **Madhavdev** continued the work.
- Sattras such as **Kamalabari** and **Auniati** kept the training alive, at first for men only.
- The Sangeet Natak Akademi recognised it as a classical dance in **2000**.
# Important Styles and Traditions
It has both **paurashik bhangi**, the vigorous manner, and **stri bhangi**, the graceful one. The exercises that build the body are called **mati akhara**.
- **Gayan-bayan**, the opening with singers and drummers
- **Sutradhari nritya**, the dance of the narrator
- **Krishna and Gopi nritya**
- **Chali** and **Jhumura**, pure dance
- **Dashavatara nritya**, the ten avatars
# Famous Gurus and Exponents
- **Maniram Dutta Muktiyar**
- **Raseswar Saikia Bayan Muktiyar**
- **Jatin Goswami**
- **Pradip Chaliha**
- **Indira P. P. Bora**
# Musical Instruments
The songs are **borgeets**, many of them by Sankardev and Madhavdev.
- khol, a clay drum
- bhortal, large cymbals
- small cymbals
- doba, the prayer-house drum
- flute
- violin
- harmonium
`, 'Sattriya: cream and gold silk with a red waistcloth.');
HUB.list.at(-1).quiz = [
['Which dance is known for the half-sitting stance araimandi?',['Bharatanatyam','Kathak','Manipuri'],0,'Kathak stands upright, and Manipuri moves in rounded lines.'],
['In which dance does the performer stand on the rim of a brass plate?',['Odissi','Kuchipudi','Sattriya'],1,'The item is called tarangam.'],
['What does a green face mean in Kathakali?',['A noble character','A demoness','A hunter'],0,'It is called paccha. Rama, Krishna and Arjuna wear it.'],
['Which dance grew up in the monasteries of Assam?',['Manipuri','Odissi','Sattriya'],2,'The monasteries are called sattras.'],
['What is tribhanga?',['A pose with three bends','A drum','A kind of song'],0,'Neck, waist and knee bend. It is the best-known pose of Odissi.'],
['Which music does Kathak use?',['Carnatic','Hindustani','Borgeet'],1,'Tabla, sarangi and harmonium are typical.'],
['Which dance comes from Kerala and is almost all lasya?',['Mohiniyattam','Bharatanatyam','Kathakali'],0,'Kathakali is also from Kerala, but it is a powerful dance drama.'],
['Who staged the Ras Lila in Manipur, by tradition in 1779?',['Sankardev','King Bhagyachandra','Swathi Thirunal'],1,'He is said to have seen it in a dream.'],
['What is a bani in Bharatanatyam closest to in Kathak?',['A gharana','A tihai','A theka'],0,'Both are schools of style handed down from guru to student.'],
['Who founded Kalakshetra in 1936?',['T. Balasaraswati','Rukmini Devi Arundale','Vallathol'],1,'Vallathol founded Kerala Kalamandalam in 1930.']];
}
