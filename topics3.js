// Topics the examination syllabus asks for and the library does not have, 3 of 4: songs, stories and texts.
{
const S = (id, name, hi, blurb, cover) => { HUB.section(id, 'syllabus', name, hi, blurb); Object.assign(HUB.list.at(-1), {course:true, cover}); };
const C = (id, name, hi, line, text, src) => HUB.chapter(id, name, hi, line, text, {src});

S('katha', 'Stories, Song and Literature', 'कथा, गीत और साहित्य', 'The songs, the avatars, the epics and the old texts that give Kathak something to tell.', 'gods-ask-brahma');

C('gayan-shaili', 'Singing in Kathak', 'गायन शैलियाँ', 'Ashtapadi, dhrupad, thumri, chaturang, tarana and the songs of the seasons.', `
A Kathak dancer dances to **song** as much as to drums. Each form of singing asks for its own kind of dance. Some give a story, some give a mood, and some give only sound and speed.
~photo sarangi | The sarangi, the instrument that comes closest to the human voice.
~slides The forms, one by one
@ ashtapadi | Ashtapadi | अष्टपदी | a song of eight verses | nayika-parting
A song from the **Gita Govinda** of **Jayadeva**, written in Sanskrit in the 12th century. Most have eight couplets, and so the name: *ashta* is eight, *pada* is a verse.
**Subject:** Radha and Krishna.
**In Kathak:** slow abhinaya with sanchari bhava. The sakhi often carries the message.
@ dhrupad | Dhrupad | ध्रुपद | the fixed verse | order-vandana
The oldest living form of Hindustani song: grave, slow and pure. It has four parts, **sthayi, antara, sanchari** and **abhog**, and is sung with the pakhawaj, often in Chautaal. The same style in Dhamaar taal, with songs of Holi, is called **dhamaar**.
**In Kathak:** vandana, strong tandava movement, pakhawaj parans.
@ thumri | Thumri | ठुमरी | the song of feeling | rasa-shringara
A light classical song of love, mostly in Braj or Awadhi. The words are few, and one line is sung again and again in new colours. Lucknow and Banaras are its homes.
**In Kathak:** the heart of abhinaya, seated or standing. See [Kavitta and Thumri](#vichar--kavitta-thumri).
@ chaturang | Chaturang | चतुरंग | the song of four colours | all-dances
*Chatur* is four and *rang* is colour. Four things are joined in one song: the **words of a khyal**, a **tarana**, **sargam**, which means the names of the notes, and the **bols** of tabla or pakhawaj.
**In Kathak:** each part gets its own movement, so nritta and abhinaya change places all the time.
@ tarana | Tarana | तराना | sound without words | kathak-spin
A song of syllables such as *ta na na, dir dir, tom*, which have no ordinary meaning. Tradition connects it with **Amir Khusrau**.
**In Kathak:** pure nritta, joyful and fast, often the last item of a recital.
@ tilwat | Tirvat | तिरवट | the song of drum bols | tabla-hands
Your syllabus writes *Tilwat*. In most books the form is called **tirvat**: a song made of the bols of the pakhawaj or tabla, sung in a raga and in a taal.
**In Kathak:** the feet and the voice say the same bols.
@ chaiti | Chaiti | चैती | the song of Chaitra | moon-garden
Sung in the month of **Chaitra**, March and April, when Rama was born. Its lines close with the call *ho Rama*. It comes from the villages around Banaras.
**Mood:** love and longing in the spring.
@ kajri | Kajri | कजरी | the song of the rains | nayika-viraha
Sung in the rainy months of **Sawan** and **Bhadon**. The name recalls *kajal*, black as the clouds. **Mirzapur** and Banaras are famous for it.
**Mood:** swings in the trees, dark clouds, and a woman who waits for her husband.
@ hori | Hori | होरी | the song of Holi | lasya-shringara
Songs of **Holi**, the festival of colours, in the month of Phalgun. Krishna throws colour at the gopis, and Radha pretends to be angry.
**In Kathak:** the pichkari, the clouds of gulal and the wet veil are favourite images.
~end
# Which Form Gives What
| Form | Has a text? | Used for |
| Ashtapadi, thumri, hori, chaiti, kajri | yes | abhinaya |
| Dhrupad | yes | devotion, tandava |
| Chaturang | partly | both |
| Tarana, tirvat | no | nritta |
# The Seasons
**Hori** is Phalgun, **chaiti** is Chaitra, and **kajri** is Sawan. One line in an examination that names the month always looks good.
# Try It
Take the picture of a cloud. Show it for a kajri: she looks up and misses him. Show it for a hori: it is a cloud of gulal. How did your eyes change?
> Words ask for the face, bols ask for the feet, and chaturang asks for both.
`, [['Thumri, Wikipedia','https://en.wikipedia.org/wiki/Thumri']]);

C('dashavatar-katha', 'The Stories of Dashavatar', 'दशावतार की कथाएँ', 'Ten stories in which Vishnu comes down to save the world.', `
*Avatara* means **coming down**. Whenever evil grows too strong, **Vishnu** takes a body and comes to the earth. The tradition counts ten great avatars. A dancer needs the story, and then the [hastas of the Dashavatara](#mudras--dashavatara-hasta).
~photo avatars | The ten avatars in one old painting.
The picture beside each story shows which hands belong to that avatar. How to hold them is on the page [Dashavatara Hasta](#mudras--dashavatara-hasta).
~slides The ten stories
@ matsya | Matsya | मत्स्य | the fish | :pataka,pataka
A tiny fish asked King **Manu** to save it. He put it in a pot, then in a pond, then in the sea, for it grew and grew. It warned him that a great flood would come. Manu built a boat, the fish pulled it by its horn, and the seeds of life and the Vedas were saved.
**To show:** small swimming hands that grow, the wave, the boat.
@ kurma | Kurma | कूर्म | the tortoise | :ardhachandra,ardhachandra
Gods and demons **churned the ocean of milk** to win amrita. Mount Mandara was their rod and the snake Vasuki their rope. The mountain began to sink. Vishnu became a giant tortoise and carried it on his back.
**To show:** the two sides pulling the snake, and the still, strong back.
@ varaha | Varaha | वराह | the boar | :mrigashirsha,mrigashirsha
The demon **Hiranyaksha** pushed the Earth to the bottom of the sea. Vishnu became a mighty boar, dived, fought the demon and lifted **Bhudevi**, the Earth, on his tusks.
**To show:** the dive, the fight, and then the tender lifting of the Earth.
@ narasimha | Narasimha | नरसिंह | the man-lion | :simhamukha,tripataka
**Hiranyakashipu** could be killed neither by man nor by animal, neither by day nor by night, neither inside nor outside. His son **Prahlad** loved Vishnu. "Is your Vishnu in this pillar too?" cried the father, and struck it. Out came Narasimha, half man and half lion, at dusk, and killed him on the threshold.
**To show:** the pillar breaks, the claws, and the calm hand on the head of the child.
@ vamana | Vamana | वामन | the dwarf | :mushti,mushti
King **Bali** had won all three worlds. A small Brahmin boy came and asked for only **three steps** of land. Bali said yes. The boy grew. One step covered the earth and the second the heavens. For the third, Bali offered his own head.
**To show:** the small umbrella, and then the endless step.
@ parashurama | Parashurama | परशुराम | Rama with the axe | :ardhapataka
Kings had become cruel. One of them stole the cow of the sage **Jamadagni** and his sons killed the sage. His son Parashurama took up the axe that Shiva had given him and punished the warrior kings again and again.
**To show:** anger, the swing of the axe.
@ rama | Rama | राम | the ideal king | :shikhara,kapittha
The prince of **Ayodhya** went to the forest for fourteen years to keep his father's word. **Ravana** stole Sita. With Hanuman and the army of monkeys Rama crossed the sea and killed him.
**To show:** the bow, the arrow, the calm eyes.
@ balarama | Balarama | बलराम | the one with the plough | :mushti,pataka
The elder brother of Krishna, fair and very strong. His weapon is the **plough**. Once he pulled the river Yamuna towards him with it.
**To show:** the plough on the shoulder, the heavy, proud walk. In some lists **Buddha** stands in this place.
@ krishna | Krishna | कृष्ण | the flute player | :mrigashirsha,mrigashirsha
Born in prison and brought up in **Gokul**. He stole butter, danced on the snake Kaliya, lifted **Govardhan** and played the flute to the gopis. Later he spoke the Gita to Arjuna.
**To show:** the flute, the peacock feather, tribhanga. Half of Kathak's stories are his.
@ kalki | Kalki | कल्कि | the one to come | :tripataka,pataka
He has not come yet. At the end of **Kali Yuga** he will ride a white horse with a shining sword and begin a new age of truth.
**To show:** the gallop and the raised sword.
~end
# Now the Hands
Each avatar has its own hasta in the *Abhinaya Darpana*. Learn them on the page [Dashavatara Hasta](#mudras--dashavatara-hasta), and put each hand at the moment of the story when the avatar appears.
# The Order Tells a Story Too
First comes a creature of the **water**, then one of **water and land**, then an animal of the **land**. After them come half man and half lion, a **small man**, a man with an **axe**, and at last the great kings and teachers. Many people see in this the growth of life itself.
# Try It
Tell the story of Vamana in one avartan of slow Teentaal. The boy takes four beats, each step takes four beats, and on sam Bali bows his head.
> Matsya, Kurma, Varaha, Narasimha, Vamana, Parashurama, Rama, Balarama, Krishna, Kalki.
`, [['Dashavatara, Wikipedia','https://en.wikipedia.org/wiki/Dashavatara']]);

C('mahakavya', 'Ramayana, Mahabharata, Bhagavata and Gita Govinda', 'रामायण, महाभारत, भागवत और गीत गोविन्द', 'The four great sources of Kathak\'s stories.', `
The first Kathaks were tellers of tales. Their tales came from a small number of great books, and yours still do. Each of these four works gives the dancer something different.
~photo hermitage | Rama, Sita and Lakshmana at the hermitage of Bharadvaja.
~slides The four works
@ ramayana | Ramayana | रामायण | the way of Rama | vachika-hanuman
**Poet:** Valmiki, in Sanskrit. It has about 24,000 verses in seven parts, the **kandas**. In the north people know the story above all from the *Ramcharitmanas* of **Tulsidas**, in Awadhi.
**It gives the dancer:** duty and loyalty. Every person has one clear nature.
**Scenes for Kathak:** the breaking of the bow, Kevat washing Rama's feet, the golden deer, the theft of Sita, Jatayu's fight, Hanuman in Lanka.
@ mahabharata | Mahabharata | महाभारत | the great story of the Bharatas | vachika-draupadi
**Poet:** Vyasa, in Sanskrit. With about 100,000 verses in eighteen **parvas** it is the longest epic of the world. The Bhagavad Gita is a part of it.
**It gives the dancer:** conflict. Good people do wrong, and the right way is hard to find.
**Scenes for Kathak:** the game of dice, Draupadi's sari, the death of Abhimanyu, the chariot of Krishna and Arjuna. **Arjuna** himself taught dance, disguised as Brihannala.
@ bhagavata | Bhagavata Purana | भागवत पुराण | the book of devotion | vachika-yashoda
**Poet:** Vyasa, by tradition. It has twelve books. The **tenth** tells the life of Krishna and is the one dancers love.
**It gives the dancer:** bhakti, and all of Krishna's play.
**Scenes for Kathak:** the butter thief, Kaliya, Govardhan, and the five chapters of the **raas** on the full moon night.
@ gita-govinda | Gita Govinda | गीत गोविन्द | the song of the cowherd | nayika-parting
**Poet:** Jayadeva, 12th century, in Sanskrit. It has twelve parts and twenty-four songs, the **ashtapadis**. Jayadeva names a raga and a taal for each.
**It gives the dancer:** shringara as a path to God. Radha waits, doubts, is angry and forgives. All the ashtanayikas can be found in it.
**Scenes for Kathak:** Krishna in the spring forest, the message of the sakhi, the meeting.
~end
# The Four Compared
| Work | Poet | Main rasa | Hero |
| Ramayana | Valmiki | Karuna and Vira | Rama, Dhirodatta |
| Mahabharata | Vyasa | Vira, ending in Shanta | the Pandavas |
| Bhagavata Purana | Vyasa | Bhakti and Shringara | Krishna |
| Gita Govinda | Jayadeva | Shringara | Krishna and Radha |
# How to Use Them
Do not dance the whole book. Choose **one moment** in which something changes: the arrow leaves the bow, the sari does not end, the flute falls silent. That is what gat bhav is made of.
# Try It
Choose one scene from each work. Write one sentence for each: who changes, and how?
> Ramayana teaches duty, Mahabharata conflict, Bhagavata devotion, and Gita Govinda love.
`, [['Gita Govinda, Wikipedia','https://en.wikipedia.org/wiki/Gita_Govinda']]);

C('puranic-dance', 'Dance in Mythological Literature', 'पौराणिक साहित्य में नृत्य', 'Where the gods and heroes of the old stories dance.', `
In the old stories dance is not a pastime. The gods dance to **create**, to **destroy**, to **trick** and to **rejoice**. When you write about dance in mythological literature, name the text and the scene.
~photo shiva | Shiva dances, and the gods play for him.
~slides Who dances, and why
@ nataraja | Shiva, the Nataraja | शिव नटराज | the dance of the world | tandava-ananda
Shiva is the first dancer. His **tandava** creates, keeps and dissolves the world. In grief for Sati he danced the terrible dance that shook the universe. He taught his dance through his attendant **Tandu**.
@ parvati | Parvati | पार्वती | the giver of lasya | parvati-lasya
Parvati answered with **lasya**, soft and full of love. She taught it to **Usha**, the daughter of Banasura. Usha taught the women of Dwarka, and from there it reached the whole land.
@ mohini | Mohini | मोहिनी | the dance that tricks | lasya-lalita
Vishnu became the enchantress **Mohini** to take the amrita from the demons. In another story the demon **Bhasmasura** could burn whatever he touched. Mohini made him copy her dance, step by step, until he put his hand on his own head.
@ krishna | Krishna | कृष्ण | the raas | aharya-krishna
In the **Bhagavata Purana** Krishna dances the raas with the gopis, and each one believes that he dances only with her. He also dances on the hoods of the snake **Kaliya** until the river is free.
@ apsaras | The apsaras | अप्सराएँ | the dancers of Indra | first-performance
**Urvashi, Menaka, Rambha** and **Tilottama** dance at the court of Indra. Bharata's troupe performed there too. The musicians are the **Gandharvas**.
@ arjuna | Arjuna | अर्जुन | the warrior as a dance teacher | guru-student
In the **Mahabharata** Arjuna learned music and dance from the Gandharva **Chitrasena**. Later, in the year of hiding, he lived as **Brihannala** and taught dance to princess **Uttara**.
~end
# Texts and Their Scenes
| Text | Dance in it |
| Shiva Purana | Shiva's tandava |
| Bhagavata Purana | the raas, the dance on Kaliya |
| Vishnudharmottara Purana | a whole part about dance, and its bond with painting |
| Harivamsha | group dances of Krishna's people |
| Mahabharata | Arjuna as Brihannala |
| Ramayana | the palaces of Ayodhya and Lanka full of music and dance |
# What the Stories Teach
- Dance is **divine**: it begins with the gods.
- Dance is for **everyone**: gods, warriors, cowherds and princesses all learn it.
- Tandava and lasya **belong together**, like Shiva and Parvati.
# Try It
Dance the end of Bhasmasura. You are Mohini, who leads, and then the demon, who copies one moment later. Let him be proud until the last beat.
> Shiva creates, Parvati softens, Mohini tricks, Krishna rejoices, Arjuna teaches.
`);

C('prachin-kaal', 'Dance in the Ancient Period', 'प्राचीन काल में नृत्य', 'Finds, books and events from the oldest times.', `
How do we know that people danced thousands of years ago? From **objects** that came out of the earth, from **books** and from **buildings**. Here are the events and finds that you can name in an examination.
~pic theatre-built | The Natyashastra describes even the building of the theatre.
# Step by Step Through Time
| When | What | Why it matters |
| Stone age | dancing figures painted in the rock shelters of **Bhimbetka** | the oldest pictures of dance in India |
| about 2500 BCE | the bronze **Dancing Girl** of Mohenjo-daro | one hand on the hip, sure of herself, with bangles up the arm |
| Vedic age | the **Rigveda** compares Ushas, the dawn, with a dancer | dance was known and admired |
| Vedic age | dance in the open and at rituals, with the veena, flute and drum | dance belonged to life and worship |
| about 5th to 4th century BCE | **Panini** mentions the *Nata Sutras* of Shilalin and Krishashva | there were rule books for performers before Bharata |
| 2nd to 1st century BCE | dancers carved at **Bharhut** and **Sanchi** | dance was part of Buddhist festivals |
| about 200 BCE to 200 CE | Bharata's **Natyashastra** | the first complete book of theatre, dance and music that we have |
| about 3rd century BCE | the **Jogimara and Sitabenga** caves in Chhattisgarh | often called one of the oldest theatres of India |
| 4th to 6th century CE | the **Gupta** age, and Kalidasa | in *Malavikagnimitra* two dance teachers hold a contest |
# Three Events to Tell
~slides Three scenes
@ mohenjo | The Dancing Girl | मोहनजोदड़ो की नर्तकी | bronze, only about ten centimetres high
She was found in 1926. Nobody can prove that she danced. The name was given by the archaeologists, because she stands like someone waiting for her turn.
@ first-play | The first play | प्रथम नाट्य | from the Natyashastra | first-performance
Bharata's hundred sons showed the victory of the gods at Indra's banner festival. The demons were hurt and stopped the play. So the theatre got a protected house, and drama got its rule: it belongs to **all** three worlds. Read [the whole story](#foundations--first-performance).
@ malavika | The contest of Malavika | मालविका की परीक्षा | from a play by Kalidasa | temple-audience
Two teachers of the king's court quarrel over who is better. Each has to show a **pupil**. The judge says that a teacher is proved by what the pupil can do. Malavika dances and wins.
~end
# And Kathak?
The word *kathaka*, a teller of stories, stands in ancient texts. The **dance form** we know grew much later. Say it exactly like that: old roots, younger form. More is in [History of Kathak](#more--history).
> Bhimbetka, Mohenjo-daro, Rigveda, Panini, Bharhut, Natyashastra, Kalidasa.
`, [['Dance in India, Centre for Cultural Resources and Training','https://ccrtindia.gov.in/']]);

C('gatbhav-katha', 'Telling a Gat Bhav, Step by Step', 'गत भाव का क्रमबद्ध वर्णन', 'How to describe the events and situations of a gat bhav.', `
In a **gat bhav** one dancer tells a whole story and plays every role, without words. The examination asks you to **describe one in order**: what happens, who acts and what they feel. Here is a method and an example.
~photo ghunghat | A gat begins with one clear image, such as a veil.
# The Method
- **Name** the story and where it comes from.
- **Set the place** with two or three hastas: a river, trees, morning.
- **Bring in the first person** with a walk, the gat nikas.
- Change role with a **palta**. Each person has a height, a walk and a look of their own.
- **Tell the events** one after another, each in one or two lines.
- Reach the **turning point**. Stay there longer than anywhere else.
- **Close** on sam with a pose that sums up the story.
# An Example: Makhan Chori, the Butter Thief
~photo butter | Little Krishna and the butter pot.
| Step | Event | How it is shown | Feeling |
| 1 | Morning in Gokul. Yashoda churns butter. | both hands pull the rope in turn | calm, busy |
| 2 | She hangs the pot high and goes for water. | she looks up, ties a knot, takes the pitcher | care |
| 3 | *Palta.* Krishna peeps round the door. | small steps, quick eyes | mischief |
| 4 | He cannot reach the pot. | on his toes, the hand falls short | longing |
| 5 | He calls his friends and climbs on their backs. | he waves, climbs, wobbles | excitement |
| 6 | He breaks the pot with a stone and eats. | throw, catch, lick the fingers | joy |
| 7 | *Palta.* Yashoda comes back. | she stops at the door, the eyes travel | surprise, anger |
| 8 | *Palta.* Krishna hides his hands and shakes his head. | wide innocent eyes, butter on the lip | fear and charm |
| 9 | Yashoda lifts the stick, sees his face, and it falls. | the arm sinks | anger melts to love |
| 10 | She takes him in her arms. | embrace on sam | vatsalya |
# How to Write It
Write in the present tense, one event after another. Name the **bhava** at each step. Close with the **rasa** of the whole: here it is **vatsalya**, with hasya on the way.
# Other Stories in Ten Steps
- **Panghat:** the gopis fetch water, and Krishna breaks the pitcher.
- **Kaliya Daman:** the ball falls into the river, the snake, the dance on its hoods.
- **Govardhan Lila:** Indra's rain, the mountain on one finger, the pride of Indra falls.
- **Draupadi Cheer Haran:** the dice, the sabha, the prayer, the endless sari.
# Try It
Take Govardhan Lila and fill the four columns yourself. Where is the turning point?
> Place, person, palta, event, turning point, close on sam.
`);

C('hasta-tulana', 'Hastas in Two Books', 'हस्तों का तुलनात्मक अध्ययन', 'The hand gestures of the Natyashastra and the Abhinaya Darpana compared.', `
Both great books teach **hastas**, and most names are the same. But the numbers, some shapes and some uses are different. A comparative study shows both the agreement and the difference.
~pic sage-writing | Two authors, about a thousand years apart, describe the same hands.
# The Numbers
| | Natyashastra | Abhinaya Darpana |
| Author | Bharata | Nandikeshvara |
| Asamyukta, one hand | 24 | 28 |
| Samyukta, both hands | 13 | 23 |
| Nritta hastas | 30, a long list of their own | 13, chosen from the other hands |
| Written for | the whole theatre | the dancer |
# One Hand: What Both Have
Pataka, Tripataka, Kartarimukha, Ardhachandra, Arala, Shukatunda, Mushti, Shikhara, Kapittha, Katakamukha, Suchi, Padmakosha, Sarpashirsha, Mrigashirsha, Kangula, Alapadma, Chatura, Bhramara, Hamsasya, Hamsapaksha, Sandamsha, Mukula and Tamrachuda.
# One Hand: The Difference
| Only in the Natyashastra list | Only in the Abhinaya Darpana list |
| Urnanabha, the spider | Ardhapataka |
| | Mayura |
| | Chandrakala |
| | Simhamukha |
| | Trishula |
The Natyashastra calls Alapadma also **Alapallava**, and Katakamukha is called **Khatakamukha**.
# Both Hands
| In both books | Only in the Natyashastra | Only in the Abhinaya Darpana, examples |
| Anjali, Kapota, Karkata, Svastika, Dola, Pushpaputa, Utsanga | Khatakavardhamana, Nishadha, Makara, Gajadanta, Avahittha, Vardhamana | Shivalinga, Shakata, Shankha, Chakra, Samputa, Pasha, Kilaka, Matsya, Kurma, Varaha, Garuda, Nagabandha, Khatva, Bherunda |
Katakavardhana in the Abhinaya Darpana is close to Khatakavardhamana.
# Shape and Use
- **Shapes** agree mostly, and small details differ, such as the bend of a thumb.
- **Uses** in the Natyashastra come from the theatre: characters, actions, states.
- **Uses** in the Abhinaya Darpana come as short lists in verse, easy to learn by heart.
- The Abhinaya Darpana adds groups for **gods, avatars, planets, castes and relatives**. The Natyashastra has no such groups.
# In Kathak
Kathak never used hastas as strictly as some other styles. Its hands are softer and closer to daily life. Teachers use the Abhinaya Darpana for names and for the examination, and the living tradition for the stage.
# Please Note
Editions of both books differ, so another teacher may count 27 or 28, or 23 or 24. Name the edition or the book you learned from.
# Try It
Show Pataka and speak three uses from each book. Which list sounds like a play, and which like a dance?
> Natyashastra 24 and 13, Abhinaya Darpana 28 and 23.
`);

C('nayika-jaati', 'Nayikas by Jaati', 'जाति भेद की नायिकाएँ', 'Padmini, Chitrini, Shankhini and Hastini.', `
Poets sorted nayikas in many ways. The division by **jaati**, or type, names four kinds. It does not come from the Natyashastra. It comes from later books about love, such as the **Ratirahasya**, and from poets such as **Keshavdas** in his *Rasikapriya* of 1591.
~pic nayika-svadhina | The poets painted types. A dancer turns them into a person.
~slides The four types
@ padmini | Padmini | पद्मिनी | like a lotus | nayika-svadhina
The lotus woman. She is gentle, graceful, truthful and devout, with a soft voice. Her walk is like that of a swan.
**For the dancer:** slow, flowing gait, lowered eyes, Alapadma and Hamsasya.
@ chitrini | Chitrini | चित्रिणी | like a picture | nayika-vasaka
The artistic woman. She loves music, dance, poetry, perfume and pretty things. She is lively, and her eyes are quick.
**For the dancer:** playful glances, light steps, a mirror, a veena, a brush.
@ shankhini | Shankhini | शंखिनी | like a conch | nayika-khandita
The passionate woman. She is proud, clever and quick to anger. She says what she thinks.
**For the dancer:** a firm walk, a raised eyebrow, sudden turns.
@ hastini | Hastini | हस्तिनी | like an elephant | nayika-kalaha
The strong and earthy woman. She is heavy in her walk, loud, and enjoys food and comfort.
**For the dancer:** broad steps, open gestures, humour.
~end
# The Four Compared
| Jaati | Image | Nature | Gait |
| Padmini | lotus | gentle, truthful | swan |
| Chitrini | picture | artistic, lively | light |
| Shankhini | conch | proud, passionate | firm and quick |
| Hastini | elephant | earthy, strong | heavy |
# With the Other Divisions
Your syllabus names five ways to sort the nayikas. The others are in the library: [by dharma, age and prakriti](#nayika--nayika-classifications) and [by situation](#nayika--ashtanayika).
| Division | Types |
| Dharma | Svakiya, Parakiya, Samanya |
| Aayu, age | Mugdha, Madhya, Praudha, also called Pragalbha |
| Prakriti | Uttama, Madhyama, Adhama |
| Jaati | Padmini, Chitrini, Shankhini, Hastini |
| Avastha, situation | the eight nayikas |
# A Word About These Lists
Men wrote them, in another age, and they describe women by body and manner. Nobody has to believe that people come in four kinds. On the stage they are useful as **characters**, just as the brave prince and the proud demon are.
# Try It
Walk to the well as each of the four. Change only the weight and the speed. Can a friend guess who you are?
> Lotus, picture, conch, elephant: Padmini, Chitrini, Shankhini, Hastini.
`, [['Rasikapriya, Wikipedia','https://en.wikipedia.org/wiki/Rasikapriya']]);

HUB.list.at(-1).quiz = [
['Which poet wrote the ashtapadis?',['Tulsidas','Jayadeva','Surdas'],1,'They are the songs of his Gita Govinda.'],
['Which song belongs to the rainy season?',['Kajri','Chaiti','Hori'],0,'Chaiti belongs to Chaitra and hori to Phalgun.'],
['What is joined in a chaturang?',['Four taals','Khyal words, tarana, sargam and drum bols','Four ragas'],1,'Chatur is four, rang is colour.'],
['Which avatar carried Mount Mandara on his back?',['Kurma','Varaha','Matsya'],0,'The gods and demons churned the ocean of milk.'],
['How many steps of land did Vamana ask for?',['One','Three','Seven'],1,'The third step fell on Bali\'s own head.'],
['Which book of the Bhagavata Purana tells the life of Krishna?',['The first','The tenth','The twelfth'],1,'The raas is told there in five chapters.'],
['Who taught dance to princess Uttara?',['Arjuna as Brihannala','Krishna','Chitrasena'],0,'Chitrasena had been Arjuna\'s own teacher.'],
['How did Mohini defeat Bhasmasura?',['With an arrow','He copied her dance and touched his own head','She hid the amrita'],1,'Whatever he touched was burnt.'],
['Where was the bronze Dancing Girl found?',['Sanchi','Mohenjo-daro','Bhimbetka'],1,'She is about 4,500 years old.'],
['In Malavikagnimitra, how is a teacher judged?',['By his own dance','By what the pupil can do','By his age'],1,'Malavika dances for her teacher and wins.'],
['How many single-hand hastas has the Abhinaya Darpana?',['24','28','23'],1,'The Natyashastra has 24.'],
['Which hasta is in the Natyashastra list but not among the 28?',['Urnanabha','Mayura','Trishula'],0,'Urnanabha is the spider.'],
['Which jaati nayika loves music, painting and poetry?',['Hastini','Chitrini','Shankhini'],1,'Chitra is a picture.'],
['What does a palta do in a gat bhav?',['It ends the story','It changes the role','It slows the laya'],1,'With a turn the dancer becomes the next person.']];
}
