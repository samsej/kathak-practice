// Every question of the quizzes and of the exam practice, in three grades. asks.js makes the sets.
//   # section--chapter, or section--chapter--item: the questions below belong there. # @level: only that level of the syllabus asks them
//   grade | question | the right answer | wrong | wrong | why | where else it belongs, with a space between the places
//   grade: 1 easy, a word or a fact that stands out on the page; 2 medium, a detail or a difference; 3 hard, a finer detail, a list or a sum
//   a * behind the grade: we are not sure of the answer. The student sees a note, and the teacher finds the question in the menu under Questions and answers (admin.js)
//   # %level, or %level:1 and %level:2 for its two papers: facts that past papers of the examination asked (November 2024, April 2025)
//   grade | a statement | True | False | | why      a line with two answers is a true or false question
// The answers are mixed before they are shown, so the right one always stands first here. Every answer is on a page of this site.
window.QUESTIONS = String.raw`
# foundations--origination
1 | Who taught the Natya Veda to his hundred sons? | Bharata | Tandu | Indra | Brahma gave it to him.
1 | Why was the fifth Veda made? | As something everyone could see and hear | As a secret for priests | To train soldiers | Not everyone was allowed to study the Vedas.
1 | How many Vedas gave a part of themselves to the Natya Veda? | Four | Two | Five | Rig, Sama, Yajur and Atharva each gave one gift.
2 | From which Veda did Brahma take song? | Sama Veda | Rig Veda | Atharva Veda | The Sama Veda is the Veda of chant.
2 | What did Brahma take from the Yajurveda? | Abhinaya, expression | Gita, song | Rasa, feeling | Song came from the Samaveda and rasa from the Atharvaveda.
2 | Whom did Brahma create to perform the graceful style? | The apsaras | The Gandharvas | The Vighnas | Bharata's sons had begun with the other three styles.
3 | Which gift came from the Atharvaveda? | Rasa | Pathya, the spoken word | Abhinaya | Pathya came from the Rigveda and abhinaya from the Yajurveda.
3 | In which age is the story of the fifth Veda set? | Treta Yuga | Satya Yuga | Kali Yuga | It is the second of the four ages.
3 | Which two musicians joined Bharata's sons? | Svati and Narada | Chitrasena and Tandu | Madhu and Kaitabha | Svati is linked with the drums.
# foundations--first-performance
1 | What was the Jarjara? | Indra's staff, protector of the stage | A drum | A kind of dance | Indra used it to drive back the spirits.
1 | Why were the demons offended by the first play? | The play showed them losing | They were not fed | It was too long | Brahma later told them drama does not take sides.
2 | What did Brahma want built after the attack on the first play? | A playhouse | A palace | A bridge | A god guarded each part of it.
2 | At which festival was the first play given? | Indradhvaja, the festival of Indra's banner | Holi | Navratri | It celebrated the victory of the gods.
2 | Who built the first theatre? | Vishvakarma | Kubera | Tandu | He is the architect of the gods.
2 | Which guardian watches the south? | Yama | Varuna | Vayu | Varuna guards the west and Vayu the north-west. | mudras--dikpala-hasta
3 | What is a nandi at the start of a play? | A blessing in verse | A drum solo | A green room | Bharata opened the first play with it.
3 | What did Brahma tell the angry asuras about drama? | It takes no side and shows the whole world | It is only for the gods | It will never show them again | Drama belongs to all three worlds.
3 | Which direction does Nirriti guard? | South-west | North-east | South-east | Ishana has the north-east and Agni the south-east. | mudras--dikpala-hasta
# foundations--bhumi-pranam
1 | Why do dancers touch the ground before dancing? | To ask pardon and give thanks | To warm up their hands | To count the beats | It is called bhumi pranam.
1 | When does a dancer do bhumi pranam? | Before and after class | Only on stage | Only on holidays | It frames the practice.
1 | Whose version of bhumi pranam should you learn? | Your teacher's | Any version you find online | Neither | The steps and words differ between schools.
2 | At which height are the joined hands held for the guru? | Before the face | Above the head | At the waist | Above the head is for the divine, and the chest is for everyone present.
3 | Which word means asking pardon? | Kshama | Ekagrata | Kritagyata | Ekagrata is a settled mind and kritagyata is giving thanks.
# foundations--tandava
1 | Tandava is named after whom? | Tandu | Parvati | Bharata | Tandu taught Shiva's dance to Bharata.
1 | To which god does tandava belong? | Shiva | Vishnu | Indra | Lasya belongs to Parvati.
2 | Which tandava shows Shiva as Nataraja in a ring of flames? | Ananda Tandava | Gauri Tandava | Sandhya Tandava | It is the dance of bliss.
2 | When is Sandhya Tandava danced? | At twilight | At midnight | At the end of an age | Sandhya is the hour when day and night meet.
2 | Which rasas suit tandava best? | Vira, raudra and adbhuta | Shringara and hasya | Shanta and karuna | It is strong, wide and full of rhythm.
3 | What does the small figure under Nataraja's foot stand for? | Ignorance | Time | The earth | He is called Apasmara.
3 | In which tandava does Shiva destroy three cities with one arrow? | Tripura Tandava | Uma Tandava | Samhara Tandava | The dancer takes the archer's stance, alidha.
3 | Which of Shiva's five acts is anugraha? | Grace | Making | Dissolving | Srishti is making and samhara is dissolving.
3 | Which popular name is not in the best-known list of seven tandavas? | Rudra Tandava | Kalika Tandava | Gauri Tandava | Many teachers use it for every fierce tandava.
# foundations--lasya
1 | Which piece leans toward lasya? | A soft thumri | A forceful paran | Neither | Lasya is soft, curved and flowing.
1 | To whom does lasya belong? | Parvati | Shiva | Brahma | She is remembered as the giver of lasya.
2 | Which lasya shows the love of a mother? | Vatsalya Lasya | Lalita Lasya | Karuna Lasya | Yashoda and little Krishna are the best-known example.
2 | With which root is the word lasya linked? | Las, to shine or play | Tal, a base | Bhu, to become | Bhu is the root of bhava.
3 | What is churita lasya? | The dance of a loving pair | A dance of farewell | A solo prayer | Yauvata is the charm of one dancer alone.
3 | In bhakti, which attitude is that of a beloved? | Madhurya | Dasya | Sakhya | Dasya is a servant and sakhya a friend.
# foundations--tandava-vs-lasya
1 | Who needs both tandava and lasya? | Every dancer | Only men | Only women | Kathak moves between them within minutes.
2 | Which pair belongs to lasya in Kathak? | Thaat and gat nikas | Paran and Shiv stuti | Chakkardar and tihai | Parans and Shiv stutis lean to tandava.
3 | Which form of Shiva is half himself and half Parvati? | Ardhanarishvara | Nataraja | Ishana | It is the best picture of the two energies in one body.
# texts--natyashastra
1 | Who is credited with the Natyashastra? | Bharata | Nandikeshvara | Tandu | More than one person may have written it.
1 | Which famous idea comes from the Natyashastra? | Rasa | Gharana | Ghungroo | Rasa is the flavour of feeling.
1 | In which language is the Natyashastra written? | Sanskrit | Braj Bhasha | Tamil | Most of it is in verse.
2 | About how many verses has the Natyashastra? | 6,000 | 324 | 100,000 | They fill 36 chapters.
2 | How many chapters has the Natyashastra in most copies? | 36 | 12 | 108 | Some copies count 37.
2 | Who wrote the great commentary on the Natyashastra? | Abhinavagupta | Jayadeva | Sharngadeva | It is called the Abhinavabharati.
2 | What is a karana? | Hands, body and feet moving as one unit | A song at an exit | A kind of theatre | Bharata names 108 of them.
3 | How many karanas and angaharas does Bharata name? | 108 and 32 | 32 and 108 | 64 and 24 | An angahara is a chain of karanas.
3 | Which three shapes of theatre does the Natyashastra describe? | Oblong, square and triangular | Round, oval and square | Open, closed and covered | The green room lies behind the stage.
3 | When do most scholars place the Natyashastra? | About 200 BCE to 200 CE | About 1000 CE | About 1300 to 1500 CE | It probably grew over several generations.
3 | How many kinds of play are in the dasharupaka? | Ten | Four | Eight | Dasha means ten.
# texts--abhinaya-darpana
1 | What does Abhinaya Darpana mean? | The mirror of gesture | The fifth Veda | The science of theatre | Darpana is a mirror.
1 | Where the hand goes, what follows first? | The eyes | The feet | The voice | Then the mind, then feeling, then rasa.
1 | Who is the author of the Abhinaya Darpana? | Nandikeshvara | Bharata | Birju Maharaj | Its date is uncertain.
1 | Which kind of abhinaya fills most of the Abhinaya Darpana? | Angika, the body | Aharya, the costume | Vachika, the voice | It is a handbook of head, eyes, neck, hands and feet.
2 | About how many verses has the Abhinaya Darpana? | 324 | 6,000 | 1,500 | It is short enough to learn by heart.
2 | "Where the mind is, there is …" What follows? | Bhava | The hand | The foot | Hand, eye, mind, bhava, rasa.
3 | Who made the Abhinaya Darpana known in English in 1917? | Ananda Coomaraswamy and D. Gopalakrishnayya | Rukmini Devi and E. Krishna Iyer | Bhatkhande and Paluskar | The title was The Mirror of Gesture.
3 | At the opening of the Abhinaya Darpana, who asks Nandikeshvara to teach him? | Indra | Arjuna | Bharata | He wants to defeat a rival dancer.
# texts--beyond-the-classics
1 | Which poet wrote the Gita Govinda? | Jayadeva | Bharata | Tulsidas | He lived in the 12th century.
2 | Who wrote the Sangita Ratnakara? | Sharngadeva | Dhananjaya | Nandikeshvara | He lived at the Yadava court of Devagiri.
2 | Which book gives clear definitions of the nayaka and nayika? | Dasharupaka | Hastalakshana Deepika | Abhinaya Chandrika | Dhananjaya wrote it in the 10th century.
2 | Which old Tamil work tells of the dancer Madhavi? | Silappadikaram | Gita Govinda | Rasikapriya | Its author is Ilango Adigal.
3 | Who wrote the Nritta Ratnavali? | Jaya Senapati | Maheshvara Mahapatra | Ilango Adigal | He was a commander of the Kakatiya army.
3 | Which book teaches that a painter must first understand dance? | Vishnudharmottara Purana | Sangita Ratnakara | Dasharupaka | It has long passages on dance, painting and sculpture.
3 | Which book gives the 24 basic hands of Kathakali? | Hastalakshana Deepika | Abhinaya Chandrika | Nritta Ratnavali | It is known from Kerala.
3 | About which dance does the Abhinaya Chandrika speak? | The dance of Odisha | The dance of Assam | The dance of Kerala | Maheshvara Mahapatra wrote it.
# texts--natyashastra-vs-abhinaya-darpana
1 | Which is shorter, the Natyashastra or the Abhinaya Darpana? | Abhinaya Darpana | Natyashastra | Neither | It has about 324 verses.
1 | Which book covers building a stage and writing plays? | Natyashastra | Abhinaya Darpana | Neither | It covers all of theatre.
1 | Which of the two books covers the whole theatre? | Natyashastra | Abhinaya Darpana | Neither | The Abhinaya Darpana keeps to the dancer's body.
2 | How many single-hand gestures are in the Abhinaya Darpana? | 28 | 13 | 24 | The Natyashastra lists 24.
2 | How many joined hands does the Abhinaya Darpana name? | 23 | 13 | 28 | The Natyashastra has 13.
3 | How many glances does each book give? | Natyashastra 36, Abhinaya Darpana 8 | Natyashastra 8, Abhinaya Darpana 36 | Both 24 | Name the book when you give a number.
3 | How many head movements does the Natyashastra give? | 13 | 9 | 28 | The Abhinaya Darpana has 9.
# dances--bharatanatyam
1 | Which dance is known for the half-sitting stance araimandi? | Bharatanatyam | Kathak | Manipuri | Kathak stands upright, and Manipuri moves in rounded lines.
2 | What is a bani in Bharatanatyam closest to in Kathak? | A gharana | A tihai | A theka | Both are schools of style handed down from guru to student.
2 | Who founded Kalakshetra in 1936? | Rukmini Devi Arundale | T. Balasaraswati | Vallathol | Vallathol founded Kerala Kalamandalam in 1930.
2 | What was Bharatanatyam called in the temples and courts? | Sadir | Rahas | Sankirtana | It was also called dasi attam.
3 | Who arranged the order of items still used in the margam? | The Thanjavur Quartet | The Jhaveri sisters | The Jayantika group | They were four brothers at the Thanjavur court.
3 | What does nattuvangam mean? | Leading with cymbals and spoken syllables | A pleated costume | A temple dance hall | The guru leads the recital with it.
# dances--kathak
1 | Which music does Kathak use? | Hindustani | Carnatic | Borgeet | Tabla, sarangi and harmonium are typical. | more--what-makes-kathak
1 | What does the word Kathak come from? | Katha, a story | Kathin, difficult | Katar, a dagger | Whoever tells a story is a Kathak. | vichar--parichay more--what-makes-kathak
1 | From which part of India does Kathak come? | North India | Kerala | Tamil Nadu | It is the classical dance of the north. | vichar--parichay more--what-makes-kathak
1 | What does a Kathak dancer wear on the ankles? | Ghungroo | Kumil | Kajal | The bells make each beat heard. | vichar--parichay more--what-makes-kathak more--music-dress
2 | What does the lehra do for a Kathak dancer? | It repeats every cycle and keeps the taal | It tells the story in words | It gives light to the stage | A sarangi or harmonium usually plays it. | more--music-dress
2 | Which of these groups are all Kathak gharanas? | Lucknow, Jaipur, Banaras | Vazhuvoor, Pandanallur, Thanjavur | Maharas, Kunjaras, Vasantaras | The second group are banis of Bharatanatyam. | vichar--parichay
2 | Which are the three brothers of the Lucknow gharana? | Achchan, Lachhu and Shambhu Maharaj | Jailal, Sundar and Durga | Hari, Hanuman and Narayan | They were the sons of Kalika Prasad.
3 | Which pair were teachers and choreographers of modern Kathak? | Rohini Bhate and Kumudini Lakhia | Balasaraswati and Kamala | Kanak Rele and Bharati Shivaji | The others belong to Bharatanatyam and Mohiniyattam.
# dances--kathakali
1 | From which state does Kathakali come? | Kerala | Odisha | Assam | Katha is story and kali is play.
2 | What does a green face mean in Kathakali? | A noble character | A demoness | A hunter | It is called paccha. Rama, Krishna and Arjuna wear it.
2 | Who tells the story in words in Kathakali? | The singers | The actors | The drummers | The actors do not speak.
3 | What does katthi make-up show? | A proud and wicked character | A sage | A demoness | Ravana is the typical katthi role.
3 | Who founded Kerala Kalamandalam in 1930? | The poet Vallathol | Swathi Thirunal | Kalamandalam Gopi | It saved the art from decline.
# dances--mohiniyattam
1 | Which dance comes from Kerala and is almost all lasya? | Mohiniyattam | Bharatanatyam | Kathakali | Kathakali is also from Kerala, but it is a powerful dance drama.
2 | What are the colours of the Mohiniyattam dress? | Off-white with gold | Red with silver | Green with mirrors | The hair is tied at the side with jasmine.
3 | Which ruler of Travancore supported Mohiniyattam? | Swathi Thirunal | Bhagyachandra | Chakradhar Singh | He was also a composer, in the 19th century.
# dances--kuchipudi
1 | In which dance does the performer stand on the rim of a brass plate? | Kuchipudi | Odissi | Sattriya | The item is called tarangam.
2 | What is the item on a brass plate called? | Tarangam | Pallavi | Borgeet | Sometimes there is a pot of water on the head as well.
3 | With which play is Siddhendra Yogi linked? | Bhama Kalapam | Ankiya Nat | Meghaduta | It tells of proud Satyabhama.
# dances--odissi
1 | What is tribhanga? | A pose with three bends | A drum | A kind of song | Neck, waist and knee bend. It is the best-known pose of Odissi.
2 | Which square, strong stance belongs to Odissi? | Chauka | Araimandi | Samapada | Tribhanga is its other famous stance.
2 | Who were the gotipuas? | Boys who danced dressed as girls | Temple musicians | Monks of Assam | They danced outside the temple. The maharis danced inside.
3 | What was Jayantika? | A group that rebuilt Odissi in the 1950s | A temple at Puri | A silver crown | Gurus and scholars worked together in it.
# dances--manipuri
2 | Why do Manipuri dancers seem to float? | Soft steps and a stiff round skirt | High leaps and bells | Long silver nails | No bells are worn on the ankles.
3 | Who staged the Ras Lila in Manipur, by tradition in 1779? | King Bhagyachandra | Sankardev | Swathi Thirunal | He is said to have seen it in a dream.
3 | Which is the oldest root of Manipuri? | Lai Haraoba | Pung cholom | Kartal cholom | It is a festival dance for the old gods of the land.
# dances--sattriya
1 | Which dance grew up in the monasteries of Assam? | Sattriya | Manipuri | Odissi | The monasteries are called sattras.
2 | Who began the tradition of Sattriya? | Sankardev | Siddhendra Yogi | Tagore | He spread devotion to Krishna in Assam.
3 | In which year was Sattriya recognised as a classical dance? | 2000 | 1930 | 1964 | The Sangeet Natak Akademi recognised it.
# dimensions--dimensions-introduction
1 | Which is pure dance without a story? | Nritta | Nritya | Natya | Nritta is rhythm and line alone.
1 | Which is dance with feeling and meaning? | Nritya | Nritta | Laya | Rhythm is joined with expression.
2 | Which dimension uses no abhinaya? | Nritta | Nritya | Natya | The Abhinaya Darpana calls it dance without bhava.
2 | Which of the three did the Natyashastra describe first? | Natya | Nritta | Nritya | It is a book about the theatre.
3 | A dancer walks as Radha, lifts the veil and becomes Krishna, without a word. Which dimension is this mostly? | Nritya | Nritta | Natya | It has meaning and feeling, but no spoken play.
3 | Which row goes from pure movement to full drama? | Tukda, thumri, dance drama | Thumri, tukda, dance drama | Dance drama, thumri, tukda | That is nritta, nritya and natya.
3 | What turns the same tatkar from nritta into nritya? | A meaning, such as rain or a train | A faster speed | A longer tihai | Nritta has no meaning of its own.
3 | Why does a kavitt stand between two dimensions? | It has the sound of nritta and the picture of nritya | It has no words and no rhythm | It needs a separate actor for each role | It joins bols and meaning.
3 | Which dimension do characters, plot and dialogue belong to? | Natya | Nritta | Nritya | All four kinds of abhinaya are used in it.
# dimensions--nritta
1 | Which of these is nritta? | Tatkar | Thumri | Gat bhav | The other two carry a meaning.
2 | A dancer performs a fast tihai with a calm face. Which dimension is it? | Nritta | Nritya | Natya | There is rhythm and line, but no story.
2 | What does angashuddhi mean? | Clean lines of the body | Speed of the feet | Sweetness of voice | It is one of the things to look for in nritta.
2 | Which item of Bharatanatyam is nritta? | Tillana | Padam | Javali | Padam and javali are sung with abhinaya.
3 | Which nritta item of Odissi unfolds slowly with raga and taal? | Pallavi | Kalasam | Chali | Kalasams belong to Kathakali and chali to Manipuri.
3 | What are kalasams in Kathakali? | Danced passages between the lines of a song | Crowns of the heroes | Lamps on the stage | They are its nritta.
# dimensions--nritya
1 | A thumri is mostly which? | Nritya | Nritta | Neither | It joins gesture and face to rhythm.
1 | Which of these is nritya in Kathak? | Thumri | Tatkar | Tihai | A thumri is a song shown with abhinaya.
2 | What is sanchari in nritya? | A small story that grows out of one line | A very fast tihai | The opening prayer | The same line is sung again while the dancer shows a new side.
2 | Which list holds only nritya items of Kathak? | Thumri, bhajan, gat bhav | Tatkar, tukra, paran | Tihai, ladi, thumri | Tatkar, tukra, paran, tihai and ladi are nritta.
3 | Which item of Sattriya is dance to a song? | Gitar nach | Mati akhara | Ramdani | Mati akhara are its exercises.
3 | Which nritya item belongs to Bharatanatyam? | Varnam | Gat nikas | Kalapam | It joins pure dance with abhinaya on a song.
# dimensions--natya
1 | What does natya add? | Characters and a plot | More bells | Silence | Natya is drama.
1 | Which word means drama with characters and plot? | Natya | Nritta | Laya | Natya uses all four kinds of abhinaya.
2 | Which dance style is natya from start to finish, with one actor for each role? | Kathakali | Mohiniyattam | Odissi | Kathakali is a dance drama.
2 | Which abhinayas are at work in natya? | All four | Only angika | Only vachika | Body, voice, costume and true feeling serve the story.
2 | How does one Kathak dancer play a whole drama? | A palta changes the character | A curtain falls after each line | Others speak for the dancer | Height, walk and eyes change with the turn.
3 | Which form of Kuchipudi is natya with spoken lines? | Kalapam | Tarangam | Tillana | Yakshagana is another.
3 | What is the Ankiya Nat? | One-act plays by Sankardev | A drum dance of Manipur | A temple in Puri | Sattriya has its roots in them.
# abhinaya--dhyana
1 | Whom does the dhyana shloka praise? | Shiva | Krishna | Saraswati | It calls him the pure one.
1 | In the dhyana shloka, what is Shiva's body? | The whole world | A river | A lotus | Angikam bhuvanam yasya.
1 | In the dhyana shloka, what are Shiva's ornaments? | The moon and stars | Rivers and seas | Fire and wind | Aharyam chandra taradi.
2 | Which words of the verse name vachika abhinaya? | Sarva vangmayam | Chandra taradi | Bhuvanam yasya | They speak of all that is made of language.
2 | Where does the dhyana shloka stand? | At the start of the Abhinaya Darpana | At the end of the Natyashastra | In the Gita Govinda | It is a prayer and a list in one.
3 | What does "aharyam chandra taradi" describe? | Shiva's ornaments, the moon and the stars | Shiva's speech | Shiva's dance on the mountain | Aharya is dress and ornament.
3 | How is Shiva named with the fourth abhinaya? | Sattvikam shivam, pure feeling | Angikam, the world | Vangmayam, all speech | The verse ends with a bow to him.
# abhinaya--abhinaya-theory
1 | Costume and make-up belong to which abhinaya? | Aharya | Angika | Vachika | Aharya is what is worn and seen.
1 | How many kinds of abhinaya are there? | Four | Three | Nine | Angika, vachika, aharya and sattvika.
2 | What do the parts of the word abhinaya mean? | Abhi, toward, and ni, to lead | Abhi, body, and naya, new | Abhi, eye, and ni, down | It leads the meaning toward the audience.
2 | In the picture of a letter, what is rasa? | What the reader feels | What you want to say | The writing | Bhava is the message and abhinaya is the writing.
3 | Which abhinaya does a ghunghat belong to when it is a real veil? | Aharya | Vachika | Sattvika | Aharya is what is worn or brought on stage.
# abhinaya--angika-abhinaya
2 | Which group holds the eyes, brows and lips? | Upanga | Anga | Pratyanga | Upanga are the small parts. | padhati--anga-pratyanga-upanga
2 | How do you show a crescent moon by hand? | Chandrakala, raised high | Mushti, at the chest | Suchi, pointing down | Alapadma can show the full moon.
3 | In showing fear, what comes first? | The eyes widen | The feet run | The hand hits | The body pulls back only after the look.
3 | When you point at something, what should find it first? | The eyes | The hand | The foot | The hand follows the look.
# abhinaya--vachika-abhinaya
1 | Padhant belongs to which abhinaya? | Vachika | Angika | Aharya | Vachika is the voice.
2 | Which of these is vachika abhinaya? | Speaking a kavitt | Tying ghungroo | Lifting one brow | Vachika works through words, song and tone.
3 | What tells us what is meant, beyond the words? | Pitch, speed, pauses and stress | The colour of the dress | The size of the hall | The same words can be soft, proud or broken.
3 | Which rasa leads when Yashoda scolds the butter thief? | Vatsalya, with hasya | Raudra, with bhayanaka | Vira, with adbhuta | Her voice is strict on top and laughing underneath.
# abhinaya--aharya-abhinaya
2 | What tells us at first sight that this is Krishna? | A peacock feather and a flute | A trident and a snake | An axe | His yellow garment is called pitambara.
2 | What does the word aharya mean? | Brought from outside | Spoken aloud | Felt within | Costume, ornaments, make-up and stage.
3 | What is pusta in Bharata's aharya? | Model work such as a chariot or a mountain | Garlands and dress | Living creatures on stage | Alankara is dress and sajiva are living creatures.
3 | What is angarachana? | Make-up and the colours of the skin | A garland of forest flowers | The set of a forest | It is one of Bharata's four parts of aharya.
# abhinaya--sattvika-abhinaya
1 | Real tears are an example of which? | Sattvika | Angika | Vachika | Sattvika comes from inner feeling.
1 | What is stambha? | Freezing still | Trembling | Sweating | The body stops. | rasa--sattvika-bhava
1 | How does a dancer reach the sattvika signs, such as tears? | By feeling the moment | By pulling a face | Neither | They should seem to happen by themselves. | rasa--sattvika-bhava
2 | What is romancha? | Hair standing on end | Fainting | Tears | It can come from joy as well as fear. | rasa--sattvika-bhava
2 | From which word does sattvika come? | Sattva, the inner being | Sattra, a monastery | Sat, seven | It cannot be pasted on from outside.
2 | How many sattvika bhavas does Bharata name? | Eight | Four | Thirty-three | They are signs that the body shows by itself.
3 | Yashoda sees the worlds in Krishna's mouth and cannot move. Which sign is it? | Stambha | Ashru | Vaivarnya | Stambha is freezing still.
3 | What are svarabheda and vaivarnya? | A broken voice and a changed colour | Tears and trembling | Sweat and fainting | Both are among the eight sattvika bhavas.
# mudras--asamyukta-hasta--pataka
1 | Which gesture has all fingers straight and together? | Pataka | Mushti | Mukula | Pataka is a flag.
1 | What does asamyukta mean? | Not joined | Not moving | Not old | The gesture needs only one hand.
# mudras--asamyukta-hasta--mayura
2 | In Mayura, which finger touches the thumb? | Ring finger | Little finger | Forefinger | It looks like a peacock.
# mudras--asamyukta-hasta--suchi
1 | What does Suchi mean? | Needle | Lotus | Bee | The forefinger points straight up.
# mudras--asamyukta-hasta--shikhara
2 | What do you change in Mushti to get Shikhara? | Raise the thumb | Raise the little finger | Bend the wrist | Mushti is the fist and Shikhara the peak.
# mudras--asamyukta-hasta--sandamsha
3 | Which hand is Padmakosha opened and closed again and again? | Sandamsha | Mukula | Alapadma | It is called the pincers.
# mudras--asamyukta-hasta--trishula
3 | Which is the last hand in our order of the 28? | Trishula | Mukula | Pataka | The list runs from Pataka to Trishula.
# mudras--samyukta-hasta--anjali
1 | What do two Patakas pressed palm to palm make? | Anjali | Garuda | Pasha | It is the gesture of greeting.
1 | How many joined hands does the Abhinaya Darpana give? | 23 | 28 | 13 | They run from Anjali to Bherunda. | mudras--samyukta-hasta--chakra
# mudras--samyukta-hasta--pushpaputa
1 | Pushpaputa looks like what? | A cup of flowers | A noose | A fish | Two Sarpashirshas sit side by side.
3 | Which two single hands make Pushpaputa? | Two Sarpashirshas | Two Mushtis | Two Suchis | They lie side by side like a cup.
# mudras--samyukta-hasta--shankha
1 | Which gesture shows a conch? | Shankha | Chakra | Matsya | Shankha is a conch shell.
# mudras--samyukta-hasta--khatva
3 | Which two single hands make Khatva, the bed? | Two Chaturas | Two Patakas | Two Mrigashirshas | The free thumbs and forefingers are the legs.
# mudras--samyukta-hasta--nagabandha
3 | Two Sarpashirshas crossed at the wrists make … | Nagabandha | Svastika | Utsanga | They are two snakes entwined.
# mudras--samyukta-hasta--utsanga
3 | Which hands cross to make Utsanga, the embrace? | Two Mrigashirshas | Two Katakamukhas | Two Kapitthas | Each rests on the opposite arm.
# mudras--samyukta-hasta--bherunda
3 | Which hands meet at the wrists to make Bherunda? | Two Kapitthas | Two Bhramaras | Two Ardhachandras | It shows a pair of birds.
# mudras--samyukta-hasta--pasha
3 | How is Pasha, the noose, made? | Hook the forefingers of two Suchis | Hook the little fingers of two Mrigashirshas | Hook the thumbs of two Ardhachandras | The second is Kilaka and the third is Garuda.
# mudras--deva-hasta--vishnu
1 | What do the hands of a deity usually show? | What the deity holds | The age of the deity | The name of the temple | Look for the object and the hands explain themselves.
2 | Which hands show Vishnu? | Two Tripatakas | Two Mushtis | Anjali | Both hands hold Tripataka.
# mudras--deva-hasta--ganesha
2 | Where does Ganesha hold his two Kapitthas? | At the chest | Above the head | Behind the back | Lakshmi holds hers at the shoulders.
# mudras--deva-hasta--lakshmi
2 | Where does Lakshmi hold her two Kapitthas? | Beside the shoulders | At the chest | At the hips | Ganesha holds them at the chest.
# mudras--deva-hasta--saraswati
3* | Which two hands show Saraswati? | Right Suchi, left Kapittha | Two Tripatakas | Right Alapadma, left Mushti | They are the hands that hold the veena.
# mudras--deva-hasta--parvati
3 | Which two hands show Parvati? | Two Ardhachandras, one raised and one lowered | Two Kapitthas at the shoulders | Two Shikharas at the chest | One says do not fear and the other gives a blessing.
# mudras--deva-hasta--brahma
3 | Which two hands show Brahma? | Left Chatura, right Hamsasya | Left Trishula, right Shikhara | Left Suchi, right Mushti | He made the Natya Veda.
# mudras--dikpala-hasta--indra
1 | Who guards the east? | Indra | Varuna | Kubera | Varuna guards the west and Kubera the north.
# mudras--dikpala-hasta
2 | Who guards the north? | Kubera | Yama | Agni | He is the lord of wealth.
# mudras--dikpala-hasta--agni
3 | Which hands show Agni? | Right Tripataka, left Kangula | Two crossed Tripatakas | Right Pataka, left Shikhara | Crossed Tripatakas are Indra, and Pataka with Shikhara is Varuna.
# mudras--dikpala-hasta--vayu
3 | Which hands show Vayu, the wind? | Right Arala, left Ardhapataka | Khatva and Shakata | Two Mushtis | Arala also shows a strong wind.
# mudras--dashavatara-hasta--krishna
1 | Which hands show Krishna? | Two Mrigashirshas near the mouth | Two Mushtis | Anjali | They hold his flute.
# mudras--dashavatara-hasta--narasimha
2 | Which avatar has Simhamukha in the left hand? | Narasimha | Vamana | Kalki | Simhamukha means lion face.
# mudras--dashavatara-hasta--rama
2 | In Rama's hasta, what does the raised left hand hold? | A bow | A flute | A plough | It is in Shikhara, which also stands for a bow.
# mudras--dashavatara-hasta
1 | How many avatars are in the Dashavatara? | Ten | Eight | Twelve | Dasha means ten.
2 | How is Vamana shown? | Two Mushtis, as if holding an umbrella | Two Tripatakas | One Suchi | He is the dwarf who asked for three steps of land. | katha--dashavatar-katha--vamana
3 | Which hands show Rama? | Right Kapittha, left Shikhara | Right Pataka, left Mushti | Two Mrigashirshas | Pataka with Mushti is Balarama, and two Mrigashirshas are Krishna. | katha--dashavatar-katha--rama
3 | What does Parashurama's right hand hold? | Ardhapataka | Simhamukha | Trishula | The left hand rests on the hip. | katha--dashavatar-katha--parashurama
3 | Which avatar has Tripataka in the left and Pataka in the right hand? | Kalki | Matsya | Varaha | He rides a white horse at the end of the age. | katha--dashavatar-katha--kalki
# mudras--navagraha-hasta
1 | How many bodies are in the navagraha? | Nine | Seven | Twelve | Nava means nine.
1 | Which planet is Shani? | Saturn | Mars | Venus | His day is Saturday.
3 | Which left hand shows Rahu? | Sarpashirsha | Alapadma | Mushti | It is the snake's head.
# mudras--bandhava-hasta
1 | Which hand usually stands for a woman in the family hands? | Mrigashirsha | Mushti | Suchi | Shikhara stands for a man.
2 | Which two hands show a married couple? | Shikhara and Mrigashirsha | Two Patakas | Two Suchis | The left hand holds Shikhara and the right Mrigashirsha.
2 | Hamsasya at the throat points to what? | Marriage | Hunger | A song | It recalls the marriage thread.
# anga--shiro-bheda
1 | Which head movement says no? | Dhuta | Sama | Udvahita | The head turns from side to side.
1 | Which head movement looks up at the moon? | Udvahita | Adhomukha | Alolita | The head is raised and held.
1 | Adhomukha shows what? | Modesty or sorrow | Pride | Dizziness | The head is bowed.
1 | How many head movements are in the Abhinaya Darpana? | Nine | Four | Eight | Shiras is the head and bheda means kind.
2 | What is the difference between dhuta and kampita? | Dhuta goes left and right, kampita up and down | Dhuta is slow, kampita is fast | Dhuta is for gods, kampita for kings | Dhuta says no, and kampita can say wait.
3 | Which head movement sways like a royal fly whisk? | Parivahita | Alolita | Utkshipta | It shows love, longing and contentment.
3 | Which head movement fits "Take this" or "Come here"? | Utkshipta | Adhomukha | Paravritta | The head turns to the side and lifts.
# anga--drishti-bheda
1 | Which glance comes from the corner of the eye? | Sachi | Nimilita | Avalokita | It gives a hint or shares a secret.
1 | Half-closed eyes suit which moment? | Prayer | A battle | Neither | This glance is Nimilita.
1 | Which way does the glance Avalokita look? | Down | Up | Behind | It can show reading or thought.
1 | How many glances does the Abhinaya Darpana teach? | Eight | Nine | Four | The Natyashastra has 36.
2 | What is the difference between ullokita and avalokita? | Up and down | Left and right | Open and closed | Ullokita sees the moon and avalokita sees a shadow.
3 | Which glance suits an angry look or a warm invitation? | Anuvritta | Pralokita | Sama | The eyes look quickly up and down.
# anga--greeva-bheda
1 | Which neck movement slides from side to side? | Sundari | Prakampita | Neither | Sundari shows affection and praise.
1 | The neck movement Prakampita is like which creature? | A pigeon | A snake | A deer | The neck moves forward and back.
1 | What do the shoulders do in the neck movements? | Stay still | Move with the neck | Neither | Only the neck works.
1 | How many neck movements are in the Abhinaya Darpana? | Four | Seven | Ten | Sundari, Tirashchina, Parivartita and Prakampita.
2 | Which neck movement glides like a snake? | Tirashchina | Prakampita | Parivartita | It is also used for sword practice.
3 | Which neck movement follows a curve like a half moon? | Parivartita | Sundari | Tirashchina | It belongs to dances of love.
# anga--bhru-bheda
1 | Which brow movement shows blazing anger? | Bhrukuti | Sahaja | Chatura | The brows are drawn together.
1 | What does sahaja, a brow movement, mean? | Natural | Raised | Crooked | The brows stay as they are.
2 | Which brow movement does the Natyashastra give to pure dance? | Rechita | Patana | Kunchita | One brow is raised with grace.
2 | Which book gives the seven brow movements? | Natyashastra | Abhinaya Darpana | Gita Govinda | The Abhinaya Darpana leaves them out.
3 | Which brow movement shows envy, disgust or smelling something? | Patana | Utkshepa | Chatura | The brows come down.
3 | What does kunchita, a bent brow, suit? | A lover's pretended anger | Blazing anger | Pure dance | Bhrukuti is blazing anger and rechita is pure dance.
# anga--sthanaka-bheda
1 | Which stance is used for a sage in meditation on one leg? | Ekapada | Ayata | Prerita | Eka is one and pada is foot.
1 | How is Kathak mostly danced? | Upright | Sitting | In a deep bend | It borrows the deeper stances for poses and stories.
# anga--mandala-bheda
1 | Which stance shows an archer? | Alidha | Samapada | Brahma | The left hand holds the bow and the right draws the string.
2 | What is pratyalidha? | Alidha on the other side | A seated pose | A leap | The arrow has flown.
3 | Which mandala stands on the toes and touches the knees to the ground in turn? | Motita | Ayata | Prenkhana | It is the eighth of the ten.
3 | Which mandala is the wide stance with both knees bent outward? | Ayata | Svastika | Samasuchi | Many other dances use it more than Kathak does.
# anga--bhramari-bheda
1 | What is a bhramari? | A turn | A leap | A glance | The Abhinaya Darpana lists seven.
1 | What helps you not to feel dizzy? | Keeping the eyes on one spot | Closing the eyes | Looking at the floor | The head turns last and finds the spot again.
1 | What is a turn called in Kathak? | Chakkar | Gati | Thaat | Bhramari comes from the bee that circles a flower.
2 | Which bhramari is nearest to a Kathak chakkar? | Chakra, the wheel turn | Akasha, the sky turn | Kunchita, the bent-knee turn | The feet stay on the ground and the dancer turns like a wheel.
2 | How many bhramaris does the Abhinaya Darpana give? | Seven | Five | Ten | The section on turns lists them all.
3 | In which bhramari does one knee touch the ground with the arms spread? | Garuda | Kunchita | Anga | It is the turn of the eagle.
# anga--chari-bheda
1 | Which step strikes the ground? | Kuttana | Sarana | Chalana | With the heel, the toes or the whole sole.
2 | Sarana moves like which creature? | A leech | A horse | A peacock | One heel is drawn along the ground to the other.
# anga--utplavana-bheda
1 | What is an utplavana? | A leap | A glance | A drum | The Abhinaya Darpana lists five.
# anga--gati-bheda
1 | What is a gati? | A way of walking | A drum | A costume | The Abhinaya Darpana describes ten.
2 | How does Gajalila, the elephant walk, move? | Slowly, with flat, even feet | On the toes and fast | In leaps | The hands hold Pataka at the sides.
2 | Which walk is done on the toes with Kapittha in both hands? | Mayuri, the peacock | Turangini, the horse | Vira, the hero | One knee moves and then the other.
2 | Which walk is that of an ordinary person? | Manavi | Turangini | Hamsi | It is the heart of gat nikas.
3 | Which walk needs a left Shikhara and a right Pataka while riding? | Turangini | Bhujangi | Mrigi | It is the walk of the horse.
# rasa--rasa
1 | Which rasa was added after Bharata's eight? | Shanta | Vira | Adbhuta | Shanta is peace.
1 | Who tastes rasa? | The audience | The dancer | The drummer | The dancer shows bhava, and the audience tastes rasa.
1 | How many rasas does Bharata name? | Eight | Nine | Four | Shanta was added later as the ninth.
2 | Which three things come together to make rasa? | Vibhava, anubhava and vyabhichari bhava | Nritta, nritya and natya | Laya, taal and sur | This is Bharata's rasa sutra.
2 | With what does Bharata compare the making of rasa? | Cooking a dish with many spices | Building a house | Weaving a cloth | A new taste appears that was in none of the parts alone.
3 | Which rasa is linked with yellow? | Adbhuta | Raudra | Hasya | Adbhuta is wonder.
3 | Which rasa grows out of raudra? | Karuna | Hasya | Adbhuta | Anger leaves grief behind it.
3 | Which rasa grows out of vira? | Adbhuta | Bhayanaka | Karuna | Great deeds astonish us.
3 | Which four are the original rasas? | Shringara, raudra, vira and bibhatsa | Hasya, karuna, adbhuta and bhayanaka | Shanta, vira, hasya and karuna | The other four grow from them.
# rasa--bhava
1 | Who has bhava and who has rasa? | The dancer has bhava, the audience rasa | The audience has bhava, the dancer rasa | Only the singer has both | Bhava is felt and shown. Rasa is tasted.
2 | From which root does bhava come? | Bhu, to become | Las, to shine | Ni, to lead | A bhava is a state of being.
3 | How many bhavas are there in all? | 49 | 33 | 41 | 8 sthayi, 33 vyabhichari and 8 sattvika.
# rasa--vibhava
1 | Which question does vibhava answer? | Why? | How long? | How fast? | It is the cause of the feeling.
2 | Radha hears a flute, and love stirs. The flute is what? | Vibhava, the cause | Anubhava, the result | Neither | The smile that follows is anubhava.
2 | What is uddipana vibhava? | The things around that make a feeling grow | The person whom the feeling is about | The tears that follow | Moonlight, a flute, rain clouds.
3 | Radha thinks of Krishna in the moonlight. What is Krishna here? | Alambana vibhava | Uddipana vibhava | Anubhava | The feeling rests on him. The moonlight is the uddipana.
# rasa--anubhava
1 | What is anubhava? | The visible effect of a feeling | The cause of a feeling | A kind of drum bol | It makes the feeling visible.
2 | Which comes after the feeling? | Anubhava | Alambana | Uddipana | The other two are kinds of cause.
3 | Clenched fists, bitten lips and knitted brows are the anubhava of … | Raudra | Karuna | Hasya | Raudra is fury.
3 | A wrinkled nose and a face turned away show … | Bibhatsa | Vira | Shringara | Bibhatsa is disgust.
# rasa--sthayibhava
1 | What is the lasting emotion of karuna? | Grief | Anger | Fear | It is called shoka.
1 | What is a sthayi bhava? | The lasting emotion underneath | A passing mood | Neither | In shringara it is love.
2 | Which sthayibhava becomes vira? | Utsaha | Krodha | Vismaya | Utsaha is energy and will.
2 | Which rasa grows from vismaya? | Adbhuta | Hasya | Raudra | Vismaya is wonder.
3 | What did later writers name as the sthayibhava of shanta? | Shama | Jugupsa | Shoka | Shama is inner calm.
3 | With whom does Bharata compare the sthayibhava? | A king with people around him | A river in the rain | A drum with two heads | The other bhavas are the people around him.
# rasa--vyabhichari-bhava
1 | How many passing moods, vyabhichari bhavas, are there? | 33 | 8 | 108 | They are also called sanchari bhavas.
1 | What is chinta? | Worry | Joy | Sleep | You see it when someone waits too long.
1 | What is vrida? | Shyness | Pride | Anger | A lowered glance is enough to show it.
1 | What is another name for the vyabhichari bhavas? | Sanchari bhavas | Sattvika bhavas | Sthayi bhavas | They rise and sink like waves.
2 | Which passing mood is garva? | Pride | Envy | Fright | A lifted chin and a slow look down.
3 | What is avahittha among the passing moods? | Hiding a feeling | Remembering | Waking | A smile that comes too quickly.
3 | Which passing mood is unmada? | Madness | Despair | Sleep | A gopi asks the trees where Krishna has gone.
# rasa--sattvika-bhava
2 | What is vepathu? | Trembling | Tears | Fainting | Fingers, lips or knees shake.
2 | What is pralaya among the sattvika bhavas? | Fainting | Sweating | A broken voice | The body gives way.
3 | Which list holds only sattvika bhavas? | Sveda, ashru, stambha | Chinta, garva, harsha | Rati, hasa, shoka | The second are passing moods and the third are lasting ones.
# rasa--dharmi
1 | Which dharmi is close to daily life? | Lokadharmi | Natyadharmi | Neither | Loka is the world.
2 | An empty hand holds an imagined flute. Which practice is this? | Natyadharmi | Lokadharmi | Neither | The stage has its own language.
2 | A turn changes Radha into Krishna. Which dharmi is this? | Natyadharmi | Lokadharmi | Neither | It is a rule of the stage that everyone accepts.
3 | How is crying shown in natyadharmi? | Two hastas draw the tears down the cheeks | A hand hides the eyes and the dancer sobs | The dancer leaves the stage | The sob is lokadharmi.
# rasa--vritti
1 | Arabhati is full of what? | Fighting and leaping | Quiet talk | Sleep | It suits fury, fear and disgust.
2 | Which style suits shringara? | Kaishiki | Arabhati | Bharati | It is the graceful style.
2 | From which Veda does kaishiki come? | Samaveda | Rigveda | Atharvaveda | It is the graceful style, with song.
3 | Which vritti is led by speech? | Bharati | Sattvati | Arabhati | In Kathak it lives in padhant and kavitt.
3 | From whose fight did the vrittis arise, in the story? | Vishnu with Madhu and Kaitabha | Indra with the Vighnas | Rama with Ravana | Bharata calls them the mothers of all drama.
# rasa--pravritti
2 | What is a pravritti? | The manner of a region | A speed of the taal | A kind of theatre | Dress, language, customs and taste.
3 | Which pravritti belongs to the south? | Dakshinatya | Avanti | Panchali-Madhyama | Its leading style is kaishiki.
3 | Which lands belong to Odra-Magadhi? | Today's Odisha, Bihar and Bengal | Ujjain and Saurashtra | Kashmir and the Himalaya | It is the manner of the east.
# kathak--lucknow
1 | What is Lucknow best known for? | Grace and expressive abhinaya | The loudest footwork | Group formations | The word for this delicacy is nazakat.
1 | Which nawab was both a patron and a dancer? | Wajid Ali Shah | Chakradhar Singh | Bhanuji | He ruled Awadh. | jivani--wajid-ali-shah
1 | Birju Maharaj was the son of whom? | Achchan Maharaj | Shambhu Maharaj | Lachhu Maharaj | He also learned from his two uncles.
1 | What does nazakat mean? | Delicacy | Strength | Speed | It is the mark of the Lucknow gharana.
2 | Who is remembered as the first of the Lucknow line? | Ishwari Prasad of Handia | Bhanuji | Janki Prasad | By tradition Krishna spoke to him in a dream.
2 | What are kasak and masak? | Small breathing movements of brow, neck and wrist | Fast turns in a row | Strokes of the pakhawaj | They belong to thaat.
2 | Which brother was the master of laya, Bindadin or Kalka Prasad? | Kalka Prasad | Bindadin | Both were only singers | Bindadin was the poet of bhav.
3 | Who was the guru of Nawab Wajid Ali Shah? | Thakur Prasad | Adguji | Achchan Maharaj | Durga Prasad was his brother.
3 | At whose court in Lucknow did Prakashji dance? | Nawab Asaf-ud-Daula | Raja Chakradhar Singh | Tansen | He was the grandson of Ishwari Prasad.
3 | What is bol banana? | Giving the same words a new meaning each time | Making new bells | Writing bols in notation | It is the art of the thumri.
3 | What is the right order from father to son? | Durga Prasad, Kalka Prasad, Achchan, Birju | Kalka Prasad, Durga Prasad, Birju, Achchan | Achchan, Durga Prasad, Birju, Kalka Prasad | Four generations of one family.
# kathak--jaipur
1 | What stands out in the Jaipur gharana? | Powerful footwork and many chakkars | Mostly seated dance | Very little rhythm | It also loves long rhythmic puzzles.
1 | Which drum gives parans their sound? | Pakhawaj | Tanpura | Harmonium | Its bols are deep and ringing.
1 | In whose courts did the Jaipur gharana grow? | Rajasthan | Awadh | Raigarh | Bhanuji is remembered at its beginning.
1 | Which word stands for strong and ready technique in Jaipur? | Tayyari | Nazakat | Salami | Layakari is its other great love.
2 | Who is remembered as the first of the Jaipur gharana? | Bhanuji | Ishwari Prasad | Sanwaldas | A saint taught him the tandava, by tradition.
2 | What did Kanhuji learn in Vrindavan? | Lasya | Tandava | The pakhawaj | So the family held both.
3 | Who brought the style to the city of Jaipur? | Dulhaji | Maluji | Chunnilal | He was the father of Hariprasad and Hanuman Prasad.
3 | In which film does Roshan Kumari dance a full Kathak recital? | Jalsaghar | Pakeezah | Mother India | Satyajit Ray made it in 1958.
3 | What was the Gunijankhana? | The department of artists of the Jaipur court | A temple in Vrindavan | A book on taal | Hariprasad and Hanuman Prasad danced there.
# kathak--banaras
1 | Who is linked with the start of the Banaras gharana? | Janki Prasad | Kalka Prasad | Durga Lal | He built compositions from natwari bols.
1 | What are natwari bols? | The dance's own syllables, such as ta and thei | Tabla syllables | Lines of a thumri | They sit at the centre of this style.
2 | What is special about the turns of the Banaras gharana? | They go left as well as right | There are none | They are done sitting | Many dancers elsewhere favour one direction.
2 | What is the Banaras gharana also called? | The Janki Prasad gharana | The Kalka-Bindadin gharana | The Dulhaji gharana | Janki Prasad was its founder.
2* | Which laya does the Banaras gharana prefer? | Madhya | Ati drut | Only vilambit | A calm speed lets the design of a piece be seen.
3 | From which region did Janki Prasad come? | Bikaner | Handia | Sarangarh | He settled in Banaras.
3 | Who took the Banaras style to Lahore? | Gopal Das | Hazarilal | Sukhdev Maharaj | His pupil Ashiq Hussain trained Hazarilal.
3 | Which two dancers belong to the second Banaras family? | Sitara Devi and Gopi Krishna | Hanuman Prasad and Gopal Das | Sunayana and Hazarilal | Sukhdev Maharaj headed that family.
# kathak--raigarh
1 | Who was the patron of the Raigarh gharana? | Raja Chakradhar Singh | Wajid Ali Shah | Birju Maharaj | He was also a musician and author.
1 | Which styles does the Raigarh gharana blend? | Lucknow and Jaipur | Only Banaras | None | Masters of both came to the court. | jivani--chakradhar-singh
1 | After what are many Raigarh compositions named? | Nature | Cities | Kings | Clouds, lightning, elephants and fish.
2 | Where is Raigarh today? | Chhattisgarh | Rajasthan | Uttar Pradesh | It was once a princely state. | jivani--chakradhar-singh
2 | What does Dal Badal Paran imitate? | Massed clouds | A running horse | A flute | Its heavy bols gather like a storm.
2 | What is the yearly festival in Raigarh called? | Chakradhar Samaroh | Rongali Bihu | Guru Purnima | It is held around Ganesh Chaturthi. | jivani--chakradhar-singh
3* | For which piece is Kalyan Das remembered? | Matsya Rangavali | Gaj Vilas Paran | Kadak Bijli Paran | Matsya is the fish.
3 | Which title did Raja Chakradhar Singh receive in 1939? | Sangeet Samrat | Nritya Samragni | Natraj | It was given at a music conference. | jivani--chakradhar-singh
3 | Which book by the raja is about dance? | Nartan Sarvasvam | Raag Ratna Manjusha | Taal Toynidhi | The others are on raga and on taal. | jivani--chakradhar-singh
# nayika--nayika-introduction
1 | What are the nayaka and the nayika? | The leading man and woman of a story | Two kinds of drum | The guru and the pupil | We see the story through them.
2 | What do uttama, madhyama and adhama describe? | The nature of a character | The speed of a dance | The size of a stage | They mean highest, middle and lowest in behaviour.
3 | Which question comes first when you study a nayika? | Who is she? | What has just happened? | With whom is she? | Then ask with whom, and then what has happened.
# nayika--nayaka-personality
1 | Which nayaka is noble and patient, like Rama? | Dhirodatta | Dhiroddhata | Dhiralalita | Udatta means exalted.
1 | Which nayaka is proud and hot-tempered? | Dhiroddhata | Dhiraprashanta | Neither | Ravana is an example.
1 | What does dhira mean in the names of the four nayakas? | Steady | Young | Angry | All four names begin with it.
2 | Which nayaka is charming and loves music and art? | Dhiralalita | Dhiroddhata | Dhiraprashanta | King Udayana is the example.
2 | Which nayaka is calm, humble and thoughtful? | Dhiraprashanta | Dhirodatta | Dhiralalita | Charudatta, the kind merchant, is an example.
3 | From which play does the example Charudatta come? | Mrichchhakatika | Malavikagnimitra | Meghaduta | He is a merchant, calm and generous.
3 | To whom does the Natyashastra give the dhiroddhata nature? | Gods | Merchants | Ministers | Merchants and Brahmins are dhiraprashanta.
3 | Krishna with the gopis is lalita. What is he before Kamsa? | Uddhata | Prashanta | Anukula | When he guides Arjuna he is udatta.
# nayika--nayaka-in-relation
1 | What does pati mean? | The husband | The opponent | The friend | Upapati is the secret lover.
2 | What does anukula mean? | Faithful to one | A deceiver | Neither | Shatha is the deceiver.
2 | Which nayaka speaks sweetly and hides the truth? | Shatha | Anukula | Dakshina | Dhrishta is the one who feels no shame.
3 | What is a pratinayaka? | The opponent of the nayaka | A faithful friend | A traveller | Ravana is the pratinayaka to Rama.
3 | Which nayaka makes a nayika Svadhinabhartrika? | Anukula | Shatha | Proshita | He loves her and no other.
# nayika--nayika-classifications
1 | Which nayika is young and shy? | Mugdha | Pragalbha | Neither | Pragalbha is confident.
1 | Svakiya describes whom? | A faithful wife | A courtesan | Neither | Sita is the usual example.
1 | How should a dancer use the kinds of nayika today? | As ways into a character | As rules about people | Neither | They reflect the ideas of another age.
2 | Which nayika is the confident one who knows love? | Pragalbha | Mugdha | Madhya | She is also called Praudha. | katha--nayika-jaati
2 | Who belongs to nobody, a courtesan skilled in the arts? | Samanya | Svakiya | Parakiya | Svakiya is a wife and parakiya loves in secret. | katha--nayika-jaati
3 | He takes her hand. She pulls back, then looks to see if he noticed. Who is she? | Madhya | Mugdha | Pragalbha | Mugdha looks at the floor and does not pull away.
3 | What are jyeshtha and kanishtha? | The wife he loves more and the wife he loves less | An older and a younger sister | Two kinds of friend | They are used where a man has two wives.
3 | What is the work of the sakhi? | She carries messages and says what the nayika cannot | She plays the drum | She is the rival | In a solo you play her too.
# nayika--ashtanayika--abhisar
1 | Who goes out at night to meet her beloved? | Abhisarika | Khandita | Vasakasajja | She braves the dark and the storm.
2 | Snakes, lightning and a dark night surround which nayika? | Abhisarika | Vasakasajja | Virahotkanthita | Painters loved to show her like this.
3 | What should a dancer do as Abhisarika before she goes on? | Silence her anklets and pull the veil close | Paint her feet with alta | Make a mark on the wall | She goes alone and in secret.
# nayika--ashtanayika--khandita
1 | What does Khandita feel? | Anger | Joy | Shyness | He was with someone else.
2 | He returns in the morning with the marks of another woman. Who waits for him? | Khandita | Vasakasajja | Proshitabhartrika | She notices one small thing first, then the anger comes.
3 | Which kind of nayaka makes a nayika Khandita? | Shatha or dhrishta | Anukula | Proshita | The deceiver, or the shameless one.
# nayika--ashtanayika--proshita
1 | Whose hair is loose while she counts the days until he returns? | Proshitabhartrika | Khandita | Svadhinabhartrika | He has travelled far for work or war.
2 | Whose beloved is far away? | Proshitabhartrika | Svadhinabhartrika | Neither | She counts the days.
3 | Which nayika is the wife who waits in Kalidasa's Meghaduta? | Proshitabhartrika | Kalahantarita | Khandita | A cloud carries her husband's message.
# nayika--ashtanayika--svadhina
1 | Whose beloved stays at her side and does what she asks? | Svadhinabhartrika | Khandita | Vipralabdha | She feels delight and pride.
3 | He paints her foot with alta. Which nayika is it? | Svadhinabhartrika | Vasakasajja | Kalahantarita | He is happy to do as she asks.
# nayika--ashtanayika--vasaka
1 | Who has dressed and waits happily for him? | Vasakasajja | Proshitabhartrika | Khandita | She has made the room ready and lit the lamp.
2 | A mirror, a garland and a lamp. Which nayika do they suggest? | Vasakasajja | Abhisarika | Vipralabdha | She is dressed and waiting.
# nayika--ashtanayika--viraha
2 | He is late but faithful, and she aches for him. Who is she? | Virahotkanthita | Khandita | Kalahantarita | Something has kept him.
3 | What separates Virahotkanthita from Vipralabdha? | He is late, but he has not deceived her | He is married to her | She goes out to meet him | Vipralabdha went to the meeting place, and he never came.
# nayika--ashtanayika--kalaha
2 | She sent him away after a quarrel and is sorry now. Who is she? | Kalahantarita | Khandita | Svadhinabhartrika | Kalaha is a quarrel.
3 | Which two nayikas are linked with anger, one with him and one with herself? | Khandita and Kalahantarita | Vasakasajja and Abhisarika | Svadhinabhartrika and Proshitabhartrika | Khandita is hurt by him, and Kalahantarita regrets.
# nayika--ashtanayika--vipra
1 | Who went to the meeting place, but he never came? | Vipralabdha | Abhisarika | Vasakasajja | Her feeling is disappointment.
2 | She takes off her jewels one by one and throws the last. Who is she? | Vipralabdha | Svadhinabhartrika | Vasakasajja | He did not come to the place they agreed on.
# nayika--nayikas-in-art
2 | What does vipralambha mean? | Love apart | Love together | Love of a mother | Sambhoga is love together.
3 | Who wrote the Rasikapriya? | Keshavdas | Bihari | Bhanudatta | Bhanudatta wrote the Rasamanjari.
3 | Which paintings join a raga with a scene? | Ragamala | Nataraja bronzes | Rock paintings | A nayika is often part of the scene.
# taal--taal-introduction
1 | How many pranas has taal? | Ten | Six | Eight | Dasha means ten.
2 | Which prana is the shape of a piece in time? | Yati | Jati | Graha | Jati is the group and graha is the starting point.
3 | Which prana asks in how many ways beats can be arranged? | Prastara | Marga | Kriya | It means spreading out.
# taal--kaala
1 | Which of these is the smallest unit of time in the old books? | Kshana | Laghu | Matra | It is pictured as a needle that passes through one lotus petal.
2 | How many counts does a laghu have in the ladder of time? | 4 | 1 | 16 | Anudruta has 1, druta 2 and laghu 4.
3 | What is the picture for a kshana? | A needle passing through one lotus petal | A drop falling from a leaf | One blink of a king | Eight kshanas make a lava.
3 | How many counts has a pluta? | 12 | 8 | 16 | Guru has 8 and kakapada has 16.
# taal--marga
2 | What does marga mean? | Path | Family | Breath | It tells how many small units go to one action of the hand.
3 | How many units does Vartika marga give to one count? | 4 | 2 | 8 | Chitra has 2 and Dakshina has 8.
# taal--kriya
1 | Which kind of kriya is khali? | Silent | With sound | Neither | It is nihshabda.
2 | What does sashabda mean? | With sound | Without sound | With both feet | A clap is sashabda and khali is nishabda.
3 | How many kriyas with sound are there in the old and later systems together? | 5 | 11 | 16 | There are 16 in all, 11 of them silent.
3 | In the old system, what is sannipata? | Both hands meet equally | A snap of the fingers | The open hand moves right | It is one of the four sounded actions.
# taal--anga
1 | What are the parts of a taal called today? | Vibhags | Vedas | Vrittis | Anga means limb.
2 | How are the vibhags of Jhaptaal divided? | 2 + 3 + 2 + 3 | 3 + 2 + 2 | 4 + 4 | 3 + 2 + 2 is Rupak, and 4 + 4 is Keherwa.
2 | Which taal has the parts 3 + 2 + 2? | Rupak | Jhaptaal | Dadra | Jhaptaal is 2 + 3 + 2 + 3.
3 | How are the vibhags of Dhamaar divided? | 5 + 2 + 3 + 4 | 4 + 3 + 2 + 4 | 5 + 3 + 2 + 4 | It has 14 matras.
# taal--graha
1 | What does sama graha mean? | The piece begins on sam | The piece is fast | The piece has no khali | Vishama graha begins before or after it.
2 | What is vishama graha? | The piece begins somewhere else than on sam | The piece has no sam | The piece is very slow | Atita and anagata are its two kinds.
3 | On which beat of Teentaal do many bandishes begin? | 9 | 2 | 16 | They come home to sam.
# taal--jati
1 | How many counts are in khanda jati? | Five | Three | Nine | Tisra is 3 and sankirna is 9.
1 | What is misra jati made of? | 3 + 4 | 2 + 3 | 4 + 5 | It has seven counts.
2 | How many counts has sankirna jati? | 9 | 7 | 5 | It is made of 4 + 5.
3 | Which jati do you say with "ta ka di mi"? | Chaturasra | Tisra | Khanda | Tisra is ta ki ta.
# taal--kala
2 | What is chaturkala called in Kathak? | Chaugun | Dugun | Ekgun | Four units go to one beat.
3 | What is the difference between kala and laya? | In kala the beat stays and more steps fit inside | In kala the whole beat becomes faster | They are the same | In laya the beat itself changes its speed.
# taal--laya
1 | What does vilambit mean? | Slow | Medium | Fast | Madhya is medium and drut is fast. | more--layakari
1 | What does drut mean? | Fast | Medium | Silent | Vilambit is slow and madhya is medium. | more--layakari
1 | Which laya lies between vilambit and drut? | Madhya | Dugun | Aadi | It is the medium laya. | more--layakari
1 | Which word means the even speed of music and dance? | Laya | Khali | Vibhag | It can be slow, medium or fast. | more--layakari
2 | In which laya are thaat and aamad usually danced? | Vilambit | Drut | Ati drut | Tatkar, ladi and chakkars belong to drut. | more--layakari
2 | How much faster is madhya laya than vilambit laya? | About twice | About three times | A little | Drut is again about twice madhya. | more--layakari
2 | What must stay the same for laya to be laya? | The space between the beats | The loudness | The number of dancers | Even is the word to remember. | more--layakari
3 | Vilambit laya has 40 matras a minute. About how many has drut? | 160 | 80 | 120 | Madhya is twice vilambit, and drut is twice madhya. | more--layakari
3 | Madhya laya has 100 matras a minute. About how many has vilambit? | 50 | 25 | 200 | Vilambit is half as fast as madhya. | more--layakari
3 | At 60 matras a minute, how long is one avartan of Teentaal? | 16 seconds | 8 seconds | 60 seconds | Each matra lasts one second. | more--layakari
3 | At 120 matras a minute, how long is one avartan of Teentaal? | 8 seconds | 16 seconds | 4 seconds | Each matra lasts half a second. | more--layakari
# taal--yati
1 | Which yati narrows like a cow's tail? | Gopuchcha | Sama | Srotogata | Srotogata does the opposite and grows like a river.
1 | Which yati widens like a river? | Srotovaha | Gopuchcha | Sama | Gopuchcha narrows like a cow's tail.
2 | How is Shiva's damaru shaped, as a yati? | Wide, narrow, wide | Narrow, wide, narrow | The same all through | The mridanga is the opposite.
3 | Phrases of 7, 5, 4, 2 and 1 syllables follow each other. Which yati is it? | Gopuchcha | Srotovaha | Sama | It narrows like a cow's tail.
# taal--prastara
2 | A phrase of 3 beats, three times, with pauses of 1 beat: how long is the tihai? | 11 beats | 9 beats | 12 beats | 3 + 1 + 3 + 1 + 3 makes 11. | more--nritta-pieces--tihai
3 | In how many ways can 4 counts be filled with parts of 1, 2 and 4? | 6 | 3 | 8 | Order counts: 2 + 1 + 1 and 1 + 2 + 1 are two ways.
3 | What does nashta find? | A lost pattern, when you know its number | The number, when you know the pattern | The speed of a pattern | Uddishta does the opposite.
# more--history
1 | What does the word katha mean? | A story | An ankle bell | A spin | Kathak dancers were first known as storytellers. | dances--kathak vichar--parichay
1 | What was a kathakar? | A teller of stories | A maker of bells | A judge | Kathakars told the epics with words, song and gesture.
2 | Which movement made stories of Krishna a favourite subject? | The Bhakti movement | The colonial period | The film industry | Many gat bhav pieces still come from his childhood. | dances--kathak
2 | When did Wajid Ali Shah rule? | 1847 to 1856 | 1924 to 1947 | 1638 to 1666 | He was the last Nawab of Awadh. | jivani--wajid-ali-shah
2 | Which Persian words entered Kathak at the courts? | Aamad and salami | Tatkar and katha | Vandana and bhajan | They mean arrival and greeting.
2 | What did the Bhakti movement give to Kathak? | The stories of Radha and Krishna | The spotlight | The bells | They became the heart of abhinaya.
3 | What do historians of Kathak disagree about? | How old Kathak is | Whether it uses a tabla | What the word katha means | Tradition says it is ancient. Margaret Walker argues that today's form came together in the 20th century.
3 | What did the anti-nautch campaign do from the 1890s? | It drove many performers out of work | It opened dance schools | It brought Kathak to films | Families of teachers and drummers kept the art going.
3 | Who took Kathak dance dramas to theatres in India and Europe in the 1930s? | Madame Menaka | Sunayana Hazarilal | Jai Kumari | She made ballets out of Kathak. | vichar--aadhunik-nritya vichar--videsh-mein
3 | When did Kathak Kendra open in Delhi? | 1964 | 1901 | 1930 | Classes were then open to everyone.
3 | Who kept thumri and fine abhinaya alive, though many histories leave them out? | The tawaifs | The Vighnas | The devadasis of Thanjavur | They were highly trained singers and dancers.
# more--what-makes-kathak
1 | How does a Kathak dancer usually hold the legs? | Straight | Deeply bent | Crossed | The upright stance makes fast chakkars possible.
1 | What is jugalbandi? | An exchange between dancer and tabla | A costume | A slow prayer | They trade phrases like a conversation.
1 | What are the fast turns of Kathak called? | Chakkars | Hastas | Vibhags | They turn round one still line. | vichar--parichay
2 | How does the foot strike the floor in tatkar? | Flat, with the whole foot | Only with the toes | Only with the side | That gives a clear, even sound. | vichar--parichay
2 | What does samapada mean? | Upright, with even weight on both feet | A deep knee bend | Standing on one leg | It makes fast footwork and turns possible.
2 | How does the audience answer a Kathak dancer? | With wah or kya baat hai | With silence until the end | By leaving the hall | The habit comes from the mehfil.
3 | Why are straight knees important in Kathak? | The foot can strike quickly and the body turns on one line | They make the dancer taller | They keep the bells silent | Bend the knees and both become harder.
3 | What was a mehfil? | A small gathering where everyone sat close | A long scarf | A kind of paran | Dancer and audience could speak to each other.
3 | Which saying explains the name Kathak? | Katha kahe so Kathak | Pag ghungroo bandh | Ho Rama | Whoever tells a story is a Kathak. | vichar--parichay dances--kathak
# more--order
1 | Which piece of a recital is a prayer? | Vandana | Tukra | Ladi | It often opens the recital.
1 | How does the speed usually change in a recital? | Slow to fast | Fast to slow | It never changes | The recital builds to fast footwork.
1 | What is thaat? | A graceful standing pose with tiny movements | A drum solo | A long run of spins | Eyes, neck and wrists answer the taal.
2 | Which comes first in a recital? | Vandana | Tarana | Ladi | It asks for a blessing.
2 | Which piece greets the audience? | Salami | Ladi | Thaat | It ends in a salaam or in joined palms.
3 | Which order is right in a recital? | Thaat, aamad, tukra, ladi | Ladi, thaat, tukra, aamad | Tukra, ladi, aamad, thaat | A recital goes from slow to fast.
# more--nritta-pieces--tihai
1 | What is a tihai? | A phrase danced three times to land on sam | A kind of drum | A greeting | The last step meets the first beat. | dimensions--nritta
1 | How many times is the phrase of a tihaai danced? | Three times | Twice | Four times | Its last beat falls on sam. | @prarambhik
1 | Where should the last beat of a tihaai fall? | On sam | On khali | On the last matra | That is why it closes a piece so well. | @prarambhik
2 | What is a tihaai with a pause between the phrases called? | Damdar | Bedam | Farmaishi | Dam is breath. | padhati--visharad-terms--bedam
2 | How long is a tihaai with a phrase of 4 matras and no pause? | 12 matras | 8 matras | 16 matras | 4 + 4 + 4. | @prarambhik
2 | A tihaai has 3 phrases. How many pauses lie between them? | 2 | 3 | 1 | One after the first phrase and one after the second. | @prarambhik
3 | A 5 beat phrase danced three times starts on beat 3 of Teentaal. Where does it end? | Sam | Beat 8 | Beat 16 | 15 steps from beat 3 end on beat 1. | dimensions--nritta @prarambhik
# more--nritta-pieces--chakkardar
1 | What is a chakkardar? | A whole composition danced three times | A single step | A costume | It carries its own tihai inside it. | dimensions--nritta
3 | How often is the last phrase of a chakkardar heard? | Nine times | Three times | Six times | A piece with a tihai is danced three times.
# more--nritta-pieces--tatkar
1 | What are the bols of basic tatkar? | Ta thei thei tat, aa thei thei tat | Dha dhin dhin dha | Dha kita taka dhumakita | Dha dhin dhin dha is the theka of Teentaal. | padhati--gat-palta-baant--tatkar vichar--parichay
2 | What does tatkar train above all? | Rhythm, strength and clear sound | Singing | The eyebrows | It is the base of everything. | padhati--gat-palta-baant--tatkar
# more--nritta-pieces--aamad
2 | From which language does the word aamad come? | Persian | Tamil | Sanskrit | It means arrival.
# more--nritta-pieces--paran
1 | On which drum are the bols of a paran based? | Pakhawaj | Dholki | Pung | Its bols are deep and strong.
2 | Which of these bols belongs to a paran? | Dha kita taka dhumakita | Tigdha digdig thei | Ta thei thei tat | The others are dance bols.
# more--nritta-pieces--tukra
2* | What is the difference between a tukda and a toda? | A toda is usually longer | A tukda has no tihai | A toda is only sung | Many teachers use the two words for the same thing. | padhati--gat-palta-baant--toda
# more--nritta-pieces--ladi
2 | What is a ladi? | One footwork pattern, turned over in new orders | A greeting to the audience | A slow opening pose | It shows invention and stamina.
# more--nritta-pieces--uthaan
3 | What is an uthaan? | A strong opening piece that climbs and ends on sam | A quiet prayer | A song without words | The word means rising.
# more--story-pieces
1 | What is a kavit? | A poem set to the taal | A spin | A type of bell | Each line becomes a picture. | dimensions--nritya
1 | What is ghunghat? | The gesture of drawing a veil | A jump | A drum bol | It is one of the best-loved images in gat nikas. | dimensions--nritya
1 | In which piece does one dancer play every role without words? | Gat bhav | Ladi | Tarana | A palta changes the person. | katha--gatbhav-katha
2 | How does the dancer change character in gat bhav? | With a turn called a palta | By changing costume | By leaving the stage | One dancer plays everyone. | dimensions--natya
2 | What is the difference between gat nikas and gat bhav? | Gat nikas shows one image, gat bhav a whole story | Gat nikas is sung, gat bhav is spoken | Gat nikas is fast, gat bhav is slow | Both have the word gat, a way of moving. | padhati--gat-palta-baant katha--gatbhav-katha
2 | Which song has quick syllables and no story? | Tarana | Bhajan | Thumri | It stands close to nritta. | katha--gayan-shaili--tarana
3 | How does a dancer make a new meaning from the same line of a thumri? | By showing it again with a new idea | By leaving out the words | By dancing it backwards | One line, many shades. | vichar--thumri-kathak
# more--padhant
1 | What is padhant? | Reciting the bols aloud | Fast footwork | A long spin | The dancer usually keeps taal by hand while reciting. | abhinaya--vachika-abhinaya
1 | Why does a dancer recite the bols before dancing? | So the audience and tabla player hear the pattern | To rest the voice | To tune the drums | It is also a good test of your memory. | abhinaya--vachika-abhinaya
1 | In padhant, where should voice and clap meet? | On sam | On khali | Anywhere | Sam is home. | abhinaya--vachika-abhinaya
2 | How should a paran be spoken in padhant? | With weight, from the chest | In a whisper | As a song | A tukra is spoken lightly.
3 | What does spashtata mean in padhant? | Clarity | Weight | Speed | Each syllable is heard, also in drut laya.
3 | Which part of a padhant reaches sam? | The tihai at the end | The first bol | The name of the piece | The voice rises toward it and stops exactly there.
# more--music-dress
1 | What is a lehra? | A tune that repeats every cycle | A skirt | A bow | It helps everyone hear where sam is.
1 | What are ghungroo? | Ankle bells | Bangles | Drums | Advanced dancers may wear 100 or more on each foot.
2 | Which Kathak costume follows court dress? | A flared angarkha over a churidar | A silk dhoti | A cotton apron | It recalls the Mughal and Awadh courts. | abhinaya--aharya-abhinaya
2 | Which instrument is often played for the lehra and sounds like a voice? | Sarangi | Pakhawaj | Manjira | It is played with a bow.
2 | With how many ghungroo on each foot do beginners start? | 25 or 50 | 5 or 6 | 200 | Advanced dancers wear 100 or more.
3 | Which drum gives parans and tandava their depth? | Pakhawaj | Dayan | Khol | The dayan is the small drum of the tabla.
3 | Which dress belongs to the court tradition? | Angarkha with churidar | Lehenga with odhni | Sari with peacock feather | Lehenga and odhni suggest Braj. | vichar--mandir-darbar
# more--words
1 | Which symbol marks khali? | 0 | X | + | X is sam and 0 is khali. | taal--taal-introduction
1 | What is one full trip around the cycle? | Avartan | Matra | Vibhag | An avartan ends where the next sam begins. | taal--taal-introduction
1 | How many matras are in Teentaal? | 16 | 10 | 12 | Four vibhags of four. | taal--taal-introduction @prarambhik
1 | What is a matra? | One beat | One full cycle | A clap | A taal is measured in matras. | @prarambhik
1 | What is the first beat of a taal called? | Sam | Khali | Vibhag | Its sign is X. | @prarambhik
1 | What is a vibhag? | A section of a taal | The last beat | A kind of dance | Teentaal has four of them. | @prarambhik
1 | What is a taali? | A clap | A wave | A turn | It marks the beginning of a vibhag and can be heard. | @prarambhik
2 | What do taali and khaali have in common? | Both mark the beginning of a vibhag | Both are claps | Both are silent | One is a clap and the other a silent sign.
2 | Which sign does the third vibhag of Teentaal carry? | 0 | 3 | X | The signs of Teentaal are X, 2, 0, 3.
2 | Which word is the fixed pattern of tabla bols of a taal? | Theka | Tihaai | Laya | It lets you recognise the taal.
3 | Two avartans of Teentaal have how many claps and how many khalis? | 6 claps and 2 khalis | 8 claps and no khali | 4 claps and 4 khalis | One avartan has 3 claps and 1 khali.
3 | You are on beat 11 of Teentaal. How many beats is it to the next sam? | 6 | 5 | 4 | 12, 13, 14, 15, 16 and then sam.
3 | Beat 14 of Teentaal lies in which vibhag? | The fourth | The third | The second | The fourth vibhag has the beats 13 to 16.
# more--theka
1 | Which drum gives the bass? | The large one, played with the left hand | The small one, played with the right hand | Neither | Its main stroke is ge.
2 | Which strokes make dha? | Na and ge together | Tin and ka together | Ge alone | Right hand and left hand strike together.
2 | What happens on the tabla in khali? | The bass drops out | It gets louder | It stops completely | Dha and dhin become ta and tin.
2 | On which beats is Teentaal clapped? | 1, 5 and 13 | 1, 5 and 9 | 1, 9 and 13 | Beat 9 is khali.
2 | Which bols does the khali line of Teentaal have? | Dha tin tin ta | Dha dhin dhin dha | Ta dhin dhin dha | The bass falls silent on tin tin ta.
3 | Which strokes together make dhin? | Tin and ge | Na and ke | Ta and ti | Na and ge make dha.
3 | On which beat of Teentaal does the bass come back after khali? | 14 | 10 | 16 | Beats 10 to 13 are tin tin ta ta, and 14 is dhin.
3 | How many times does the bol dha come in one theka of Teentaal? | 6 | 8 | 5 | Two in the first line, two in the second, and one each in the third and fourth.
# more--layakari
1 | In dugun, how many steps fit in one beat? | Two | One | Four | Dugun is double. | taal--kala
1 | What is one bol to one matra called? | Barabar | Dugun | Chaugun | It is also called thah or ekgun.
2 | What does the tabla do while the feet go to chaugun? | It can stay steady | It must stop | It always doubles too | The steady beat lets you hear how the feet divide it. | taal--kala
2 | How many bols fit into one beat in tigun? | 3 | 2 | 4 | Say ta ki ta.
2 | What changes in layakari and what stays the same? | The bols change speed, the taal stays | The taal changes speed, the bols stay | Both change together | The hand keeps the same claps.
1 | Which layakari is slowest? | Aadhi | Pauni | Kuwadi | Aadhi is one half and pauni three quarters.
2 | Which order goes from slow to fast? | Pauni, barabar, kuwadi, aadi | Barabar, pauni, aadi, kuwadi | Kuwadi, pauni, barabar, aadi | They are 3/4, 1, 5/4 and 3/2.
2 | How many bols come in 16 matras of Teentaal in aadi laya? | 24 | 20 | 28 | 16 × 3/2 is 24.
2 | Which laya lies just below dugun? | Biadi | Aadi | Kuwadi | Biadi is 1¾.
3 | How many bols come in one avartan of Ektaal in kuwadi laya? | 15 | 18 | 9 | 12 × 5/4 is 15.
3 | In aadi laya, how often do a bol and a matra begin together? | Every 2 matras | Every 4 matras | On every matra | Three bols fill two matras exactly.
3 | In biadi laya, how often do a bol and a matra begin together? | Every 4 matras | Every 2 matras | Only on sam | Seven bols fill four matras exactly.
# more--using-hands
1 | What is viniyoga? | The list of uses of a gesture | A kind of spin | A costume | One gesture can have many uses.
1 | What changes the meaning of Pataka? | Where it is held, how it moves and the eyes | Nothing | The colour of the costume | It can be a cloud or the word stop.
1 | What does Kathak call its hand movements? | Hastak | Tatkar | Theka | They often flow from one shape to the next.
2 | What does viniyoga ask you to learn? | The uses of each gesture | The names of the drums | The dates of the gurus | One hasta can have dozens of uses.
3 | How does Kathak treat formal mudras on stage? | It mixes them with natural gesture | It never uses them | It uses only joined hands | Know the names, dance the meaning.
# padhati--taal-lipi
1 | Which sign marks khali in Bhatkhande notation? | 0 | X | + | X is sam. The plus sign is Paluskar's khali.
1 | What does one arc under the bols mean? | One matra | One vibhag | One avartan | All the bols above it are spoken in one matra.
1 | Which sign marks sam in Bhatkhande notation? | X | 0 | + | 0 is khali.
1 | What does lipi mean? | Script | Rhythm | Dance | Taal lipi is the way to write a taal.
2 | What does an upright line show in Bhatkhande notation? | The end of a vibhag | A held bol | A clap | An avagraha or a dash holds a bol.
2 | What does ऽ after a bol mean? | The bol is held | The bol is louder | The bol is left out | A dash is also used.
3 | Which signs does Paluskar use for sam and khali? | 1 and + | X and 0 | 0 and 1 | X and 0 are Bhatkhande's signs.
3 | Where did V. D. Paluskar found the Gandharva Mahavidyalaya in 1901? | Lahore | Lucknow | Pune | He lived from 1872 to 1931.
# padhati--taal-likhit
1 | In dugun, how often does the theka pass in one cycle? | Twice | Once | Four times | Two bols share each beat.
1 | What do you write below the first beat of a vibhag? | Its sign | The name of the guru | The speed | X, 0 or the number of the clap.
2 | How do you check a taal written in dugun? | There are as many arcs as matras | There are half as many arcs as matras | There are no signs | Each arc holds two bols.
# padhati--gat-palta-baant--baant
1 | What does baant do? | It rearranges the bols of a phrase | It ends a piece | It slows the taal | Nothing new is added. The same bols change places.
# padhati--gat-palta-baant
1 | What does the turn called palta do? | It changes one image or person into another | It ends the taal | It greets the audience | It is the doorway between two images.
1 | What does a gat nikas show? | One image and a walk | A whole story | Only footwork | A veil, a flute or a pitcher, for example.
2 | What does the word baant mean? | Division | Return | Arrival | The bols of a phrase are divided and arranged again.
2 | From "ta thei thei tat" a dancer makes "thei tat ta thei". What is it? | Baant | Gat palta | Salami | The same bols keep changing places.
2 | Which bols are typical of a toda? | Tigdha digdig thei | Dhin na dhin na | Ho Rama | A toda is made of dance bols and ends with a tihaai.
3 | Which of these tells a whole story? | Gat bhav | Gat nikas | Gat palta | Nikas is one image and palta is the turn.
3 | What do baant and toda have in common? | Both are made from dance bols | Both have no taal | Both are sung | Baant rearranges the bols and a toda is a finished composition.
3 | "Ta thei thei tat" is given. Which line is a baant of it? | Tat ta thei thei | Ta thei ta ta | Dha dhin dhin dha | A baant uses the same bols: one ta, two thei and one tat.
# padhati--anga-pratyanga-upanga
1 | Which of these is an upanga? | The eyebrow | The waist | The thigh | The waist is an anga and the thigh a pratyanga.
1 | How many angas are there? | Six | Three | Ten | Head, hands, chest, sides, waist and feet.
2 | Which of these is a pratyanga? | The arm | The head | The lip | The head is an anga and the lip an upanga.
2 | What is the work of the upangas? | They make the feeling visible | They carry the weight | They join the limbs | They are mostly parts of the face.
3 | Which list holds only pratyangas? | Shoulders, back, thighs | Chest, sides, feet | Eyes, nose, chin | The first joins, the second are angas, the third upangas.
3 | Which book added the group pratyanga? | Abhinaya Darpana | Natyashastra | Gita Govinda | The Natyashastra speaks of anga and upanga.
# padhati--layakari-teentaal
1 | What is aadhi laya? | Half speed | Double speed | Three times the speed | One bol lasts two matras.
1 | Which layakari is 1½? | Aadi | Kuadi | Biadi | Kuadi is 1¼ and biadi 1¾.
2 | How many bols go into how many beats in kuadi laya? | 5 in 4 | 3 in 2 | 7 in 4 | Kuadi is 1¼.
2 | What is biadi laya? | 7 bols in 4 matras | 5 bols in 4 matras | 3 bols in 2 matras | Its speed is 1¾.
2 | What is pauni laya? | 3 bols in 4 matras | 4 bols in 3 matras | 1 bol in 2 matras | Its speed is ¾.
2 | In aadi laya, how many parts has each beat, and how many does each bol take? | 3 parts, 2 for each bol | 2 parts, 3 for each bol | 5 parts, 4 for each bol | The fraction is 3/2.
3 | In aadi laya, how many beats does one theka of Teentaal take? | 10⅔ | 8 | 12⅘ | 16 divided by 1½.
3 | In kuadi laya, how many matras does one theka of Teentaal take? | 12⅘ | 10⅔ | 9⅐ | 16 divided by 1¼.
3 | After how many beats must the theka start in aadi laya to end on sam? | 5⅓ | 3⅕ | 10⅔ | 16 minus 10⅔.
3 | How many avagrahas follow each bol of Teentaal in biadi laya? | 3 | 1 | 4 | Each beat has 7 parts and each bol takes 4 of them.
# padhati--visharad-terms
1 | What is a tihaai without a pause called? | Bedam | Damdar | Tipalli | Dam is breath, and bedam is without it.
1 | Tribhanga bends the body at the neck, the waist and … | the knee | the elbow | the wrist | It is Krishna's pose with the flute.
2 | In a farmaishi piece, which dha meets sam in the second round? | The second | The first | The third | First, second, third: one for each round.
2 | What is a tipalli? | A composition in three parts, each faster | A tihaai without pause | A song of eight verses | The taal does not hurry. Only the bols do.
2* | What do anulom and pratilom mean in laya? | From slow to fast, and back | From soft to loud, and back | From right to left, and back | Barabar, dugun, tigun, chaugun, and the same road back.
3* | How many dha has a kamali chakkardar, and which meet sam? | 27: the 1st, 14th and 27th | 9: the 1st, 5th and 9th | 27: the 9th, 18th and 27th | It is a harder relative of the farmaishi.
3* | What do nyas and vinyas mean? | Placing, and arranging the placements | Fast and slow | Question and answer | Each movement starts and ends in a planned place.
3* | In the dance words of Braj, what is daant in laag-daant? | The sudden check that stops a movement | A light spring | A turn on one foot | Laag is the light, reaching movement.
3 | What mixes a parmelu? | Bols of dance, tabla, pakhawaj and sounds of nature | Four ragas | Two taals at once | The old name pramelu is linked with a meeting.
# padhati--laya-taal-udgam
1 | From which instrument of Shiva do the syllables of rhythm come, by tradition? | Damaru | Veena | Flute | It is his small hourglass drum.
2 | Which text lists 120 deshi taals? | Sangita Ratnakara | Gita Govinda | Abhinaya Darpana | Sharngadeva wrote it in the 13th century.
2 | In the popular saying, which two dances give taal its name? | Tandava and lasya | Tatkar and ladi | Tarana and lavani | Ta from tandava and la from lasya.
2 | What is the difference between laya and taal? | Laya flows, taal measures | Laya is loud, taal is soft | There is none | Laya exists in nature. People made taal.
3 | From which root do scholars derive the word taal? | Tal, a base | Tan, to stretch | Las, to play | Song, playing and dance stand on it.
3 | Which drum carried the theka for dhrupad? | Pakhawaj | Tabla | Chenda | The tabla carries it for khyal, thumri and Kathak.
# jivani--bindadin-maharaj
1 | Which brother was the poet with about 1,500 thumris? | Bindadin Maharaj | Kalika Prasad | Lachhu Maharaj | Kalika Prasad was the master of laya.
2 | Which house of Lucknow is now a museum of Kathak? | The Kalka-Bindadin ki Dyodhi | The Matiya Burj | The Gunijankhana | It was the home of the two brothers.
3 | Which great pakhawaj player met young Bindadin in a contest, as the family tells? | Kudau Singh | Ram Gopal | Fateh Singh | He was about twelve years old then.
3 | Who were the gurus of Bindadin Maharaj? | Durga Prasad and Thakur Prasad | Achchan and Shambhu | Dulhaji and Chunnilal | His father and his uncle.
# jivani--kalika-prasad
1 | Who were the three sons of Kalika Prasad? | Achchan, Lachhu and Shambhu | Hari, Hanuman and Narayan | Jailal, Sundar and Durga | Jagannath, Baijnath and Shambhunath were their real names.
2 | For what is Kalika Prasad remembered? | Laya and layakari | Films | Seated abhinaya | His brother Bindadin was the poet.
3 | What was the real name of Achchan Maharaj? | Jagannath | Baijnath | Shambhunath | Baijnath was Lachhu Maharaj. | jivani--achchan-maharaj
# jivani--hari-hanuman-prasad
1 | To which gharana did Hari Prasad and Hanuman Prasad belong? | Jaipur | Lucknow | Raigarh | Their father was Dulhaji.
2 | Which pair was called Devpari ki jodi? | Hari Prasad and Hanuman Prasad | Kalka and Bindadin | Jailal and Sundar Prasad | They were the sons of Dulhaji of Jaipur.
2 | Which brother was the master of tandava? | Hari Prasad | Hanuman Prasad | Neither | Hanuman Prasad was the master of lasya.
3 | What does akash chari mean, for which Hari Prasad was famous? | Movements in the air | Steps on a brass plate | Turns on the heel | He was also known for his fast turns.
3 | Which three were the sons of Hanuman Prasad? | Mohanlal, Chiranjilal and Narayan Prasad | Achchan, Lachhu and Shambhu | Jailal, Sundar and Ram Gopal | All three became dancers.
# jivani--achchan-maharaj
2 | What did people say first about Achchan Maharaj's dance? | He was heavy, yet moved as lightly as a feather | He danced on a brass plate | He never danced abhinaya | His gat was admired above all.
3 | At which courts did Achchan Maharaj serve? | Rampur and Raigarh | Jodhpur and Sikar | Indore and Patiala | He later taught in Delhi.
# jivani--lachhu-maharaj
1 | Which Maharaj worked on Mughal-e-Azam and Pakeezah? | Lachhu Maharaj | Shambhu Maharaj | Achchan Maharaj | He took Kathak to the films.
2 | Which film did Lachhu Maharaj work on in 1960? | Mughal-e-Azam | Devdas | Shatranj Ke Khilari | Pakeezah followed in 1972.
3 | Which dance dramas did Lachhu Maharaj make? | Goutam Buddha and Chandravali | Shakuntala and Meghadoot | Ghanashyam and Malati Madhav | He moved many dancers as one picture.
# jivani--shambhu-maharaj
1 | For what is Shambhu Maharaj remembered above all? | Abhinaya | Akash chari | Bols of nature | He could show one line of thumri in many ways.
2 | What did Shambhu Maharaj call the soul of Kathak? | Bhava | Speed | The costume | Long tatkar without feeling did not impress him.
3 | Which institution did Shambhu Maharaj join in 1952? | Bharatiya Kala Kendra, Delhi | Marris College, Lucknow | Kalashram, Delhi | He headed its Kathak department.
# jivani--birju-maharaj
1 | Who was the father of Birju Maharaj? | Achchan Maharaj | Lachhu Maharaj | Shambhu Maharaj | The other two were his uncles and also his gurus. | jivani--achchan-maharaj
1 | Which school did Birju Maharaj found? | Kalashram | Chhandam | Kalakshetra | It is in Delhi.
2 | What was the real name of Birju Maharaj? | Brijmohan Nath Mishra | Baijnath Prasad | Shambhunath Mishra | He was the son of Achchan Maharaj.
2 | For which film of Satyajit Ray did Birju Maharaj compose? | Shatranj Ke Khilari | Jalsaghar | Mother India | It is set in old Lucknow.
3 | In which year did Birju Maharaj receive the Padma Vibhushan? | 1986 | 1964 | 2012 | 1964 was the Akademi Award and 2012 a National Film Award.
# jivani--narayan-prasad
1 | Who was the father of Narayan Prasad? | Hanuman Prasad | Kalika Prasad | Chunnilal | He belonged to the Jaipur gharana.
2 | For which pieces was Narayan Prasad known? | Kavitts and bhajans | Film songs | Ballets | He recited so clearly that the audience saw the poem.
3 | Which title did Narayan Prasad receive in 1957? | Nrityacharya | Natraj | Sangeet Samrat | He lived from 1908 to 1958.
# jivani--jailal
1 | For what is Pt. Jailal best remembered? | Difficult layakari | Seated thumri | Films | He was a drummer as well as a dancer.
2 | Who was Jailal's brother? | Sundar Prasad | Narayan Prasad | Lachhu Maharaj | Their father was Chunnilal.
3 | Which two children of Jailal became dancers? | Ram Gopal and Jai Kumari | Jaikishan and Mamta | Devi Lal and Durga Lal | Jai Kumari was among the first women to dance the bold Jaipur repertoire in public.
3 | In which city did Jailal teach in his last years? | Calcutta | Bombay | Lahore | He carried the Jaipur style to the east.
# jivani--sundar-prasad
1 | To which gharana did Sundar Prasad belong by birth? | Jaipur | Banaras | Lucknow | He also learned in Lucknow.
2 | Which Lucknow master was also a guru of Sundar Prasad? | Bindadin Maharaj | Birju Maharaj | Wajid Ali Shah | He named his school in Bombay after him.
3 | What did Sundar Prasad open in Bombay in the 1930s? | The Maharaj Bindadin School of Kathak | The Kathak Kendra | The Marris College | From 1958 he taught in Delhi.
# jivani--mohanrao-kalyanpurkar
1 | From how many gharanas did Mohanrao Kalyanpurkar learn? | Two | One | Four | Jaipur and Lucknow.
2 | Which guru taught at Marris College, Lucknow? | Mohanrao Kalyanpurkar | Kundanlal Gangani | Krishna Kumar | He taught there from 1939 to 1967.
3 | Who is the best-known pupil of Mohanrao Kalyanpurkar? | Rohini Bhate | Durga Lal | Sitara Devi | She taught in Pune.
3 | Which ballets did Mohanrao Kalyanpurkar make? | Shakuntala, Meghadoot, Malati Madhav | Kalpana, Atah Kim, Dhabkar | Bhama Kalapam, Ghanashyam, Rahas | They have Sanskrit themes.
# jivani--kundanlal-gangani
1 | Which gharana did Kundanlal Gangani teach at Kathak Kendra? | Jaipur | Lucknow | Banaras | He came there in 1970.
2 | Who was the guru of Kundanlal Gangani? | Narayan Prasad | Jailal | Bindadin Maharaj | He was his mother's brother.
3 | In which city did Kundanlal Gangani begin to teach in 1953? | Baroda | Bareilly | Madras | He taught at the university there.
# jivani--durga-lal
1 | To which gharana did Durga Lal belong? | Jaipur | Lucknow | Raigarh | His brother Devi Lal danced too.
2 | Who was the guru of Durga Lal? | Sundar Prasad | Narayan Prasad | Sukhdev Maharaj | Durga Lal and his brother Devi Lal both learned from him. | jivani--sundar-prasad
3 | In which ballet did Durga Lal dance the leading role in 1989? | Ghanashyam | Kalpana | Goutam Buddha | Ravi Shankar composed it.
# jivani--gopi-krishna
1 | Who danced the leading role in Jhanak Jhanak Payal Baaje? | Gopi Krishna | Durga Lal | Birju Maharaj | The film came out in 1955.
2 | Who was the grandfather and guru of Gopi Krishna? | Sukhdev Maharaj | Gopal Das | Achchan Maharaj | Sitara Devi was his aunt.
3 | For how long did Gopi Krishna once dance without a break? | 9 hours and 20 minutes | 3 hours | 24 hours | It was reported as a record.
# jivani--sitara-devi
1 | Who gave Sitara Devi the title Nritya Samragni? | Rabindranath Tagore | V. Shantaram | Wajid Ali Shah | He saw her dance when she was about sixteen.
2 | What does the title Nritya Samragni mean? | Empress of dance | Queen of song | Mother of Kathak | Tagore gave it to her.
3 | Which honour did Sitara Devi refuse? | Padma Bhushan | Padma Shri | Kalidas Samman | She felt that it came too late.
3 | In which hall of New York did Sitara Devi dance in 1976? | Carnegie Hall | Royal Albert Hall | Town Hall | The Royal Albert Hall is in London, where she danced in 1967.
# jivani--krishna-kumar
1 | To which gharana did Maharaj Krishna Kumar belong? | Banaras | Jaipur | Raigarh | He came from the line of Janki Prasad.
2 | Where did Maharaj Krishna Kumar open a school in 1947? | Bareilly | Baroda | Bombay | He received the Padma Shri in 1992.
3 | Who was the father of Maharaj Krishna Kumar? | Gopal Das | Sukhdev Maharaj | Shivlal | Gopal Das had taken the style to Lahore.
# jivani--gurus-today
1 | Who is the son of Kundanlal Gangani, a guru of today? | Rajendra Gangani | Deepak Maharaj | Durga Lal | He belongs to the Jaipur gharana.
2 | Which guru of today is the foremost pupil of Birju Maharaj? | Saswati Sen | Uma Dogra | Prerana Shrimali | She danced in Shatranj Ke Khilari.
2 | Whose pupil is Uma Dogra? | Durga Lal | Shambhu Maharaj | Gopi Krishna | She teaches the Jaipur style in Mumbai.
3 | Which guru founded Nad-Roop in Pune? | Shama Bhate | Shovana Narayan | Sunayana Hazarilal | She is a pupil of Rohini Bhate.
3 | Which guru of today carries the Janki Prasad line of Banaras? | Sunayana Hazarilal | Maneesha Sathe | Saswati Sen | She received the Padma Shri in 2011.
# jivani--tabla-today
1 | What must a Kathak tabla player keep steady? | The theka | The lights | The costume | The dancer plays against it.
2 | Which tabla artist comes from the Gangani family of Jaipur? | Fateh Singh Gangani | Kalinath Mishra | Nikhil Phatak | He plays for many Kathak dancers.
3 | Which tabla artist of the Banaras gharana played with Birju Maharaj? | Kalinath Mishra | Shakeel Ahmed Khan | Yogesh Gangani | He also plays with Uma Dogra.
# jivani--wajid-ali-shah
1 | What did Wajid Ali Shah stage at his court? | The Rahas | Ghanashyam | Malati Madhav | It was his own form of Krishna's raas.
2 | Under which pen name did Wajid Ali Shah write songs? | Akhtarpiya | Giridhar | Sur Shyam | He wrote many thumris.
3 | Where did Wajid Ali Shah live after 1856? | Matiya Burj, near Calcutta | Rampur | Lahore | He built a little Lucknow there.
3 | What was the parikhana? | Groups of women trained at his court | A temple in Braj | A book on taal | He trained them in music and dance.
# jivani--chakradhar-singh
1 | Which court brought Lucknow and Jaipur masters together? | Raigarh | Rampur | Maihar | Raja Chakradhar Singh made it a home of both.
2 | Which children did Raja Chakradhar Singh have trained at his cost? | Gifted children from the villages | Only princes | Children from Calcutta | Kartik Ram and Kalyandas were among them.
3 | How do the two patrons differ? | Wajid Ali Shah stands for thumri and Rahas, Chakradhar Singh for bols and books | Wajid Ali Shah stands for books on taal, Chakradhar Singh for thumri | Both ruled Raigarh | One shaped Lucknow and the other Raigarh. | jivani--wajid-ali-shah
# jivani--surdas
1 | Which rasa is Surdas most loved for? | Vatsalya | Raudra | Bibhatsa | He sings of Yashoda and her child.
2 | In which language did Surdas write? | Braj Bhasha | Awadhi | Sanskrit | His great work is the Sur Sagar.
2 | What does little Krishna say in Surdas's best-known song? | That he has not eaten the butter | That he is hungry | That he wants a flute | The butter is still on his face.
3 | What were the Ashtachhap? | Eight poets who sang in the temple of Shrinathji | Eight nayikas | Eight books on Krishna | Surdas is counted among them.
3 | About what do the songs called Bhramar Geet speak? | The gopis speak to a bee after Krishna has gone | A battle in Lanka | The birth of Rama | Their mood is viraha.
# jivani--meerabai
1 | What signature closes Meera's songs? | Giridhar Nagar | Akhtarpiya | Sur Shyam | Akhtarpiya is the pen name of Wajid Ali Shah.
2 | Which bhajan says that Meera tied ghungroo and danced? | Pag ghungroo bandh Meera nachi re | Maiya mori | Kaahe chhed | In it the tatkar becomes part of the story.
3 | Which kind of bhakti is Meera's? | Madhurya, as a beloved | Vatsalya, as a mother | Dasya, as a servant only | She saw Krishna as her Lord and husband.
3 | Who was Meera's guru, by tradition? | Ravidas | Vallabhacharya | Tulsidas | Vallabhacharya was the guru of Surdas.
# katha--gayan-shaili
1 | Which poet wrote the ashtapadis? | Jayadeva | Tulsidas | Surdas | They are the songs of his Gita Govinda.
1 | Which song belongs to the rainy season? | Kajri | Chaiti | Hori | Chaiti belongs to Chaitra and hori to Phalgun.
1 | In which month are hori songs sung? | Phalgun, at Holi | Sawan, in the rains | Kartik, at Diwali | They tell of Krishna and the play of colours.
2 | What is joined in a chaturang? | Khyal words, tarana, sargam and drum bols | Four taals | Four ragas | Chatur is four, rang is colour.
2 | With which call do the lines of a chaiti close? | Ho Rama | Ta na na | Wah wah | Chaitra is the month in which Rama was born.
2 | Which drum goes with dhrupad? | Pakhawaj | Dholki | Pung | Dhrupad is grave, slow and pure.
3 | Which are the four parts of a dhrupad? | Sthayi, antara, sanchari, abhog | Words, tarana, sargam, bols | Vandana, thaat, aamad, ladi | The second list is a chaturang.
3 | What is a tirvat, or tilwat, made of? | Bols of the pakhawaj or tabla | Names of the notes | Couplets in Sanskrit | Feet and voice say the same bols.
3 | With whom does tradition connect the tarana? | Amir Khusrau | Tansen | Keshavdas | Its syllables have no ordinary meaning.
# katha--dashavatar-katha--kurma
1 | Which avatar carried Mount Mandara on his back? | Kurma | Varaha | Matsya | The gods and demons churned the ocean of milk.
3 | What was the rope when the ocean was churned? | The snake Vasuki | The river Yamuna | The hair of Shiva | Mount Mandara was the rod.
# katha--dashavatar-katha--vamana
1 | How many steps of land did Vamana ask for? | Three | One | Seven | The third step fell on Bali's own head.
# katha--dashavatar-katha--matsya
1 | Which avatar saved the boat of Manu in the flood? | Matsya | Vamana | Kalki | The fish pulled it by its horn.
# katha--dashavatar-katha--varaha
2 | What did Varaha lift on his tusks? | The Earth | Mount Mandara | The Vedas | The demon Hiranyaksha had pushed her under the sea.
# katha--dashavatar-katha--narasimha
2 | Whom did Narasimha protect? | Prahlad | Bali | Jamadagni | He came out of a pillar.
3 | At what hour did Narasimha come, and why? | At dusk, neither day nor night | At noon, when all could see | At midnight, in secret | Hiranyakashipu could be killed neither by day nor by night.
# katha--dashavatar-katha
2 | Which avatar carries a plough? | Balarama | Parashurama | Rama | Parashurama has an axe and Rama a bow.
3 | Which order of the avatars is right? | Matsya, Kurma, Varaha, Narasimha | Kurma, Matsya, Narasimha, Varaha | Varaha, Matsya, Kurma, Vamana | From the water to the land, and then half man, half lion.
# katha--mahakavya
1 | Who wrote the Ramayana in Sanskrit? | Valmiki | Vyasa | Jayadeva | Tulsidas told the story again in Awadhi.
2 | Which book of the Bhagavata Purana tells the life of Krishna? | The tenth | The first | The twelfth | The raas is told there in five chapters.
2 | Which epic is the longest in the world? | Mahabharata | Ramayana | Gita Govinda | It has about 100,000 verses.
3 | How many songs, the ashtapadis, are in the Gita Govinda? | 24 | 8 | 108 | The poem has twelve parts.
3 | Which work gives the dancer conflict above all? | Mahabharata | Ramayana | Bhagavata Purana | The Ramayana gives duty and the Bhagavata devotion.
# katha--puranic-dance
1 | Who taught dance to princess Uttara? | Arjuna as Brihannala | Krishna | Chitrasena | Chitrasena had been Arjuna's own teacher.
2 | How did Mohini defeat Bhasmasura? | He copied her dance and touched his own head | With an arrow | She hid the amrita | Whatever he touched was burnt.
2 | Who learned lasya from Parvati and passed it on? | Usha | Urvashi | Uttara | She taught the women of Dwarka.
3 | From whom did Arjuna learn music and dance? | The Gandharva Chitrasena | The sage Bharata | Tandu | Later he taught Uttara as Brihannala.
# katha--prachin-kaal
1 | Where was the bronze Dancing Girl found? | Mohenjo-daro | Sanchi | Bhimbetka | She is about 4,500 years old.
2 | Where are the oldest pictures of dance in India? | The rock shelters of Bhimbetka | The caves of Ajanta | The temple of Puri | They are from the Stone Age.
3 | In Malavikagnimitra, how is a teacher judged? | By what the pupil can do | By his own dance | By his age | Malavika dances for her teacher and wins.
3 | Which rule books for performers does Panini mention? | The Nata Sutras | The Yoga Sutras | The Dasharupaka | They belong to Shilalin and Krishashva.
3 | Which caves in Chhattisgarh are called one of the oldest theatres? | Jogimara and Sitabenga | Udayagiri and Khandagiri | Bharhut and Sanchi | They are from about the 3rd century BCE.
# katha--gatbhav-katha
1 | What does a palta do in a gat bhav? | It changes the role | It ends the story | It slows the laya | With a turn the dancer becomes the next person.
2 | Where should you stay longest in a gat bhav? | At the turning point | At the first step | At the greeting | Something changes there.
2 | In which tense do you write the events of a gat bhav? | The present tense | The future tense | The past tense | One event after another, with the bhava of each step.
3 | What is the turning point of Makhan Chori? | Yashoda sees his face and the stick falls | Krishna wakes up | The gopis fetch water | Her anger melts into vatsalya.
3 | Which rasa sums up Makhan Chori? | Vatsalya, with hasya on the way | Raudra | Vira | It is the love of a mother.
# katha--hasta-tulana
1 | How many single-hand hastas has the Abhinaya Darpana? | 28 | 24 | 23 | The Natyashastra has 24.
2 | How many joined hands does the Natyashastra have? | 13 | 23 | 24 | It has 24 single hands.
3 | Which hasta is in the Natyashastra list but not among the 28? | Urnanabha | Mayura | Trishula | Urnanabha is the spider.
3 | Which hand is only in the Abhinaya Darpana list? | Mayura | Pataka | Urnanabha | Urnanabha is only in the Natyashastra list.
3 | Which groups does the Abhinaya Darpana add? | Hands for gods, avatars and planets | Hands for ragas | Hands for each month | The Natyashastra has no such groups.
# katha--nayika-jaati
1 | Which jaati nayika loves music, painting and poetry? | Chitrini | Hastini | Shankhini | Chitra is a picture.
1 | Which jaati nayika is like a lotus? | Padmini | Hastini | Shankhini | Padma is the lotus.
2 | Which jaati nayika is proud and quick to anger? | Shankhini | Padmini | Chitrini | Shankha is the conch.
3 | Which walk belongs to Padmini? | Like a swan | Like an elephant | Firm and quick | The elephant walk is Hastini's.
3 | From which book does the division by jaati come? | The Ratirahasya and later poets | The Natyashastra | The Abhinaya Darpana | Keshavdas also uses it.
# vichar--parichay
2 | What do you name about your institute? | Its name and city | Its colour | Its fees | You can add when you joined.
2 | Which three things does a good sentence about your guru hold? | Name, title and gharana | Age, height and city | Only the first name | Ask your teacher which title to use.
3 | Which five facts make a good answer on Kathak? | North India, katha, ghungroo and tatkar, chakkars and abhinaya, gharanas | Kerala, make-up, crown, drums, night | Assam, monks, silk, khol, plays | The second is Kathakali and the third Sattriya.
3 | You do not know the answer to a question. What is best? | Say so politely | Stay silent and look away | Give any answer | Good manners count from the first examination.
# vichar--loknritya
1 | Which folk dance belongs to Maharashtra? | Lavani | Ghoomar | Bihu | Ghoomar is from Rajasthan and Bihu from Assam.
1 | Round what do people dance the garba? | A lamp or an image of the goddess | A brass plate | A tree with bells | It belongs to the nine nights of Navratri.
2 | From which state does ghoomar come? | Rajasthan | Punjab | Goa | Women turn slowly in wide ghagras.
2 | At which festival is bihu danced? | Rongali Bihu, in spring | Navratri | Holi | It is a dance of Assam.
3 | Which folk dance belongs to Kashmir? | Rouf | Fugdi | Panthi | Fugdi is from Goa and Panthi from Chhattisgarh.
3 | What is the main difference between folk and classical dance? | Folk is learned by joining in, classical from a guru for years | Folk has no music, classical has | Folk is always solo, classical is always in groups | Folk dance gives shared joy, classical dance rasa for an audience.
# vichar--aadhunik-nritya
1 | Who made the film Kalpana and opened a dance centre at Almora? | Uday Shankar | Akram Khan | V. Shantaram | He is a pioneer of modern Indian dance.
2 | What marks aadhunik nritya? | Free movement for a new theme | Only old stories | Only one dancer | It is not a mixture of everything.
3 | Which works did Kumudini Lakhia make? | Dhabkar and Atah Kim | Chitrangada and Chandalika | Kalpana and Ghanashyam | The second pair are dance dramas by Tagore.
# vichar--mandir-darbar
1 | Which tradition is that of the temple? | Mandir | Darbar | Mehfil | Darbar is the court.
2 | Which pieces come from the darbar tradition? | Aamad and salami | Kirtan and vandana | Bhajan and kavitt | They greeted the ruler and his guests.
2 | With which piece did the temple tradition begin? | Vandana | Salami | Ghazal | The court began with aamad and salami.
3 | Which list belongs to the darbar tradition? | Thaat, thumri, ghazal, tarana | Bhajan, kirtan, vandana, raas | Kavitt, bhajan, kirtan, vandana | Its rasas were shringara and adbhuta.
3 | Which languages lived at the court? | Urdu, Persian words and Braj | Tamil and Telugu | Only Sanskrit | The temple used Sanskrit, Braj and Awadhi.
# vichar--veshbhusha-vadya
1 | In which style does face paint show the character? | Kathakali | Odissi | Manipuri | Green is the noble hero.
2 | What is the kumil? | The round skirt of Manipuri | The crown of Odissi | A drum of Kerala | It is stiff and shines with mirrors.
2 | Which drum leads Kathakali? | Chenda | Pung | Mardala | Pung is Manipuri and mardala is Odissi.
2 | What is the main drum of Odissi? | Mardala | Mridangam | Pung | It is the pakhawaj of Odisha.
3 | Which costume has a white crown of pith like a temple tower? | Odissi | Kuchipudi | Manipuri | The crown is called tahiya.
3 | Which instruments belong to Mohiniyattam? | Maddalam, edakka, veena, kuzhitalam | Pung, kartal, pena, conch | Khol, bhortal, doba | The second list is Manipuri and the third Sattriya.
# vichar--kathak-labh
1 | Which benefit do balance and strong legs belong to? | Physical | Intellectual | Psychological | Tatkar and chakkars train them.
2 | Which benefit is it when long bols train the memory? | Intellectual | Physical | Social | Layakari trains counting and attention.
2 | Which benefit is self-confidence on a stage? | Psychological | Physical | Intellectual | Riyaz also teaches patience.
3 | Why is layakari called an intellectual benefit? | It is arithmetic that you can feel | It strengthens the ankles | It lets feelings out | You count, listen and move at once.
# vichar--guru-shishya
1 | What does parampara mean? | An unbroken chain | A wooden stage | A sudden stop | Knowledge passes from guru to shishya.
2 | What is ganda bandhan? | A ceremony that binds guru and pupil | A kind of tihai | A stage light | A thread is tied on the pupil's wrist.
2 | What does shraddha mean in a shishya? | Trust in the guru and the art | A loud voice | Speed | Vinaya is modesty.
3 | On which day do pupils thank their gurus? | Guru Purnima, the full moon of Ashadha | Holi, the full moon of Phalgun | Sharad Purnima | It falls in June or July.
# vichar--videsh-mein
2 | Who founded the Chhandam school in California? | Chitresh Das | Nahid Siddiqui | Pratap Pawar | He also created Kathak yoga.
2 | With which ballerina did Uday Shankar dance? | Anna Pavlova | Madame Menaka | Rukmini Devi | Later he toured with his own company.
3 | Who joins Kathak and contemporary dance in Britain? | Akram Khan | Chitresh Das | Uday Shankar | He is a pupil of Pratap Pawar.
3 | Which council of India sends artists abroad and gives scholarships? | Indian Council for Cultural Relations | Kerala Kalamandalam | Jayantika | Its short name is ICCR.
# vichar--manch-takneek
1 | What is a cyclorama? | A large pale curtain at the back of the stage | A floor microphone | A moving spotlight | With light it becomes sky or sea.
2 | What do floor microphones pick up? | Tatkar and ghungroo | The words of the singer | The lights | The mixer balances them with the tabla.
3 | Why is side light loved for dance? | It gives the body depth | It hides the feet | It is the cheapest | For abhinaya the face must also be lit.
# vichar--kala-sambandh
2 | Which text links image making, painting, dance and song in one chain? | Vishnudharmottara Purana | Gita Govinda | Sangita Ratnakara | The sage explains it to a king.
2 | What does painting give to dance? | Colour, composition and pose | Taal and bols | Words | Ragamala and nayika miniatures teach dress and look.
3 | At which temple are the karanas of the Natyashastra carved? | Chidambaram | Puri | Dwarka | Sculptors took their poses from dancers.
3 | What do all the arts share as their aim? | Rasa | Speed | Fame | Voice, colour, stone and word are only different materials.
# vichar--raas-kathak
1 | What is the name of Wajid Ali Shah's form of the raas? | Rahas | Tarangam | Lavani | He staged it in Lucknow.
2 | On which night does the raas take place in the Bhagavata Purana? | The full moon of autumn | The new moon of spring | The first night of the rains | Each gopi believed that Krishna danced only with her.
3 | How should you write about who influenced whom? | Raas and Kathak influenced each other | Kathak made the raas | They never met | Scholars do not agree, so this is the safe sentence.
3 | How does the Raas Lila differ from Kathak? | Each person has one role, in a group | One dancer plays every role | It has no songs | In Kathak one dancer has every role.
# vichar--thumri-kathak
1 | What is a thumri mostly about? | Love, often of Radha and Krishna | War | The harvest | The words are few and full of feeling.
2 | From which word do people derive thumri? | Thumak, a graceful step | Tham, stop | Taal, a base | The ghungroo ring with the step.
3 | What is a bol banav thumri? | Slow, with each word turned over and coloured | Quick, with many words | Only drum bols | The quick one is the bandish ki thumri.
3 | What closes a thumri so that the feet can dance? | A laggi | A vandana | A salami | It is a quick passage on the tabla.
# vichar--kavitta-thumri
1 | How does a kavitta differ from a thumri? | It is spoken in strict taal | It has no words | It is only played | The thumri is sung, and one line is repeated.
2 | Where does the kavitta stand in a recital? | With tukda and paran | In the abhinaya part with thumri | After the last tarana | It joins nritta and nritya.
3 | How is one word shown in a kavitta and in a thumri? | Once on its beat, and in many ways | In many ways, and once on its beat | In both only with the feet | The kavitta paints on the beat, the thumri between the beats.
# vichar--nartak-gun-dosh
2 | Which of the ten qualities means steadiness? | Sthiratva | Java | Medha | Java is speed and medha intelligence.
2 | What is rekha among the qualities of a dancer? | Clean line and symmetry | Clear speech | Devotion | It is one of the ten qualities.
3 | What are the ten inner qualities called? | Antah prana | Bahih prana | Dasha prana of taal | Bahih prana is what supports the dancer from outside.
3 | Which quality is medha? | Intelligence and memory | Ease without tiredness | A sense of song | Ashrama is ease and gita is a sense of song.
# padhati
1 | What does gaja mean in Gaj-jhampa? | Elephant | Lion | Mountain | The short third group gives a swaying step. | taal:gajjhampa
2 | How many matras has Shikhar taal? | 17 | 15 | 18 | Matta has 18, and Gaj-jhampa has 15. | @visharad-purna
2 | Which two taals of our list have 15 matras? | Gaj-jhampa and Pancham Sawari | Raas and Dhamaar | Shikhar and Matta | Shikhar has 17, Matta 18, Raas 13 and Dhamaar 14. | @visharad-purna
3 | On which beats are the khalis of Matta? | 3, 9 and 17 | 4, 9 and 11 | 5, 11 and 13 | The other six vibhags begin with a clap. | @visharad-purna
3 | In dugun of Rupak, where does the second theka begin? | Halfway through beat 4 | On beat 4 | On beat 5 | Seven bols take three and a half beats. | @madhyama-purna
3 | On which beats is Raas taal clapped? | 1, 5, 7 and 11 | 1, 5, 9 and 13 | 1, 6 and 11 | Khali falls on 3 and 9. | taal:raas
# @prarambhik
1 | How many vibhags has Teentaal? | 4 | 2 | 6 | Each has four matras.
1 | On which matra is the khaali of Teentaal? | 9 | 5 | 13 | The hand turns up on 9.
1 | How is khaali shown with the hand? | The palm turns up, without a clap | With two claps | With a snap | Its sign is 0.
1 | What do you tell first about your guru when you introduce yourself? | The full name, with respect | The age | The address | Then you can add the gharana.
2 | How many matras lie from the first clap to the second in Teentaal? | 4 | 8 | 3 | The claps fall on 1, 5 and 13.
2 | Which bols does the second vibhag of Teentaal have? | Dha dhin dhin dha | Dha tin tin ta | Ta dhin dhin dha | It is the same as the first vibhag.
2 | How many matras has a tihaai with a phrase of 2 and a pause of 1? | 8 | 6 | 9 | 2 + 1 + 2 + 1 + 2.
2 | Which is the best answer to "What is Kathak"? | A classical dance of North India that tells stories | A folk dance for the harvest | A song of the rainy season | The name comes from katha, a story.
2 | After beat 16 of Teentaal comes sam again. What does it mean? | The cycle ends and begins again | The dance is over | The laya must change | Sam is the end and the beginning.
3 | Which bol falls on beat 13 of Teentaal? | Ta | Dha | Dhin | The fourth line is ta dhin dhin dha.
3 | A dancer claps on 1, 5 and 9. What is wrong in Teentaal? | Beat 9 is khaali, not a clap | Beat 5 has no clap | Beat 1 is silent | The claps are on 1, 5 and 13.
3 | You dance tatkar of 8 bols in barabar laya. How often does it fit into Teentaal? | Twice | Once | Four times | 8 + 8 make 16.
# @praveshika-pratham
2 | On which beat is the khaali of Dadra? | 4 | 3 | 5 | Dadra is 3 + 3.
2 | Which taal has 8 matras in two vibhags? | Keherwa | Dadra | Jhaptaal | It is 4 + 4.
3 | In dugun, how many arcs do you draw for one avartan of Dadra? | 6 | 3 | 12 | One arc is one matra, and each holds two bols.
3 | In dugun of Keherwa, on which beat does the second theka begin? | 5 | 4 | 3 | The theka of 8 bols takes 4 beats.
# @praveshika-purna
2 | How is the khaali vibhag of Jhaptaal written? | 0 on beat 6 | 0 on beat 3 | 0 on beat 8 | The signs X, 2, 0 and 3 stand on 1, 3, 6 and 8.
3 | In dugun of Jhaptaal, on which beat does the second theka begin? | 6 | 5 | 8 | Ten bols fill five beats.
# @madhyama-pratham
3 | In dugun of Ektaal, on which beat does the second theka begin? | 7 | 6 | 5 | Twelve bols fill six beats.
# %madhyama-purna
1 | Which hand in this list needs both hands? | Svastika | Kapittha | Arala | It is a samyukta hasta: two hands crossed at the wrists.
1 | Which language gave Kathak the word aamad? | Persian | Marathi | Tamil | It means coming, or entry.
1 | Which book did Nandikeshvara write? | Abhinaya Darpana | Natyashastra | Dasharupaka | Bharata wrote the Natyashastra, and Dhananjaya the Dasharupaka.
1 | Which gharana did Birju Maharaj belong to? | Lucknow | Jaipur | Raigarh | He was the son of Achchan Maharaj.
1 | Whose court made Kathak flourish in Lucknow? | Wajid Ali Shah's | Amir Khusrau's | Chakradhar Singh's | Chakradhar Singh was the patron of Raigarh.
1 | What does nikas mean in gat nikas? | Coming out, moving ahead | Sitting down | Speaking | The dancer comes forward with a gait and a pose.
1 | How many kinds of abhinaya are there? | 4 | 3 | 9 | Angika, vachika, aharya and sattvika.
1 | How many head movements does the Abhinaya Darpana list? | 9 | 4 | 28 | It lists 8 glances and 4 movements of the neck.
1 | How many single hands does the Abhinaya Darpana list? | 28 | 23 | 13 | 23 is the number of its joined hands.
1 | Who is meant by Natwar, the best of dancers? | Krishna | Ganesha | Rama | So natwari bols are Krishna's dance bols.
1 | Which hands show the flute? | Two Mrigashirshas | Two Patakas | Two Alapadmas | They are held beside the lips.
1 | From which state does Bhangra come? | Punjab | Assam | Gujarat | Bihu is from Assam and Garba from Gujarat.
1 | In which river did the snake Kaliya live? | Yamuna | Ganga | Narmada | Krishna danced on his hoods.
1 | Which saint-poet was blind and sang of Krishna's childhood? | Surdas | Tulsidas | Tukaram | His songs are collected in the Sursagar.
1 | Which gharana did Achchan Maharaj belong to? | Lucknow | Jaipur | Banaras | He was the eldest son of Kalika Prasad.
2 | In a composition, what does khanda jati mean? | Five syllables in one matra | Three syllables in one matra | Nine syllables in one matra | Tisra has 3, chatusra 4, mishra 7 and sankirna 9.
2 | How many jatis are there in all? | 5 | 3 | 7 | Tisra, chatusra, khanda, mishra and sankirna.
2 | Whose children were Jai Kumari and Ram Gopal? | Jailal's | Achchan Maharaj's | Hanuman Prasad's | Jailal belonged to the Jaipur gharana.
2 | Murali, matki and ghunghat are names of what? | Gats | Parans | Jatis | Flute, pot and veil: each names what the gat shows.
2 | What was the real name of Lachhu Maharaj? | Baijnath Prasad | Jagannath Prasad | Shambhunath | Jagannath was Achchan Maharaj, and Shambhunath was Shambhu Maharaj.
2 | Which joined hand is used for worship and a wedding blessing? | Katakavardhana | Utsanga | Shakata | Two Katakamukhas are crossed at the wrists.
2 | Which main limbs does a dancer count as anga? | Head, hands, chest, sides, hips, feet | Eyes, brows, lips, chin | Neck, arms, back, knees | They are six. The eyes and brows are upangas.
2 | To which abhinaya does padhant belong? | Vachika | Aharya | Sattvika | It uses the voice.
2 | Which of these is a sattvika bhava? | Vepathu | Rati | Krodha | Vepathu is trembling. Rati and krodha are sthayibhavas.
2 | What is the Indian name of the harmonium? | Samvadini | Sarod | Mridanga | Many syllabuses use this name.
2 | In which compositions do sounds of nature, such as birds and bells, appear? | Parmelu | Theka | Tatkar | Parmelu mixes bols of different sources.
2 | Which taal in this list is loved for light and semi-classical music? | Keherwa | Dhamaar | Jhaptaal | It has eight matras, 4 + 4.
2 | How many claps has Rupak? | 2 | 3 | 1 | They fall on 4 and 6. Its first beat is khaali. Tevra also has 7 matras, but 3 claps.
2 | Which brow movement goes with anger and wonder? | Utkshepa | Sahaja | Chatura | Sahaja is natural, and Chatura is gentle and loving.
2 | Which gharana likes bhajans more than thumris? | Jaipur | Lucknow | Banaras | Its patrons were Rajput kings who loved devotion.
2 | Which joined hand can show a demon? | Shakata | Dola | Karkata | It is made from two Bhramaras.
2 | What does ladi grow from? | Tatkar | A thumri | A kavitta | One set of tatkar bols is worked out in many patterns.
2 | What marks a gat palta? | The turn that changes one image or person into another | A long sum of numbers | A song without words | Palta means turning over.
2 | What does thaat show? | An elegant standing pose, with small movements | A fast run across the stage | A dialogue with the tabla | It opens the nritta of a recital.
2 | Which joined hand follows Dola in the list of the Abhinaya Darpana? | Pushpaputa | Anjali | Shankha | Then comes Utsanga.
2 | Which older name is given to Bharatanatyam? | Dasi Attam, or Sadir | Mohiniyattam | Krishnattam | Temple dancers danced it.
2 | Who was called Abhinaya Chakravarti, emperor of abhinaya? | Shambhu Maharaj | Jailal | Narayan Prasad | He could show one line of a thumri in many ways.
2 | Which musician was a tabla player? | Zakir Hussain | Amir Khan | Ghulam Ali | Amir Khan and Ghulam Ali were singers.
2 | Which joined hand shows a pair of birds? | Bherunda | Garuda | Karkata | Two Kapitthas are joined at the wrists.
2 | Which single hand shows rain clouds, a river and the night? | Pataka | Shikhara | Mushti | The fingers can also flutter down as rain.
2 | From which drum do the bols of a paran come? | Pakhawaj | Sitar | Dholak | Dha kita taka dhumakita is typical.
2 | Which word names three-quarter speed? | Pauni | Aadhi | Aadi | Aadhi is one half and aadi is one and a half.
2 | You say six bols in four matras. Which laya is it? | Aadi | Kuadi | Biadi | Six in four is one and a half.
2 | You say five bols in four matras. Which laya is it? | Kuadi | Aadi | Pauni | Five in four is one and a quarter.
3 | Which three bols fall on matra 4 of Rupak in tigun? | Na Dhi Na | Ti Ti Na | Na Ti Ti | Matra 4 has the bols 10, 11 and 12. After the 7 bols of the first theka these are bols 3, 4 and 5 of the second.
2 | To which jati does Rupak belong? | Mishra | Khanda | Tisra | Seven is 3 + 4, the mishra count.
2 | Which gharana was Gopi Krishna's family from? | Banaras | Jaipur | Raigarh | Sukhdev Maharaj was his grandfather.
2 | Who was the first famous Indian dancer to tour Europe and America with a company of his own? | Uday Shankar | Durga Lal | Kundanlal Gangani | He had danced with Anna Pavlova before.
2 | Which artist was a tabla player? | Kishan Maharaj | Jaikishan Maharaj | Tirath Ram Azad | He came from Banaras.
2 | Bend the ring finger inward from Padmakosha. Which hand do you get? | Kangula | Alapadma | Mukula | It shows a small round fruit or a bell.
3 | An aamad begins with pakhawaj bols such as "dha taka thunga". What is it called? | Paranjudi Aamad | Sada Aamad | Kavitta | It is an aamad joined to a paran.
3 | Which jati is "takita taka taka"? | Mishra | Khanda | Chatusra | Count the syllables: 3 + 2 + 2 is 7.
3 | Which jati is "taka takita"? | Khanda | Mishra | Tisra | 2 + 3 is 5.
3 | Which jati is "takadimi taka takita"? | Sankirna | Mishra | Chatusra | 4 + 2 + 3 is 9.
3 | "Titikata gadigana dha" is said three times and ends on sam. What is it? | A tihaai | A theka | A baant | The bols are from the pakhawaj, but three times the same is a tihaai.
3 | How long is a tihaai of three times 5 matras with pauses of 1? | 17 matras | 15 matras | 16 matras | 15 for the phrases and 2 for the pauses.
3 | Which matras does a full avartan of Teentaal in tigun take? | 5 and 1/3 | 8 | 4 | 16 divided by 3.
3 | In pauni laya, how many bols do you say in 16 matras? | 12 | 20 | 8 | Three bols in four matras.
2 | A chakkardar tihaai and a nauhakka are the same thing. | False | True | | A nauhakka brings the same dha nine times. A chakkardar is a whole tukda with its tihaai, three times.
1 | There are three kinds of abhinaya. | False | True | | There are four.
1 | The vibhags of Dadra are 4 + 4. | False | True | | They are 3 + 3. Keherwa has 4 + 4.
1 | In Bhatkhande notation, X marks the khaali. | False | True | | X marks sam and 0 marks khaali.
2 | The Lucknow gharana is known for long, heavy todas and parans. | False | True | | It is known for grace, bhava and thumri. The heavy parans belong to Jaipur.
2 | Madhya laya is twice as fast as vilambit laya. | True | False | | And drut is twice as fast as madhya, so four times vilambit.
2 | Dadra belongs to the tisra jati. | True | False | | Its vibhags have three matras each.
2 | Lachhu Maharaj composed the dances of Mughal-e-Azam. | True | False | | He also worked for Mahal and Pakeezah.
1 | Indian music has five jatis. | True | False | | Tisra, chatusra, khanda, mishra, sankirna.
2 | Hari Prasad was a dancer of the Lucknow gharana. | False | True | | He and his brother Hanuman Prasad belonged to Jaipur.
1 | Bihu is a classical dance. | False | True | | It is a folk dance of Assam. Sattriya is Assam's classical dance.
2 | Samta Prasad was a Kathak dancer. | False | True | | He was a tabla player from Banaras.
1 | Aamad means entry. | True | False | | It is a Persian word.
2 | Angika, vachika, aharya and sattvika are the kinds of nartana. | False | True | | They are the kinds of abhinaya. Nritta, nritya and natya are the kinds of nartana.
1 | The main limbs of the body are called upanga. | False | True | | They are anga. Upangas are the small parts of the face.
2 | Song, instruments and dance together are called sangeet. | True | False | | Gayan, vadan and nartan.
2 | Natwari, parmelu and chakkardar are kinds of toda. | True | False | | They differ in their bols and in their form.
1 | Graceful movement without meaning or feeling is called nritya. | False | True | | It is nritta. Nritya has meaning and feeling.
1 | Dadra has its khaali on matra 4. | True | False | | Its clap is on 1.
2 | Gopi Krishna played the leading role in Jhanak Jhanak Payal Baaje. | True | False | | The film is from 1955.
2 | Lasya is linked with Parvati, and tandava with Shiva. | True | False | | Parvati taught lasya to Usha.
1 | Avalokita is a movement of the neck. | False | True | | It is a glance: the eyes look down.
2 | In kuadi laya you say five bols in four matras. | True | False | | That is 1 and 1/4.
2 | In aadi laya you say seven bols in four matras. | False | True | | That is biadi. Aadi has six in four.
1 | Teentaal has its khaali on matra 9. | True | False | | Claps fall on 1, 5 and 13.
2 | Jailal and Sundar Prasad were brothers. | True | False | | They were sons of Chunnilal, of the Jaipur gharana.
1 | Matsya, Kurma and Varaha are both avatars and joined hands. | True | False | | Fish, tortoise and boar.
2 | Narayan Prasad belonged to the Lucknow gharana. | False | True | | He was a son of Hanuman Prasad of Jaipur.
2 | Biadi laya means one and three quarters. | True | False | | Seven bols in four matras.
1 | A tihaai is a phrase said three times. | True | False | | It normally ends on sam.
# %visharad-pratham:1
2 | Which drumming announces a Kathakali performance in the evening? | Kelikottu | Purappadu | Thodayam | Purappadu is the dance that introduces the characters. | dances--kathakali
1 | What did Brahma teach to Bharata? | The Natya Veda | The Rigveda | The Samaveda | Bharata taught it to his hundred sons.
1 | Which laya puts seven bols into four matras? | Biadi | Aadi | Kuadi | It is 1 and 3/4.
1 | How many sanchari bhavas are there? | 33 | 28 | 49 | 49 is the number of all bhavas together.
3 | To which dance does Batu Nritya belong? | Odissi | Kathakali | Mohiniyattam | It is a pure dance in honour of Batuka Bhairava, a form of Shiva. | dances--odissi
2 | Which pair belongs to the dances of Manipur? | Lai Haraoba and Raas Lila | Varnam and Tillana | Purappadu and Kelikottu | Lai Haraoba, the feast of the gods, is the older one. | dances--manipuri
2 | Whose wife was Renuka, the mother of Parashurama? | Jamadagni's | Vasishtha's | Valmiki's | He was a sage, and his cow was stolen. | katha--dashavatar-katha
2 | Which joined hand is two Chaturas, one on the other, with the forefingers pointing down? | Khatva | Varaha | Bherunda | The fingers are the legs of a bed.
2 | Which nayika is married and loves another man? | Parakiya | Svakiya | Samanya | Svakiya is true to her husband. | nayika--nayika-classifications
3 | Who made Kathakali known as a dancer and teacher in the 20th century? | Guru Gopinath | Kelucharan Mohapatra | Bipin Singh | Mohapatra danced Odissi, and Bipin Singh Manipuri. | dances--kathakali
2 | Which demon stole the Vedas in the story of Matsya? | Hayagriva | Hiranyaksha | Bali | The fish brought them back from the sea. | katha--dashavatar-katha--matsya
1 | What is the half-sitting basic stance of Bharatanatyam called? | Araimandi | Chauka | Tribhanga | Chauka and tribhanga belong to Odissi. | dances--bharatanatyam
2 | Which of these is an example of a Dhiraprashanta nayaka? | Gautama Buddha | Ravana | Krishna in the raas | He is calm and at peace. Ravana is Dhiroddhata. | nayika--nayaka-personality
3 | Which kriya makes a sound? | Sannipata | Vikshepa | Avapa | Both hands clap together. The other two are silent. | taal
2 | Which demoness belongs to the story of Prahlada and Narasimha? | Holika | Putana | Shurpanakha | She sat in the fire with him, and only she burned. | katha--dashavatar-katha--narasimha
3 | How many aksharas long is pluta? | 12 | 8 | 4 | That is three times laghu, so books also say 3 matras. | taal
2 | Which feeling is the sthayibhava of vira rasa? | Utsaha | Krodha | Vismaya | Krodha belongs to raudra and vismaya to adbhuta. | rasa--sthayibhava
2 | What did the tortoise carry in the story of Kurma? | Mount Mandara | The Earth | The Vedas | Gods and demons churned the ocean with it. | katha--dashavatar-katha--kurma
2 | Which of these kriyas is silent? | Vikshepa | Shampa | Tala | Shampa and tala are claps with one hand. | taal
2 | Which item belongs to Bharatanatyam? | Varnam | Purappadu | Tarangam | Tarangam is Kuchipudi, danced on a brass plate. | dances--bharatanatyam
2 | Which musician was a tabla player? | Swapan Chaudhuri | Jasraj | Nikhil Banerjee | Jasraj was a singer and Nikhil Banerjee played the sitar.
2 | Which composition belongs to the family of parans and todas made from many kinds of bols? | Parmelu | Theka | Lehra | It mixes pakhawaj, tabla and dance bols and sounds of nature.
3 | In which chapter of the Natyashastra does Bharata explain rasa? | The sixth | The first | The eighth | The seventh is about bhava. | texts--natyashastra rasa--rasa
2 | Which hand holds a flower between the thumb and two fingers? | Katakamukha | Mushti | Pataka | It is a single hand. Two of them crossed make Katakavardhana.
2 | Bharata treats rasa in detail in the eighth chapter of the Natyashastra. | False | True | | It is the sixth. The eighth is about the head, eyes and face. | texts--natyashastra
3 | Nandikeshvara added shanta as the ninth rasa. | False | True | | Udbhata is named first for it, and Abhinavagupta explained it. | rasa--rasa
2 | A carefree, gentle nayaka who loves the arts is Dhiraprashanta. | False | True | | He is Dhiralalita. | nayika--nayaka-personality
2 | Guru Purnima falls on the full moon of Ashvin. | False | True | | It falls in Ashadha, in June or July. | vichar--guru-shishya
2 | Tillana in the south is close to tarana in the north. | True | False | | Both sing syllables without ordinary meaning.
2 | Guru Bipin Singh is a name of Kathakali. | False | True | | He was a great guru of Manipuri. | dances--manipuri
3 | Borgeet is the singing of Manipuri dance. | False | True | | Borgeets are songs of Sattriya, from Assam. | dances--manipuri
2 | Chenda and maddalam accompany Bharatanatyam. | False | True | | They are drums of Kathakali. Bharatanatyam has the mridangam. | dances--kathakali dances--bharatanatyam
2 | A green face in Kathakali shows a wicked character. | False | True | | Green, paccha, is for noble heroes such as Rama and Krishna. | dances--kathakali
3 | Kathakali grew out of Ramanattam. | True | False | | Krishnanattam was a rival form at the court of Calicut. | dances--kathakali
2 | Slow walking and ghee are uses of Chatura. | True | False | | It also shows gold, musk and the face.
2 | A rooster and a calf are shown with Sandamsha. | False | True | | They are shown with Tamrachuda.
1 | Abhisarika goes out to meet her beloved. | True | False | | She may go in the dark, in the moonlight or by day. | nayika--ashtanayika--abhisar
2 | Khandita is angry because her beloved comes home with the signs of another woman. | True | False | | He has broken his word. | nayika--ashtanayika--khandita
2 | Proshitapatika's beloved is far away on a journey. | True | False | | She waits and counts the days. | nayika--ashtanayika--proshita
2 | Vipralabdha is happy because her beloved has arrived. | False | True | | He did not come to the meeting place, and she feels deceived. | nayika--ashtanayika--vipra
1 | Varaha lifted the Earth out of the water. | True | False | | He is the boar. | katha--dashavatar-katha--varaha
2 | Narasimha killed Hiranyakashipu at noon in the open field. | False | True | | It was at twilight on the threshold, because of the demon's boon. | katha--dashavatar-katha--narasimha
2 | The ten pranas of taal include kaala, marga, kriya and yati. | True | False | | The others are anga, graha, jati, kala, laya and prastara. | taal
3 | Laghu is always four aksharas in every jati. | False | True | | Laghu changes with the jati: 3, 4, 5, 7 or 9. | taal
1 | Manipuri dancers wear ghungroo to make a loud rhythm. | False | True | | Their steps are soft, and they wear no ghungroo. | dances--manipuri
1 | The Kathakali actor speaks his own dialogue. | False | True | | Singers sing the text, and the actor shows it with hands and face. | dances--kathakali
2 | Dhirodatta is noble, brave and firm. | True | False | | Rama is the usual example. | nayika--nayaka-personality
1 | A shishya thanks the guru on Guru Purnima. | True | False | | It is the full moon of Ashadha. | vichar--guru-shishya
2 | Hasya has laughter as its sthayibhava. | True | False | | The sthayibhava is called hasa. | rasa--sthayibhava
2 | By which other name is Choti Sawari known? | Pancham Sawari | Ada Chautaal | Gaj-jhampa | It has 15 matras. | taal:pancham-sawari
3 | Many books divide Choti Sawari as 3 + 4 + 4 + 4. On which matras are its claps then? | 1, 4 and 12 | 1, 5 and 12 | 1, 5 and 13 | The khaali is on 8. The form in six vibhags has claps on 1, 4, 8 and 12. | taal:pancham-sawari
# %visharad-pratham:2
3 | On which matras are the claps of Gaj-jhampa? | 1, 5 and 12 | 1, 5 and 13 | 1, 4 and 12 | The vibhags are 4 + 4 + 3 + 4, and the khaali is on 9. | taal:gajjhampa
2 | Who was the guru of Kundanlal Gangani? | Narayan Prasad | Shambhu Maharaj | Durga Lal | Narayan Prasad was also his mother's brother. | jivani--kundanlal-gangani
2 | Who is praised in the old stories as a master of the rudra veena? | Ravana | Rama | Arjuna | He sang and played for Shiva.
3 | Which title did Raja Chakradhar Singh receive for his art? | Sangeet Samrat | Nritya Samragni | Natraj | It means emperor of music. The Viceroy is said to have given it in the 1930s. | jivani--chakradhar-singh
2 | Which dancer was also a trained singer and pakhawaj player? | Durga Lal | Sitara Devi | Lachhu Maharaj | He knew each composition from the inside. | jivani--durga-lal
2 | Which ruler of Gwalior made dhrupad popular in the 15th century? | Raja Man Singh Tomar | Wajid Ali Shah | Chakradhar Singh | He ruled from 1486 to 1516. | katha--gayan-shaili
2 | Which town is most famous for kajri? | Mirzapur | Mathura | Jaipur | It is sung in the rains. | katha--gayan-shaili
2 | Whose pen name in thumris was Akhtarpiya? | Wajid Ali Shah's | Bindadin Maharaj's | Birju Maharaj's | Birju Maharaj signed as Brijshyam. | jivani--wajid-ali-shah
3 | Which book was written at the court of Raja Chakradhar Singh? | Nartan Sarvasvam | Bani | Sangita Ratnakara | Bani was written by Wajid Ali Shah. | jivani--chakradhar-singh
1 | Which song uses syllables such as dir dir and tana, without ordinary meaning? | Tarana | Thumri | Chaiti | Its Carnatic cousin is the tillana. | katha--gayan-shaili
3 | Which of these is a bani, an old school of dhrupad? | Nauhar | Gwalior | Chaturang | The four banis are Gauhar, Dagar, Khandar and Nauhar. | katha--gayan-shaili
2 | Who called Sitara Devi the empress of dance? | Rabindranath Tagore | Jawaharlal Nehru | Wajid Ali Shah | She was about sixteen when she danced before him. | jivani--sitara-devi
3 | From whom did Gopi Krishna also learn Bharatanatyam? | Govindaraj Pillai | T. Balasaraswati | Guru Gopinath | It helped him to mix styles for the screen. | jivani--gopi-krishna
3 | Which film with a dancer in the leading role did Gopi Krishna compose dances for? | Naache Mayuri | Mother India | Pakeezah | It tells of a dancer who loses a leg and dances again. | jivani--gopi-krishna
2 | Which song joins khyal, tarana, sargam and drum bols? | Chaturang | Dhrupad | Ashtapadi | Chatur is four. | katha--gayan-shaili
2 | Which song is made from the bols of the pakhawaj or tabla? | Tirvat | Hori | Kajri | Your syllabus writes tilwat, and some books trivat. | katha--gayan-shaili
2 | In which month is chaiti sung? | Chaitra | Shravan | Phalgun | Kajri belongs to the rains, and hori to Phalgun. | katha--gayan-shaili
2 | What do vibhavas do? | They cause and kindle a feeling | They show a feeling on the face | They count the taal | Alambana is the person, uddipana the setting. | rasa--vibhava
2 | What are anubhavas? | The visible signs of a feeling | The causes of a feeling | The passing moods | A glance, a tear, a step back. | rasa--anubhava
2* | Which form is laag-daant about? | A friendly contest of two artists | A slow bhajan | A pose with three bends | One gives a pattern and the other answers. | padhati--visharad-terms
1 | What is tribhanga? | A pose with three bends | A tihaai with three pauses | A taal with three claps | Neck, waist and knee. | padhati--visharad-terms
2 | Raja Chakradhar Singh was born on Krishna Janmashtami. | False | True | | He was born on Ganesh Chaturthi, which Raigarh still keeps with the Chakradhar Samaroh. | jivani--chakradhar-singh
2 | Kavitta is above all a speciality of the Lucknow gharana. | False | True | | It is loved most in Jaipur. | padhati--visharad-terms
2 | A question and answer between dancer and drummer is called anulom-pratilom. | False | True | | It is sawal-jawab. Anulom and pratilom are about laya and order. | padhati--visharad-terms
2 | Tears and trembling can be anubhavas. | True | False | | They are the sattvika ones, which come by themselves. | rasa--anubhava
2 | Odissi often dances the ashtapadis of the Gita Govinda. | True | False | | They were sung in the temple of Jagannath in Puri. | katha--gayan-shaili
1 | There are 33 vyabhichari bhavas. | True | False | | They come and go like waves. | rasa--vyabhichari-bhava
1 | A tihaai may begin on any matra. | True | False | | Its length decides where it has to begin.
3 | Wajid Ali Shah describes gats in his book Bani. | True | False | | It is from his later years near Calcutta. | jivani--wajid-ali-shah
2 | Sukhdev Maharaj was the father of Gopi Krishna. | False | True | | He was his grandfather, and the father of Sitara Devi. | jivani--gopi-krishna
2 | Bindadin Maharaj wrote the thumri "Babul mora". | False | True | | Wajid Ali Shah wrote it when he had to leave Lucknow. | jivani--wajid-ali-shah
2 | The Gita Govinda was written in the 15th century. | False | True | | Jayadeva wrote it in the 12th. | katha--gayan-shaili
3 | Nishkrama is a kriya with sound. | False | True | | It is silent. Shampa, tala, dhruva and sannipata have sound. | taal
2 | Katakavardhana can show worship and a wedding. | True | False | | It also shows a coronation.
3 | Raibenshe is a folk dance of Kashmir. | False | True | | It comes from Bengal, and was a dance of warriors. | vichar--loknritya
2 | A bedam tihaai has a pause between its phrases. | False | True | | Bedam means without a breath. With a pause it is damdar. | padhati--visharad-terms
2 | Hori songs belong to Holi. | True | False | | Krishna, Radha and colours are their subject. | katha--gayan-shaili
2 | Sitara Devi belonged to the Banaras gharana. | True | False | | Her father was Sukhdev Maharaj. | jivani--sitara-devi
2 | The Raigarh gharana took from both Lucknow and Jaipur. | True | False | | Masters of both taught at one court. | kathak--raigarh
1 | Durga Lal was a pupil of Sundar Prasad. | True | False | | He danced the leading role in Ghanashyam. | jivani--durga-lal
2 | Wajid Ali Shah ruled Jaipur. | False | True | | He ruled Awadh, with Lucknow as its capital. | jivani--wajid-ali-shah
1 | Raas and Rahas are the same word in two forms. | True | False | | The Rahas was Wajid Ali Shah's own staging. | vichar--raas-kathak
2 | Good memory is one of the ten inner qualities of a dancer. | True | False | | It is part of medha. | vichar--nartak-gun-dosh
# %visharad-purna:1
3 | Who wrote the Bharatabhashya? | Nanyadeva | Dhananjaya | Sharngadeva | He was a king of Mithila, about 1100, and wrote on the Natyashastra. | texts--beyond-the-classics
2 | Which old word names singers who told the Ramayana? | Kushilava | Vidushaka | Sutradhara | Tradition links it with Kusha and Lava, the sons of Rama. | katha--prachin-kaal
1 | Which epic is the longest of India? | Mahabharata | Ramayana | Gita Govinda | It has about 100,000 verses. | katha--mahakavya
1 | How many parvas has the Mahabharata? | 18 | 7 | 12 | Seven is the number of kandas in the Ramayana. | katha--mahakavya
2 | How many main Puranas are there? | 18 | 10 | 24 | The Bhagavata and the Shiva Purana are among the best known. | katha--puranic-dance
2 | Which god and which colour belong to adbhuta rasa? | Brahma, yellow | Vishnu, blue-green | Yama, grey | Vishnu belongs to shringara and Yama to karuna. | rasa--rasa
1 | Which nayika is named by jaati? | Chitrini | Khandita | Uttama | Khandita is a situation and uttama a prakriti. | katha--nayika-jaati
2 | How many skandhas, books, has the Bhagavata Purana? | 12 | 18 | 7 | The tenth tells the life of Krishna. | katha--mahakavya
2 | Which god is shown with Tripataka in both hands? | Vishnu | Indra | Shiva | For Indra the two Tripatakas are crossed.
1 | How many dharmis are there in the performance of natya? | 2 | 3 | 5 | Lokadharmi and natyadharmi. | rasa--dharmi
2 | In which book is the seventh chapter about dance? | Sangita Ratnakara | Dasharupaka | Gita Govinda | Sharngadeva wrote it in the 13th century. | texts--beyond-the-classics
2 | Who gave the rasa sutra, the short rule of how rasa arises? | Bharata | Abhinavagupta | Jayadeva | Abhinavagupta wrote the great commentary on it. | rasa--rasa
3 | Which dance is linked with the Odra Magadhi style of the Natyashastra? | Odissi | Kuchipudi | Mohiniyattam | Odra is an old name for Odisha. | dances--odissi
3 | What are the bols of Mohiniyattam called? | Vaittari | Sollukattu | Natwari | Sollukattu belongs to Bharatanatyam. | dances--mohiniyattam
3 | Chinta, smriti, vyadhi and jadata serve which rasa best? | Karuna | Hasya | Vira | Worry, memory, illness and numbness belong to grief. | rasa--vyabhichari-bhava
1 | Which dance made Sanjukta Panigrahi famous? | Odissi | Kathakali | Kuchipudi | She was a pupil of Kelucharan Mohapatra. | dances--odissi
2 | Which two hands show Manmatha, the god of love? | Shikhara and Katakamukha | Tripataka and Suchi | Arala and Ardhapataka | One holds the bow, and the other draws the string.
2 | On which matra is the khaali of Shikhar taal? | 7 | 9 | 13 | Its vibhags are 6 + 6 + 2 + 3, and claps fall on 1, 13 and 15.
2 | Which music goes with Mohiniyattam? | Sopana sangeet | Borgeet | Haveli sangeet | It is the slow temple singing of Kerala. | dances--mohiniyattam
2 | By what is a nayika called Mugdha, Madhya or Praudha? | Her age and experience | Her situation | Her nature | It is the division by aayu. | nayika--nayika-classifications
2 | Which Kuchipudi item is danced on the rim of a brass plate? | Tarangam | Varnam | Pallavi | The dancer may also carry a pot of water. | dances--kuchipudi
2 | Which poet founded the Kerala Kalamandalam? | Vallathol Narayana Menon | Siddhendra Yogi | Jayadeva | It revived Kathakali and Mohiniyattam. | dances--mohiniyattam
3 | Which of these hands is in the Abhinaya Darpana and not in the Natyashastra? | Trishula | Pataka | Mukula | Ardhapataka, Mayura, Chandrakala and Simhamukha are also only there. | katha--hasta-tulana
2 | Which rasa grows from utsaha, energy? | Vira rasa | Shanta rasa | Bibhatsa rasa | Its god is Indra and its colour a pale gold. | rasa--rasa
2 | The Natyashastra lists 28 nritta hastas. | False | True | | It gives a list of 30. The Abhinaya Darpana has 28 single hands and 13 nritta hastas. | katha--hasta-tulana
2 | Vallathol made Kuchipudi popular. | False | True | | He worked for Kathakali and Mohiniyattam. | dances--mohiniyattam
2 | A nayika who adorns herself and waits for her beloved is Virahotkanthita. | False | True | | She is Vasakasajja. Virahotkanthita is worried because he is late. | nayika--ashtanayika--vasaka
2 | Sambalpuri saris belong to Kuchipudi. | False | True | | They are woven in Odisha and worn for Odissi. | dances--odissi
3 | Jnata yauvana and ajnata yauvana are kinds of Mugdha. | True | False | | One knows that she is growing up, and the other does not. | nayika--nayika-classifications
2 | The hand Trishula is not in the list of the Natyashastra. | True | False | | It belongs to the Abhinaya Darpana. | katha--hasta-tulana
3 | The Sangita Ratnakara is also called Saptadhyayi. | True | False | | It has seven chapters. | texts--beyond-the-classics
2 | Vikshepa is a kriya with sound. | False | True | | It is silent.
2 | The love of Shakuntala and Dushyanta is an example of adbhuta rasa. | False | True | | It is shringara. | rasa--rasa
1 | Valmiki wrote the Mahabharata. | False | True | | Vyasa is its poet. Valmiki wrote the Ramayana. | katha--mahakavya
1 | Svakiya is true to her husband. | True | False | | Parakiya loves another, and Samanya belongs to everyone. | nayika--nayika-classifications
2 | Kalahantarita sends her beloved away and is sorry afterwards. | True | False | | Kalaha is a quarrel. | nayika--ashtanayika--kalaha
1 | Svadhinapatika rules her husband's heart. | True | False | | He stays at her side. | nayika--ashtanayika--svadhina
2 | Padmini is the elephant type. | False | True | | Padmini is the lotus. Hastini is the elephant. | katha--nayika-jaati
2 | Uttama, Madhyama and Adhama are kinds by prakriti. | True | False | | Prakriti is nature. | nayika--nayika-classifications
2 | Jayadeva wrote the Gita Govinda in Hindi. | False | True | | He wrote in Sanskrit. | katha--mahakavya
2 | The Dancing Girl of Mohenjo-daro is made of bronze. | True | False | | She is about ten centimetres high. | katha--prachin-kaal
2 | Tradition links the word taal with tandava and lasya. | True | False | | Ta from tandava and la from lasya. | padhati--laya-taal-udgam
1 | Kuchipudi comes from Andhra Pradesh. | True | False | | It has the name of a village. | dances--kuchipudi
2 | Chauka is a basic stance of Odissi. | True | False | | The other is tribhanga. | dances--odissi
2 | Matta taal has its khaalis on 3, 9 and 17. | True | False | | It has 18 matras in nine pairs.
2 | Raas taal has 14 matras. | False | True | | It has 13. Dhamaar has 14.
# %visharad-purna:2
2 | Which hands show Lakshmi? | Two Kapitthas at the shoulders | Two Tripatakas | Two Ardhachandras | They hold her lotuses.
1 | Which avatar of Vishnu is the seventh? | Rama | Balarama | Parashurama | Parashurama is the sixth. Lists then differ.
1 | Which fraction is kuadi laya? | 1 and 1/4 | 3/4 | 1 and 3/4 | Pauni is 3/4 and biadi 1 and 3/4.
2 | In which year did Birju Maharaj receive the Sangeet Natak Akademi Award? | 1964 | 1986 | 1998 | In 1986 he received the Padma Vibhushan. | jivani--birju-maharaj
3 | A nayika goes to Krishna through a dark, stormy night in the rains. What is she called? | Krishnabhisarika | Shuklabhisarika | Vasakasajja | She wears dark clothes so that nobody sees her. Shuklabhisarika goes in the moonlight.
2 | What is a cyclorama? | The large curtain or wall behind the stage | A lamp that follows one dancer | A microphone on the floor | With light it becomes a sky. | vichar--manch-takneek
3 | What fills a bol-baant thumri? | Play with laya | Long silence | Many characters | Bol-banav thumri is slow and full of bhava. | vichar--kavitta-thumri
1 | Which work is called the Adi Kavya, the first poem? | Ramayana | Mahabharata | Gita Govinda | And Valmiki is the Adi Kavi.
2 | How many karanas does the Natyashastra describe? | 108 | 64 | 32 | They are carved in the temple of Chidambaram.
3 | Which book did Maharana Kumbha of Mewar write? | Sangita Raja | Sangita Ratnakara | Nartan Sarvasvam | It is a large work of the 15th century. | texts--beyond-the-classics
1 | How many matras has Shikhar taal? | 17 | 15 | 18 | Its vibhags are 6 + 6 + 2 + 3.
2 | Which hands show Brahma? | Left Chatura, right Hamsasya | Two Mushtis | Left Suchi, right Kapittha | Chatura holds the book, and Hamsasya teaches.
2 | In which gharana is kavitta danced most? | Jaipur | Lucknow | Banaras | Narayan Prasad was a master of it. | vichar--kavitta-thumri
2 | Which name did Birju Maharaj use in his own thumris? | Brijshyam | Akhtarpiya | Sanad Piya | His real name was Brijmohan. | jivani--birju-maharaj
2 | On which matras are the khaalis of Matta taal? | 3, 9 and 17 | 2, 4 and 6 | 5, 9 and 13 | The taal has 18 matras.
2 | Which drum dance is the heart of Manipuri? | Pung Cholom | Kelikottu | Jhumur | The dancers play the pung while they leap.
3 | Which hands show Kubera, the god of wealth? | Padma and Gada | Mukula and Kapittha | Pasha and Suchi | The left holds a lotus and the right a club.
1 | To which abhinaya do costumes belong? | Aharya | Angika | Vachika | Make-up and ornaments belong to it too.
2 | How many yatis are there? | 5 | 4 | 7 | Sama, srotogata, mridanga, pipilika and gopuchcha.
2 | What does prakash yojana mean on the stage? | The plan of the lights | The sound system | The painted set | Prakash is light. | vichar--manch-takneek
2 | Which uncle and father trained Birju Maharaj? | Achchan, Lachhu and Shambhu Maharaj | Jailal and Sundar Prasad | Sukhdev and Kishan Maharaj | Achchan was his father. | jivani--birju-maharaj
2 | Where did Krishna Kumar open his school in 1947? | Bareilly | Baroda | Bombay | He belonged to the line of Janki Prasad. | jivani--krishna-kumar
2 | Who was the best known pupil of Mohanrao Kalyanpurkar? | Rohini Bhate | Saswati Sen | Sitara Devi | She taught in Pune. | jivani--mohanrao-kalyanpurkar
2 | Uday Shankar's way of dancing is called creative or modern Indian dance. | True | False | | He made it from many sources, without one classical style. | vichar--videsh-mein
2 | Kalki is shown with a right Pataka and a left Ardhapataka. | False | True | | The left hand holds Tripataka. | mudras--dashavatara-hasta
2 | The Banaras gharana is known for natwari bols, the bols of the dance itself. | True | False | | It uses fewer tabla and pakhawaj bols. | jivani--krishna-kumar
3 | Uma Dogra is a senior pupil of Mohanrao Kalyanpurkar. | False | True | | She is a pupil of Durga Lal.
2 | Kangula shows a betel nut and a water lily. | True | False | | It also shows a small bell.
2 | A Dhiralalita nayaka is carefree and loves the arts. | True | False | | Krishna in the raas is an example.
2 | "Nirtat dhang" is a kajri. | False | True | | It is a song of Krishna's dance by Bindadin Maharaj. Kajris are songs of the rains.
1 | Balarama is shown with a right Pataka and a left Mushti. | True | False | | The fist holds his plough. | mudras--dashavatara-hasta
2 | Parvati is shown with two Ardhachandras. | True | False | | One is raised and one is lowered.
2 | Indra is shown with two Tripatakas crossed at the wrists. | True | False | | He guards the east.
2 | Yama guards the north. | False | True | | He guards the south. The north belongs to Kubera.
2 | Vayu, the wind, guards the north-west. | True | False | | Agni guards the south-east.
2 | Thumri must be danced in one strict speed with one meaning for each word. | False | True | | That is nearer to kavitta. In a thumri one line is shown in many ways. | vichar--kavitta-thumri
2 | Kavitta is spoken in taal and danced with its picture. | True | False | | Each word has its beat. | vichar--kavitta-thumri
2 | In the Vishnudharmottara Purana, painting cannot be understood without dance. | True | False | | The sage leads the king from sculpture to song. | vichar--kala-sambandh
2 | Madame Menaka took Kathak ballets to Europe in the 1930s. | True | False | | She won prizes in Berlin in 1936. | vichar--videsh-mein
2 | Sundar Prasad was a brother of Jailal. | True | False | | Both were sons of Chunnilal. | jivani--sundar-prasad
1 | Kalashram is the school of Birju Maharaj. | True | False | | He opened it after he retired in 1998. | jivani--birju-maharaj
1 | Lokadharmi is the way of daily life. | True | False | | Natyadharmi is the way of the stage. | rasa--dharmi
2 | A flute shown with empty hands is lokadharmi. | False | True | | It is natyadharmi, the language of the stage. | rasa--dharmi
1 | Matsya is the first of the ten avatars. | True | False | | The fish saves the Vedas. | katha--dashavatar-katha
2 | Vamana asked King Bali for three steps of land. | True | False | | Two steps covered earth and heaven. | katha--dashavatar-katha--vamana
2 | Side light flattens the body of a dancer. | False | True | | It gives depth. | vichar--manch-takneek
`;
