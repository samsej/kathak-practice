// The library of Bharatanatyam: its own sections (addresses begin with bn-) and the changes to the sections that both dances share.
// Written like hub1.js, where the signs are explained. The wording is our own. Loaded only when Bharatanatyam is chosen, before hub.js.
{
const S = (id, kind, name, hi, blurb, cover, course) => { HUB.section(id, kind, name, hi, blurb); Object.assign(HUB.list.at(-1), {cover}, course && {course:true}); };
const C = (id, name, hi, line, text, src) => HUB.chapter(id, name, hi, line, text, {src});
const WIKI = ['Bharatanatyam, Wikipedia', 'https://en.wikipedia.org/wiki/Bharatanatyam'], SADIR = ['Sadir Attam, Indian Culture portal', 'https://indianculture.gov.in/stories/sadir-attam-bharatanatyam'], PATH = ['Syllabus of the examination body for Bharatanatyam', 'https://abgmvm.org/wp-content/uploads/2024/12/भरतनाट्यम.pdf'], TALA = ['Tala, Wikipedia', 'https://en.wikipedia.org/wiki/Tala_(music)'], GARLAND = ['David Nelson, Karnatak Tala, Garland Encyclopedia', 'https://music.arts.uci.edu/abauer/148_2018/readings/Nelson_Karnatak_Tala_India_Garland.pdf'],
  SADIR32 = ['From Sadir to Bharata Natyam, Madras Musings', 'https://madrasmusings.com/Vol%2023%20No%2018/sadir-to-bharata-natyam.html'], ADAVUS = ['Adavus and sollukattus of Kalakshetra, a study of 2020', 'https://arxiv.org/pdf/2004.11994'], ACT = ['The act of 1947, Wikipedia', 'https://en.wikipedia.org/wiki/Devadasi_Abolition_Act'];

// ---------- 1 ----------
S('bn-natya', 'classical', 'All about Bharatanatyam', 'भरतनाट्यम्', 'The name, the history from temple to stage, the gurus and banis, the music and the dress.', 'dance-bharatanatyam');

C('name', 'The Name and the Dance', 'भरतनाट्यम्', 'What the word means, and how to know the dance at first sight.', `
**Bharatanatyam** is the classical dance of **Tamil Nadu** in the south of India. It is one of the oldest living dance traditions of the country, and today it is learned all over the world.
~pic dance-bharatanatyam | The half-sitting stance and the pleated fan of the costume.
# What the Name Says
Teachers explain the name with its syllables:
| Syllable | Stands for | Meaning |
| Bha | Bhava | feeling |
| Ra | Raga | melody |
| Ta | Tala | rhythm |
| Natyam | Natya | dance and drama |
Others connect it with **Bharata**, the sage of the *Natyashastra*. Both explanations are taught. The name itself is young. The **Music Academy** in Madras used it from **1931** on and took it up formally at its conference of December **1932**. Before that the dance was called **sadir**, **dasi attam** or **chinna melam**.
# Six Things You See
- **Araimandi**, the half-sitting stance
- **Adavus**, clear units of footwork, arms and eyes
- **straight lines**, triangles and diagonals drawn by the arms
- feet that strike the floor firmly and flat
- **hastas**, which decorate the dance or tell the words of a song
- **abhinaya**, in which one dancer plays every character
# One Dancer or Many?
By tradition it is a **solo** dance. One dancer holds the stage for a whole recital, the **margam**. Groups and dance dramas came in the 20th century.
# The Music
The music is **Carnatic**. The songs are in Tamil, Telugu, Sanskrit, Kannada and Malayalam.
> Bhava, raga, tala, and natyam. Home: Tamil Nadu. Music: Carnatic. Stance: araimandi.
`, [WIKI, SADIR, SADIR32]);

C('devadasi', 'The Devadasi Tradition', 'देवदासी', 'The women who kept the dance alive for centuries.', `
**Deva** is god and **dasi** is a servant. A **devadasi** was a woman who was given to a temple in a ceremony and served it for life with dance and music. In the Tamil country the word was **devaradiyar**.
~pic temple-audience | Dance in a temple hall.
# What They Did
- danced and sang in the daily worship and in processions
- waved the lamp before the deity
- danced at festivals, at weddings and at court
- knew languages, poetry and music, at a time when few women could read
# How They Lived
A ceremony, the **pottukattu**, tied a devadasi to the temple. She was thought to be married to the deity and could therefore never become a widow. She could own land and pass it on to her daughters. At **Thanjavur**, an inscription of King **Rajaraja Chola** from the early 11th century names about four hundred women who were brought to serve the great temple.
# The Dance Masters
The men of these families were musicians and teachers. The teacher who conducted the dance was the **nattuvanar**. Most of the great gurus of the 20th century came from such families.
# Decline
Under colonial rule temples and courts lost their wealth, and the women lost their support. Many were poor, and some were exploited. Reformers fought against the custom. **Muthulakshmi Reddi**, a doctor and member of the council, first proposed a law in **1930**. In **October 1947** the Madras presidency forbade the dedication of women to temples. The law ended a real wrong, and it also took the dance from the families who had kept it.
# How to Write About It
Use respectful words. These women were artists. Say both things: what they gave to the art, and what was done to them.
> Devadasis served the temple with dance. Their nattuvanars taught. Dedication ended by law in 1947.
`, [SADIR, WIKI, ACT]);

C('history', 'From Sadir to Bharatanatyam', 'सादिर से भरतनाट्यम्', 'Two thousand years in short steps.', `
No single person invented this dance. It grew in temples and courts, nearly disappeared, and was brought back on a new stage.
~slides The story, step by step
@ early | Early Signs | आरम्भ | before 1000 | palm-leaves
The Tamil epic **Silappatikaram** tells of the dancer **Madhavi** and describes her training. The *Natyashastra* gives the theory of drama, hands and rasa.
@ temple | Temple | मन्दिर | about 900 to 1300 | temple-audience
Under the **Cholas** great temples were built. Dancers served in them, and dance poses were carved in stone. At **Chidambaram** the gateways show the karanas.
@ court | Court | दरबार | about 1600 to 1850 | angika-queen
The Nayaka and then the Maratha rulers of **Thanjavur** loved music and dance. Here the **Thanjavur Quartet** gave the recital its order in the early 19th century.
@ crisis | Crisis | संकट | about 1890 to 1930 | palm-leaves
A campaign against the dance of the devadasis, the **anti-nautch movement**, emptied the stages. Many families gave up the art.
@ revival | Revival | पुनर्जागरण | from about 1930 | first-performance
In Madras the lawyer **E. Krishna Iyer** defended the dance, and even danced it himself. The **Music Academy** invited hereditary dancers from **1931** on, and in December **1932**, after a public quarrel about the *nautch*, it spoke for the dance under the name **Bharatanatyam**. **Rukmini Devi** danced in public in 1935 and founded **Kalakshetra** in 1936.
@ today | Today | आज | the present | all-dances
It is taught in schools and universities on every continent. Dancers add new themes, groups and stage design, and the margam is still its heart.
~end
# What Changed in the Revival
| | Sadir | Bharatanatyam |
| Dancer | from hereditary families | from every family |
| Place | temple, court, private house | public theatre |
| Teacher | the nattuvanar of the family | gurus, schools and universities |
| Musicians | walked behind the dancer | sit at the side of the stage |
| Dress | sari and jewellery of the time | a stitched costume with a pleated fan |
# Two Views
**Rukmini Devi** wanted to clean and frame the art. **Balasaraswati** held that nothing in it needed cleaning, and that shringara is its soul. Both were great, and an essay should name both.
> Temple, court, crisis, revival. Quartet in the 19th century, new name in the 1930s, Kalakshetra in 1936.
`, [SADIR, WIKI, SADIR32]);

C('quartet', 'The Thanjavur Quartet', 'तंजौर चतुष्टय', 'Four brothers who gave the recital its order.', `
**Chinnayya, Ponnayya, Sivanandam** and **Vadivelu** were brothers from a family of dance masters. They worked at the court of **Thanjavur** in the first half of the 19th century, under the Maratha rulers, and studied music with the great composer **Muthuswami Dikshitar**.
# The Four
| Brother | Remembered for |
| Chinnayya | the eldest, who went to the court of **Mysore** and composed tillanas there |
| Ponnayya | the composer, with many songs, jatiswarams and varnams |
| Sivanandam | the dance master who stayed at Thanjavur |
| Vadivelu | the youngest, who went to **Swati Thirunal** in Travancore and helped to bring the **violin** into Carnatic music |
# What They Gave
- They put the adavus into a system for teaching.
- They set the **order of the margam**: Alarippu, Jatiswaram, Shabdam, Varnam, Padam, Tillana.
- They composed pieces that are danced to this day.
- Their family and pupils carried the art on. **Meenakshi Sundaram Pillai** of Pandanallur came from this line.
> Chinnayya, Ponnayya, Sivanandam, Vadivelu. They gave the margam its order.
`, [['Thanjavur Quartet, Wikipedia', 'https://en.wikipedia.org/wiki/Thanjavur_Quartet']]);

C('pioneers', 'Gurus and Pioneers', 'गुरु और अग्रदूत', 'The people who carried the dance into our time.', `
Learn for each person three things: **who** they were, **what** they did, and **why** it matters.
~slides People to know
@ krishna-iyer | E. Krishna Iyer | ई. कृष्ण अय्यर | 1897 to 1968 | temple-audience
A lawyer and freedom fighter in Madras. He learned the dance, performed it in a woman's costume to win respect for it, and worked with the **Music Academy** to bring dancers to its stage.
@ meenakshi | Meenakshi Sundaram Pillai | मीनाक्षी सुन्दरम पिल्लै | 1869 to 1954 | guru-student
The great nattuvanar of **Pandanallur**. Rukmini Devi, Ram Gopal and Mrinalini Sarabhai were among his pupils.
@ rukmini | Rukmini Devi Arundale | रुक्मिणी देवी अरुंडेल | 1904 to 1986 | dance-bharatanatyam
She learned from Mylapore Gowri Ammal and Meenakshi Sundaram Pillai, danced in public in **1935** and founded **Kalakshetra** in **1936**. She made dance dramas, among them a series on the Ramayana, and renewed costume and stage. She also worked for the protection of animals.
@ bala | T. Balasaraswati | टी. बालसरस्वती | 1918 to 1984 | close-face
She came from seven generations of musicians and dancers in the family of **Veena Dhanammal**. Her guru was **Kandappa Pillai**. In **abhinaya** she had no equal, and she often sang while she danced. She taught in the United States too.
@ kamala | Kamala Laxman | कमला लक्ष्मण | 1934 to 2025 | dance-bharatanatyam
Known as Baby Kamala and later as **Kumari Kamala**; the syllabus writes Kamala Lakshman. Pupil of Kattumannarkoil Muthukumara Pillai and of **Vazhuvoor Ramaiah Pillai**. In nearly a hundred films she took the dance into every house in the south. She received the Padma Bhushan in 1970, moved to New York in 1980 and taught there. She died in November 2025.
@ vazhuvoor | Vazhuvoor Ramaiah Pillai | वझुवूर रामय्या पिल्लै | 1910 to 1991 | guru-student
The guru of the **Vazhuvoor** bani, with soft lines, leaps and poses.
@ yamini | Yamini Krishnamurthy | यामिनी कृष्णमूर्ति | 1940 to 2024 | angika-queen
A star of the stage from the late 1950s on, in Bharatanatyam and Kuchipudi, with great speed and fire.
@ padma | Padma Subrahmanyam | पद्मा सुब्रह्मण्यम | born 1943 | tandava-ananda
Dancer and scholar. She rebuilt the movement of the **108 karanas** from the text and the temple sculptures.
~end
# More Names
- **C. V. Chandrasekhar** (1935 to 2024), dancer, teacher and scholar from Kalakshetra
- **V. P. and Shanta Dhananjayan**, a couple who showed the strength of the male dancer
- **Mrinalini Sarabhai**, founder of Darpana in Ahmedabad
- **Alarmel Valli**, **Malavika Sarukkai**, **Chitra Visweswaran** and **Leela Samson**, leading dancers and teachers
- **Rama Vaidyanathan** and **Priyadarsini Govind**, stars of the present stage
> Krishna Iyer defended, Rukmini Devi founded, Balasaraswati moved hearts, Kamala made it known.
`, [WIKI, ['Balasaraswati, Wikipedia', 'https://en.wikipedia.org/wiki/Balasaraswati'], ['Kumari Kamala, Wikipedia', 'https://en.wikipedia.org/wiki/Kumari_Kamala'], ['C. V. Chandrasekhar, Wikipedia', 'https://en.wikipedia.org/wiki/C._V._Chandrasekhar'], ['Rukmini Devi Arundale, Wikipedia', 'https://en.wikipedia.org/wiki/Rukmini_Devi_Arundale']]);

C('banis', 'The Banis', 'बानी', 'Schools of style, each named after a place or a house.', `
A **bani** is a school of style. It is handed from guru to pupil, and each one has its own way with the same adavus. The syllabus calls them gharanas.
~slides Five banis
@ pandanallur | Pandanallur | पन्दनल्लूर | the line of Meenakshi Sundaram Pillai | dance-bharatanatyam
Named after a village near Thanjavur. Deep araimandi, clean straight lines, slow and weighty adavus, and quiet, inner abhinaya. **Gurus:** Meenakshi Sundaram Pillai, Chokkalingam Pillai, Subbaraya Pillai.
@ vazhuvoor | Vazhuvoor | वझुवूर | the line of Ramaiah Pillai | style-kaishiki
Named after a village too. Soft and flowing, with leaps, bends and sculpture-like poses in the middle of a jati. **Dancers:** Kamala Laxman, Padma Subrahmanyam and Chitra Visweswaran began here.
@ thanjavur | Thanjavur | तंजावूर | the family of the Quartet | temple-audience
Rich korvais and a balance of nritta and abhinaya. **Guru:** K. P. Kittappa Pillai.
@ kalakshetra | Kalakshetra | कलाक्षेत्र | the school of Rukmini Devi, 1936 | all-dances
It grew out of Pandanallur. Exact geometry, stretched arms, equal training for all, and dance dramas. **Dancers:** the Dhananjayans, C. V. Chandrasekhar, Leela Samson.
@ mysore | Mysore | मैसूर | the court of the Wodeyars | close-face
Known for its slow, rich **abhinaya**, with Sanskrit and Kannada verses and javalis. **Gurus:** Jatti Thayamma and K. Venkatalakshamma.
~end
# Compared
| Bani | Look for |
| Pandanallur | depth, line, weight |
| Vazhuvoor | grace, leaps, poses |
| Thanjavur | rhythm and balance |
| Kalakshetra | precision |
| Mysore | abhinaya |
# Today
Few dancers belong to one bani only. Ask your guru which line you stand in, and say it with pride and without looking down on another.
> Pandanallur is line, Vazhuvoor is grace, Kalakshetra is precision, Mysore is abhinaya.
`, [WIKI]);

C('music', 'Music and Nattuvangam', 'संगीत और नट्टुवांगम', 'Who sits at the side of the stage, and what each one does.', `
Look at the right side of the stage. There sit the musicians. The one with the small cymbals leads.
# The Orchestra
| Who | What they do |
| **Nattuvanar** | leads with cymbals and speaks the sollukattu |
| **Singer** | sings the song and knows every word of the abhinaya |
| **Mridangam** | the two-headed drum that answers the feet |
| **Violin** | follows and supports the voice |
| **Flute** or **veena** | gives colour, above all in padams |
| **Tambura** | holds the drone, today often electronic |
# Nattuvangam
The cymbals, **talam**, are a pair of different size and metal. One is held still in the left hand and the other strikes it. The nattuvanar plays what the **feet** do and marks the **angas** of the tala, and speaks the jatis with a clear voice.
A nattuvanar must know the dance, the tala, the song and this dancer.
# Tattu Kazhi
In class the teacher uses a stick and a block of wood, the **tattu kazhi**, also written *tattukali*. It gives a dry, exact sound. The higher examinations ask you to conduct your own items on it.
# How to Begin
- Beat an even count and speak *Ta ka di mi*.
- Strike a little stronger on the first count of each anga.
- Beat the footwork of the first Tatta adavu, in three speeds.
- Then one jati that you can dance.
# Try It
Ask a friend to dance Alarippu while you beat and speak. Who follows whom?
> Nattuvanar, voice, mridangam, violin, flute, veena. The cymbals play the feet.
`, [WIKI]);

C('aharya', 'Costume and Jewellery', 'आहार्य', 'From the ankle bells to the sun and the moon in the hair.', `
**Aharya** is what is worn. In Bharatanatyam it makes the line of the body clear and lets the eyes and hands speak.
# The Costume
The costume is stitched from a silk sari, often from **Kanchipuram**, with a broad border. A **pleated fan** in front opens like a hand fan in araimandi. There is a trouser or a skirt form. In older times the dancers wore a sari with narrow trousers beneath. Men wear a pleated dhoti and a sash, and the upper body is bare or lightly covered.
# The Jewellery
~slides From head to foot
@ head | On the Head | शिर | sun, moon and forehead ornament | angika-queen
**Nethi chutti** lies along the parting. **Suryan** and **Chandran**, the sun and the moon, sit at the two sides of it. The **rakkodi** is the round jewel at the back of the head.
@ hair | In the Hair | वेणी | the long plait | close-face
A long plait with flowers, and sometimes an ornament along it, the **jada nagam**. It ends in bells or tassels, the **kunjalam**.
@ face | Ears and Nose | कर्ण और नासिका | jimikki and more | nayika-vasaka
**Thodu** and the bell-shaped **jimikki** in the ears, a chain **mattal** that holds them, and in the nose **nath** and **bullakku**.
@ body | Neck, Arms and Waist | कण्ठ, बाहु और कटि | necklaces and belt | angika-queen
A short and a long necklace, **vanki** on the upper arm, bangles, and the belt **oddiyanam**.
@ feet | Feet | पाद | salangai | feet-front-flat
**Salangai**, the ankle bells, in rows on a leather pad or a cord. In a ceremony, the **salangai puja**, a pupil receives them from the guru.
~end
# Make-up
The eyes are drawn long so that a glance reaches the last row. Red **alta** colours the fingertips and the feet and makes each gesture clear.
# Respect for the Bells
Dancers touch the bells to their eyes before they tie them. They are a sacred instrument and not an ornament.
> Fan of pleats, sun and moon, oddiyanam at the waist, salangai at the feet.
`, [WIKI]);

C('patra', 'Dancer, Audience and the Order of a Performance', 'पात्र, सभा और नाट्यक्रम', 'What the Abhinaya Darpana asks of everyone in the hall.', `
The *Abhinaya Darpana* speaks not only about hands. It says who may sit where, what a dancer needs, and how a performance runs.
# Sabha: the Audience
The assembly is compared to the wishing tree. The **sabhapati**, the head of the assembly, should be wise, generous and a lover of the arts. With him sit learned people, poets, elders, singers, people of wit and those who know the old stories.
# Patra: the Dancer
**Patra** means a vessel. The dancer is the vessel that carries rasa to the audience. The text asks for a graceful bearing, confidence, large eyes, and skill with song and tala. Read the lines on beauty as the taste of their time. What you can train is what counts.
# Patra Prana: the Ten Breaths of a Dancer
| Quality | Meaning |
| Java | quickness |
| Sthiratva | steadiness |
| Rekha | line |
| Bhramari | skill in turns |
| Drishti | the glance |
| Ashrama | dancing without tiring |
| Medha | memory and intelligence |
| Shraddha | faith and devotion |
| Vacha | clear speech |
| Gita | song |
These are the **inner** life breaths, *antah prana*. The **outer** ones, *bahih prana*, are around the dancer: a good drum, cymbals of fine sound, the flute, the voice of the singer, the drone, the veena and the ankle bells.
# Natyakrama: How It Runs
- First a prayer to Ganesha and to the stage, then flowers for the earth.
- With leave from the guru and the audience the dance begins.
- The **throat** holds the song. The **hands** show its meaning. The **eyes** show the feeling. The **feet** keep the tala.
~pic bhumi-pranam | The salutation to the earth.
# The Golden Sentence
Where the hand goes, the eyes go. Where the eyes go, the mind goes. Where the mind goes, there is feeling. Where there is feeling, there is rasa.
> Throat for song, hands for meaning, eyes for feeling, feet for tala.
`, [['The Mirror of Gesture, Wisdom Library', 'https://www.wisdomlib.org/hinduism/book/the-mirror-of-gesture/d/doc143260.html']]);

C('guru-shishya', 'Your Guru and Your School', 'आपके गुरु', 'The first question of the first examination.', `
The examiner begins with you. Prepare short sentences and say them calmly.
~pic guru-student | The guru shows, and the pupil follows.
# A Pattern to Fill In
| Say | Then add |
| Namaskaram. My name is … | your full name |
| I am … years old. | your class at school |
| I learn Bharatanatyam at … in … | school and city |
| My guru is … | the full name, with respect |
| We follow the … bani. | ask your teacher |
| What I like best is … | adavus, a story, a song |
# Bharatanatyam in Five Sentences
- **Bharatanatyam** is a classical dance from **Tamil Nadu**.
- The name stands for **bhava, raga, tala** and **natyam**.
- Its basic stance is **araimandi**, and its building stones are the **adavus**.
- It has pure dance, **nritta**, and storytelling with **abhinaya**.
- A full recital is called a **margam**.
# What a Guru Gives
The guru gives steps, and with them a way to live with the art: to be on time, to practise alone, to listen, and to respect other schools.
> You, your school, your guru, your bani, your dance.
`, [WIKI]);

// ---------- 2 ----------
S('bn-adavu', 'foundation', 'Adavus and Technique', 'अडवु', 'The stance, the salutation, the groups of adavus with their syllables, and how they become a korvai.', 'all-dances');

C('namaskriya', 'Namaskriya and Vyayama', 'नमस्क्रिया और व्यायाम', 'The salutation before every class, and exercises for a strong body.', `
Nobody begins to stamp on the earth without asking her leave. Every class and every recital opens and closes with the **namaskriya**, also called *thattikumbidal*.
~pic bhumi-pranam | Touching the earth before the dance.
# The Salutation, Step by Step
- Stand straight with the feet together.
- Open the arms in a wide curve and sit down in full sitting, muzhumandi.
- Touch the earth with the fingertips, then touch your eyes. This asks forgiveness of **Mother Earth**.
- Rise. Join the hands over the head for the **gods**.
- Hold them before the forehead for the **guru**.
- Hold them at the chest for the **audience** and fellow dancers.
Schools differ in the hands on the way. Do it as your guru does.
# Vyayama: Exercises
- neck, shoulder and wrist circles
- side bends and back bends with a long spine
- slow sitting in araimandi and rising, ten times
- full sitting and rising with a straight back
- stretches for the hips and the back of the legs
- jumps on the toes, landing softly through toes and heels
# Take Care of Your Body
Turn the feet out only as far as the **knees** can follow. The knee should point over the toes. Dance on a wooden floor when you can, warm up first, and stop when a joint hurts.
> Earth, gods, guru, audience.
`, [PATH]);

C('araimandi', 'Araimandi and the Stances', 'अरैमण्डी', 'The half-sitting position from which everything starts.', `
Most dances begin from standing. Bharatanatyam begins from **sitting halfway down**.
~pic dance-bharatanatyam | Araimandi: a diamond between the legs and a straight back.
# Araimandi
**Arai** is half and **mandi** is sitting. The books call a similar stance *ardhamandala* or *ayata*.
- heels together or a hand's breadth apart, as your school teaches
- feet turned out to the sides
- knees open over the toes
- hips under the shoulders, belly drawn in
- back straight, chest open, chin level
- weight on both feet
# The Three Levels
| Stance | Position | Used for |
| **Samapada** | standing straight | beginnings, abhinaya, some adavus |
| **Araimandi** | half sitting | almost all adavus |
| **Muzhumandi** | full sitting on the toes, knees wide | Mandi adavus, Alarippu |
# Two Foot Positions of the Natyashastra
| Pada bheda | How |
| **Sama** | the whole foot flat on the ground |
| **Udghattita** | the heel is raised and struck down while the toes stay on the ground |
The *Natyashastra* also names Agratalasanchara, on the ball of the foot, Anchita, with the heel down and the toes raised, and Kunchita, with the heel raised and the toes bent.
# Common Faults
- the seat pushed out and the back bent
- knees falling forward
- rising a little with every step
- shoulders pulled up
# Try It
Stand in araimandi with your back against a wall for one avartana of slow Adi tala. Does your head stay at the same height?
> Half down, knees out, back straight. The height does not change.
`, [WIKI]);

C('adavu', 'What Is an Adavu?', 'अडवु', 'The alphabet of the dance.', `
An **adavu** is the smallest unit of nritta. It joins a **stance**, a movement of the **feet**, a movement of the **arms and hands**, and the **eyes** that follow. It is danced to spoken syllables, the **sollukattu**.
# The Four Parts
| Part | Sanskrit | Example |
| Stance | sthanaka | araimandi |
| Footwork and legs | chari | strike, stretch, jump |
| Arms | nritta hasta | pataka stretched to the side |
| Single gestures | hasta | tripataka, katakamukha, alapadma |
# Families
Adavus come in groups. All steps of a group share one kind of foot movement and one sollukattu. A group is learned from the simple step to the hard one, first on the right side, then on the left.
# Three Speeds
Every adavu is practised in **three speeds**, the **trikala**. The second is twice as fast as the first, and the third twice as fast as the second. The claps of the tala stay the same.
| Speed | In one count of the tala |
| First | 1 step |
| Second | 2 steps |
| Third | 4 steps |
# How Many Are There?
Books count differently, and each bani has its own list. A study of the teaching at **Kalakshetra** counts **15 groups with 58 adavus**. Other teachers speak of thirteen groups, or of ten. The examination syllabus asks for the groups of the next two chapters. Learn the ones your guru teaches, with their names and syllables.
# One Step, Several Names
| In the syllabus | You may also hear |
| Tatta | Tattadavu, Tattu adavu |
| Natta | Nattadavu, Nattu adavu |
| Tatta Kuditta Metta | Tatti Kuditta Mettu |
| Kuditta Metta | Kudittu Mettu, Kutta adavu |
| Sarikkal | Sarukkal, Sarukku |
| Tirmanam | Tirmana, Theermanam |
| Tatti Metta | Tattu Mettu |
# Try It
Speak *Tai ya tai hi* and strike right, left, right, left in araimandi, one strike on each syllable. Open [Eka tala](taal.html#bn-eka) at a slow tempo and keep one step on each count. Then two.
> Stance, feet, hands, eyes, on spoken syllables, in three speeds.
`, [WIKI, ADAVUS]);

C('first-adavus', 'The First Seven Groups', 'प्रथम अडवु', 'The adavus of Prarambhik, with their syllables.', `
Prarambhik asks for **seven groups, four steps of each, in three speeds**. The syllables below are those of the syllabus. Your school may say them a little differently, so learn the ones of your guru too.
~slides The groups
@ tatta | Tatta Adavu | तट्ट अडवु | Tai ya tai | feet-front-flat
**Tattu** means to strike. In araimandi one foot is lifted and strikes the floor flat, then the other. The hands rest at the waist or stay stretched. **Watch:** the height stays the same, and the sound is one clear clap.
@ natta | Natta Adavu | नट्ट अडवु | Tai yum tat taa | feet-front-heel
**Nattu** means to stretch out or plant. One leg stretches to the side and the **heel** is placed on the floor with the toes up, while the arms stretch. **Watch:** the eyes follow the hand, and the sitting leg stays bent.
@ metta | Metta Adavu | मेट्ट अडवु | Tai tai taam | feet-front-heel
**Mettu** is stepping on the toes and bringing the heel down after them. **Watch:** toes and heel give two separate sounds.
@ tatta-kuditta-metta | Tatta Kuditta Metta Adavu | तट्ट कुदित्त मेट्ट | Tai tai taa haa | feet-back-flat
Strike flat, jump on the toes, bring the heels down. Three movements in one step. **Watch:** the jump is low and quick.
@ tirmanam | Tirmanam Adavu | तीर्मानम् | Gi na tom | feet-back-flat
**Tirmanam** is an ending. These steps close a phrase and are often danced three times. **Watch:** the last beat must be sharp and still.
@ kuditta-metta | Kuditta Metta Adavu | कुदित्त मेट्ट | Tai hat tai hi | feet-front-lift
**Kudittu** is jumping. The dancer jumps on the toes and strikes the heels down. **Watch:** the back stays straight in the air too.
@ visharu | Visharu Adavu | विशरु | Taa tai tai taa | feet-back-lift
**Visharu** is spreading out in a sweep. The arms draw wide circles or half circles while the leg goes behind or to the side. **Watch:** the whole arm moves from the shoulder and the wrist finishes it.
~end
# How to Practise
- syllables with the clap, without the feet
- feet alone, hands at the waist
- hands alone, eyes following
- all together, first speed
- three speeds without a stop
# What the Examiner Looks At
Footwork, clean lines of the body, rhythm, and whether you can **speak** the syllables while you keep the tala.
> Strike, stretch, toe and heel, jump, finish, sweep.
`, [PATH]);

C('more-adavus', 'Six More Groups', 'और अडवु', 'The adavus of Praveshika Pratham.', `
Praveshika Pratham adds **six groups, at least three steps of each, in three speeds**. The syllables are those of the syllabus.
~slides The groups
@ shikhara | Shikhara Adavu | शिखर अडवु | Tat tai taam, dhi tai taam | shikhara
Named after the hand, the **shikhara**. The body moves widely, with stretches and turns. **Watch:** the thumb stays upright and the fist firm.
@ sarikkal | Sarikkal Adavu | सरिक्कल | Tai kat tai hi | feet-front-lift
**Sarukkal** is to slide. One foot is lifted and placed, and the other slides up to it. **Watch:** the slide is smooth and close to the floor.
@ tirmanam | Tirmanam Adavu | तीर्मानम् | Tari kita tom | feet-back-flat
A second family of endings, on *Tari kita tom*. The feet beat fast and the arms cut the space in front of the body. **Watch:** three times the same, and then stillness.
@ mandi | Mandi Adavu | मण्डी अडवु | Tat tai taa | kind-madhya
Danced low in full sitting, with jumps on the toes and a **knee** touching the ground. **Watch:** go down with strength, never drop on the knee.
@ peri | Peri Adavu | पेरी अडवु | Tai hat tai hi | feet-front-heel
Large steps with jumps. Schools use this name for different steps, so ask which ones your centre expects.
@ tatti-metta | Tatti Metta Adavu | तट्टि मेट्टु | Ta ka di mi | feet-front-flat
Strike flat, then toe and heel, in groups of three, four, five, seven and nine. **Watch:** it runs under the abhinaya in Shabdam and Varnam, so practise it until the feet go by themselves.
~end
# Tatti Metta in the Five Jatis
| Jati | Say | Counts |
| Tisra | Ta ki ta | 3 |
| Chatusra | Ta ka di mi | 4 |
| Khanda | Ta ka ta ki ta | 5 |
| Misra | Ta ki ta ta ka di mi | 7 |
| Sankirna | Ta ka di mi ta ka ta ki ta | 9 |
Use the [tala practice page](taal.html#bn-eka) and choose the jati there.
> Hand, slide, ending, knee, leap, and the steps under the abhinaya.
`, [PATH]);

C('nritta-hastas', 'The Hands of the Adavus', 'नृत्त हस्त', 'Which hands you hold while the feet speak, and the thirteen hands for pure dance.', `
In nritta the hands tell no story. They finish the line of the arm. Still they have names, and the examiner may stop you and ask for one.
~pic pataka | Pataka: the flat hand of the first steps.
# The First Position: Natyarambham
**Natyarambham** means the beginning of the dance. The arms are stretched to the sides at the height of the shoulders, the elbows a little lifted and bent, the palms in **pataka** or **tripataka**, turned outward. The back carries the arms, not the shoulders.
# Hands You Meet First
| Hand | Where you often meet it |
| **Pataka** | stretched arms, wide sweeps |
| **Tripataka** | Natyarambham and the diagonals of many adavus |
| **Katakamukha** | at the chest, before the arm opens |
| **Alapadma** | at the end of the stretched arm, the hand opens like a lotus |
| **Shikhara** | Shikhara adavu, and hands at the waist |
Schools choose different hands for the same step. Write down the ones of your guru beside each adavu.
# Thirteen Hands for Nritta
The *Abhinaya Darpana* names thirteen of its hands as fit for pure dance:
| One hand | Both hands |
| Pataka, Kapittha, Shikhara, Hamsasya, Alapadma | Svastika, Dola, Anjali, Katakavardhana, Shakata, Pasha, Kilaka, Kurma |
The *Natyashastra* has a separate, longer list of thirty nritta hastas. More is on the page [Hastas in Two Books](#bn-katha--hasta-tulana).
# Five Directions
In practice the hands move up, down, to the right, to the left and in front of the body. The **eyes** go with the leading hand.
# Try It
Dance one Natta adavu very slowly and name the hand aloud at every count.
> Natyarambham first. In nritta a hand finishes a line, in abhinaya it says a word.
`, [PATH, ['The Mirror of Gesture, Wisdom Library', 'https://www.wisdomlib.org/hinduism/book/the-mirror-of-gesture/d/doc143260.html']]);

C('korvai', 'Jati, Korvai and Tirmanam', 'जति, कोरवै, तीर्मानम्', 'How small units become a dance.', `
Letters make words, and words make sentences. In nritta an **adavu** is a letter, a **jati** or a **korvai** is a sentence, and the **tirmanam** is the full stop.
# The Four Words
| Word | Meaning |
| **Adavu** | one unit of movement on its syllables |
| **Jati** | a composition of spoken syllables, and the dance to it. Also: a rhythmic group of 3, 4, 5, 7 or 9 |
| **Korvai** | adavus strung together so that they fill the tala, often on sung swaras |
| **Tirmanam** | the ending that closes the rhythm, usually a phrase three times. The great jatis of a Varnam are called tirmanams too |
# An Example in Adi Tala
Three times *Ta din gi na tom* closes many tirmanams. The phrase has five syllables, and five times three makes fifteen. With a rest between them it lands on the first count of the next avartana.
# How to Build a Korvai
- Choose three adavus that flow into each other.
- Count their beats. Together they must fill one or more avartanas.
- Go from simple to complex, and from both sides.
- Close with a tirmanam three times.
# How to Speak It
Clap the tala with the hand. Speak the syllables with a clear voice, strong where the foot strikes. Do not run at the end.
# Try It
Fill two avartanas of [Adi tala](taal.html#bn-adi) with one Natta and one Tatta Kuditta Metta adavu, right and left.
> Adavus make a korvai, and a tirmanam closes it.
`, [WIKI]);

C('anga-pratyanga-upanga', 'Anga, Pratyanga and Upanga', 'अंग, प्रत्यंग और उपांग', 'The three groups into which the books divide the body.', `
The books divide the dancing body into three groups.
| Group | Parts | Work |
| **Anga**, major limbs | head, hands, chest, sides, waist, feet | make the shape |
| **Pratyanga**, joining limbs | shoulders, arms, back, belly, thighs, shanks | carry the movement from the centre outward |
| **Upanga**, small parts | eyes, brows, pupils, cheeks, nose, lips, jaw, chin and others of the face | show the feeling |
Some teachers add the wrists, elbows, knees and neck to the pratyangas. The *Abhinaya Darpana* counts small parts of the hands and feet among the upangas.
# In Bharatanatyam
- In an **adavu** the angas and pratyangas draw the line.
- In **Alarippu** the upangas wake first: eyes, then neck.
- In a **Padam** almost everything happens in the upangas.
# Try It
Dance one Natta adavu and think only of the anga. Then again, and let the eyes follow the hand. What changed?
> Anga makes the shape, pratyanga joins, upanga feels.
`, [WIKI]);

// ---------- 3 ----------
S('bn-margam', 'classical', 'The Margam', 'मार्गम्', 'The items of a recital in their order, from the first flowers to the Tillana, and the composers behind them.', 'temple-audience');

C('margam', 'The Order of a Recital', 'मार्गम्', 'A path that leads from rhythm to feeling and back.', `
**Margam** means path. The Thanjavur Quartet gave it the order that we still follow.
~slides The items in order
@ opening | Pushpanjali | पुष्पाञ्जलि | flowers for the gods | order-vandana
Greeting with flowers. Kautuvam, Todaya Mangalam or Mallari may stand here too.
@ alarippu | Alarippu | अलारिप्पु | the body opens | dance-bharatanatyam
Pure rhythm on spoken syllables.
@ jatiswaram | Jatiswaram | जतिस्वरम् | rhythm with melody | dance-bharatanatyam
Pure dance on sung swaras.
@ shabdam | Shabdam | शब्दम् | the first words | angika-moon
Abhinaya comes in.
@ varnam | Varnam | वर्णम् | the heart of the recital | angika-queen
Nritta and abhinaya in full, for half an hour or more.
@ padam | Padam and Javali | पदम् और जावलि | love and longing | nayika-poet
Slow and deep, then light and quick.
@ keertanam | Keertanam | कीर्तनम् | praise | lasya-bhakti
A devotional song on a god.
@ tillana | Tillana | तिल्लाना | joy | tandava-ananda
Fast, bright, sculptural.
@ mangalam | Mangalam | मंगलम् | thanks | bhumi-pranam
A blessing for all, with a last salutation.
~end
# A Temple in Sound
**Balasaraswati** compared the margam with a visit to a temple. Alarippu is the gateway. Jatiswaram and Shabdam are the halls. The Varnam is the great chamber before the shrine. The Padams are the inner room, small, quiet and dark. With Tillana and the last verse the lamps are waved, and you step out again.
# Nritta or Abhinaya?
| Item | Nritta | Abhinaya |
| Alarippu | all | none |
| Jatiswaram | all | none |
| Shabdam | a little | most |
| Varnam | half | half |
| Padam, Javali | none | all |
| Tillana | most | one line |
> Alarippu, Jatiswaram, Shabdam, Varnam, Padam, Tillana, Mangalam.
`, [WIKI]);

C('pushpanjali', 'Pushpanjali, Kautuvam, Todaya Mangalam, Mallari', 'पुष्पाञ्जलि', 'Four ways to open the evening.', `
Before Alarippu there is often an opening item. Know the difference.
| Item | What it is |
| **Pushpanjali** | *pushpa* is flower and *anjali* the joined hands. Rhythmic dance that ends with an offering of flowers and a greeting to god, guru and audience |
| **Kautuvam** | an old temple piece: spoken syllables mixed with words in praise of a god, for example Ganesha, Murugan or Nataraja. The words are first spoken and then sung |
| **Todaya Mangalam** | an auspicious opening song from the Bhagavata Mela and bhajan tradition, praising Vishnu, often in several ragas and talas |
| **Mallari** | music of the **nadaswaram** when the deity is carried out of the temple. It has no words. The dancer shows the procession in rhythm |
~pic order-vandana | Flowers and joined hands at the beginning.
# What to Learn
- the tala, the raga and the composer of your piece
- the meaning of every word in a Kautuvam
- to speak its syllables with the tala
- a calm face: this is a prayer
> Pushpanjali offers flowers, Kautuvam speaks praise, Todaya Mangalam sings a blessing, Mallari walks with the god.
`, [WIKI]);

C('alarippu', 'Alarippu', 'अलारिप्पु', 'The flower opens.', `
**Alarippu** is the first item of the margam that every pupil learns. The word is usually connected with the **blossoming of a flower**. It is short, three to five minutes, and there is no song. The nattuvanar speaks the syllables and the mridangam plays.
# How It Grows
- **Standing.** The hands are joined over the head. Only the eyes move, then the neck, then the shoulders.
- **Half sitting.** Arms and feet join in.
- **Full sitting.** The same movements low above the ground.
- **Rising.** The dancer moves through the space and closes with a tirmanam.
# Tala
The first Alarippu is most often in **Tisra Eka**, with three counts: *Tai, tai, tai* or *Ta ki ta*. Later pupils learn it in **Khanda**, **Misra** or **Sankirna**. Madhyama Pratham asks for **Misra Chapu**.
Hear them on the practice page: [Tisra Eka](taal.html#bn-eka--tisra) and [Misra Chapu](taal.html#bn-misra-chapu).
# Why It Comes First
It wakes the body in order, from the small parts to the large ones. It asks the audience to be quiet. And it is a salutation without words.
# Speak It
Speak the whole Alarippu with the tala before you dance it. If you lose the count while speaking, you will lose it while dancing.
> No song, no story. Eyes, neck, shoulders, then the whole body.
`, [WIKI]);

C('jatiswaram', 'Jatiswaram', 'जतिस्वरम्', 'Pure dance meets melody.', `
In **Jatiswaram** the melody comes in. The singer sings only **swaras**, *sa ri ga ma pa dha ni*, and no words. The dance is pure **nritta**.
# Form
| Part | What happens |
| Opening | a short jati spoken by the nattuvanar in many schools |
| **Pallavi** | the first line of swaras, sung again and again, with changing korvais |
| **Charanams** | new lines of swaras, each with korvais of its own |
| Close | a tirmanam |
# What to Watch
- Each **korvai** fits the swaras like a key in its lock.
- The korvais grow longer and faster.
- The face stays bright. There is nothing to tell, and still the dancer is not a machine.
# Raga and Tala
Many jatiswarams are in **Rupaka** or **Adi** tala. Learn the **raga**, the **tala** and the **composer** of yours. The Thanjavur Quartet made several that are still danced.
# For the Examination
You may be asked to **sing** the swaras and show the tala, and to say the adavus of a korvai one by one. Write them down as you learn them.
> Swaras but no words, korvais but no story.
`, [WIKI]);

C('shabdam', 'Shabdam', 'शब्दम्', 'The first words.', `
**Shabda** is sound or word. In the **Shabdam** the dancer uses hands and face to tell something for the first time in the margam.
# Form
- a line of song, often in praise of a god or a king
- after each line a short passage of **nritta**, on syllables that are sung
- traditionally in **Misra Chapu**, with seven counts
- often in raga **Kambhoji**, or in a chain of ragas
- the older ones end with the word *salaam* or *namostute*, a greeting
# Themes
Krishna and his pranks, Murugan, Rama, Shiva. The scenes are simple and lovely, for example Krishna stealing the clothes of the gopis.
# How to Learn It
- Learn the words first, and what each one means.
- Speak the line, then sing it, then show it with the hands.
- Repeat the line with **another image**. This is the first small step to sanchari.
# Try It
Take one line of your Shabdam. Can your family tell what it says without the words?
> Seven counts, simple words, and the first abhinaya.
`, [WIKI]);

C('varnam', 'Varnam', 'वर्णम्', 'The great test of a dancer.', `
The **Varnam** is the longest and richest item, thirty minutes to an hour. Everything the dancer has learned comes together: rhythm, line, breath, memory and feeling.
~pic nayika-poet | Most varnams tell of a nayika who longs for the god.
# First Half
| Part | What happens |
| **Trikala jati** | a jati in three speeds at the beginning |
| **Pallavi** | the first line of the song, shown again and again in new ways |
| **Anupallavi** | the second line |
| **Jatis** | between the lines a brilliant tirmanam |
| **Muktayi swara** with sahitya | swaras danced as nritta, then the same melody with words as abhinaya |
# Second Half
| Part | What happens |
| **Charanam** or **ettugada pallavi** | a new line, quicker, which returns like a refrain |
| **Chitta swaras** or charanam swaras | groups of swaras with nritta, then their words with abhinaya |
# Pada Varnam and Tana Varnam
The **pada varnam** is made for dance and rich in words. The **tana varnam** is a concert piece for singers. Dancers use the first, and sometimes adapt the second.
# Sanchari
Each line is first shown word by word. Then the dancer leaves the words and paints little scenes around them. These are the **sancharis**. If the line says *the lord with the river in his hair*, you may tell how Ganga came down.
# The Heart of It
Most varnams are spoken by a **nayika** to her **sakhi**, the friend: she loves the god, and he does not come. Behind it stands the soul that longs for god.
# For the Examination
Know the raga, the tala, the composer, the nayika, the meaning of each word, and every jati by heart, spoken with the tala.
> Jatis and words take turns. The second half is quicker.
`, [WIKI]);

C('padam', 'Padam and Javali', 'पदम् और जावलि', 'Nothing but abhinaya.', `
After the Varnam the light grows soft. There is no footwork to shine with. The dancer has only a song, a face and two hands.
~pic nayika-viraha | A nayika who waits.
# The Two Compared
| | Padam | Javali |
| Speed | slow | quicker |
| Mood | deep, thoughtful | light, playful, sometimes teasing |
| Speaker | a nayika, often to her sakhi | a nayika, often bold |
| Languages | Telugu, Tamil | Telugu, Kannada |
| Time | from the 17th century on | above all the 19th century |
| Composers | **Kshetrayya**, Ghanam Krishna Iyer | **Dharmapuri Subbarayar** and others |
# Vatsalya and Bhakti
Not every padam is about lovers.
- **Vatsalya:** a mother's love, for example Yashoda with little Krishna.
- **Bhakti:** devotion, as in the songs of Purandaradasa, Meera or Tulsidas.
# How to Study One
- Who speaks? What kind of nayika is she?
- To whom? The sakhi, the beloved, a rival?
- What has just happened?
- What does she really want?
- Which **sthayi bhava** holds the song, and which feelings pass through it?
# Try It
Say one line of the song in your own language as if to a friend. Then say it with the eyes only.
> A padam goes deep, a javali smiles.
`, [WIKI]);

C('keertanam', 'Keertanam', 'कीर्तनम्', 'A song of praise.', `
A **Keertanam**, also *kirtanam* or *kriti*, is a devotional song. The dancer shows the god, tells the famous stories and bows as a devotee.
# Form
| Part | Work |
| **Pallavi** | the opening line, which comes back |
| **Anupallavi** | the second part, often higher in melody |
| **Charanam** | the verse, usually with the **mudra**, the signature of the composer |
Between the parts there may be jatis or sung swaras with nritta.
# Whom It Praises
| God | What to show |
| **Ganesha** | trunk, broken tusk, modaka, the mouse |
| **Shiva** | drum, fire, crescent moon, Ganga, the raised foot |
| **Murugan** | spear, peacock, six faces, his brides Valli and Devasena |
| **Devi** | lotus, trident, lion, the slaying of Mahisha |
| **Krishna** | flute, peacock feather, butter, Govardhana |
| **Rama** | bow, Sita and Lakshmana at his side |
The hands for the gods are on the page [Deva Hasta](#mudras--deva-hasta).
# For the Examination
Raga, tala, composer, theme, and the meaning of every word.
> Pallavi, anupallavi, charanam. Show the god, tell the story, bow.
`, [WIKI]);

C('tillana', 'Tillana', 'तिल्लाना', 'Joy at the end.', `
The **Tillana** is the bright close of the margam. It is **nritta** in a quick speed, on syllables such as *dhim, ta na, dhi ra na*. The form is related to the **tarana** of the north.
# Form
- **Pallavi:** a line of syllables, repeated, with a chain of korvais
- **Poses:** at the beginning the dancer often stands like a temple statue and moves only the eyes and neck
- **Anupallavi:** new syllables, wider movement
- **Charanam:** one or two lines of real words in praise of a god, with a little abhinaya and the name or mudra of the composer
- **Close:** the pallavi again and a last tirmanam
# What to Watch
Mai adavus, in which the torso bends and sways, soften the straight lines. Jumps and diagonals fill the stage. The face laughs.
# Composers
The **Thanjavur Quartet**, **Swati Thirunal** with his famous Tillana in raga **Dhanashree**, and in the 20th century **Lalgudi Jayaraman** and **M. Balamuralikrishna**.
# For the Examination
Know the raga, the tala and the composer, and speak every korvai with the tala.
# After It
A **Mangalam** or a last shloka thanks the gods, the guru, the musicians and the audience.
> Quick, bright and sculptural, with one line of words near the end.
`, [WIKI]);

C('arangetram', 'Salangai Puja and Arangetram', 'अरंगेत्रम्', 'The two days a pupil never forgets.', `
Between the first class and the first recital lie many years. Two ceremonies mark the way.
~pic guru-student | The guru gives the bells and later leads the pupil to the stage.
# Salangai Puja
The **salangai** are the ankle bells. In the **salangai puja** they are laid before the deity and blessed, and the pupil receives them from the hand of the guru. From then on the pupil dances with bells. Usually a few items of the margam are shown that day. When it takes place is for the guru to decide.
# Arangetram
**Arangu** is the stage and **etram** is climbing: the **arangetram** is the first full solo recital. In Kannada and Telugu it is called **rangapravesha**, entering the stage. The guru presents the pupil to the public.
| | |
| Program | a margam, from the opening item to the Tillana and the Mangalam |
| Length | often two to three hours, with short breaks to change costume |
| Musicians | live: nattuvangam, voice, mridangam, violin or flute |
| When | after many years of training, when the guru says that the pupil is ready |
# What It Is and What It Is Not
It is a **beginning** and no final examination. After it the dancer may perform alone and, with experience, teach. It is separate from the levels of the examination body: you can pass those without an arangetram.
Today some celebrations have grown very large. The art needs none of that. A pupil, a guru, a lamp and good musicians are enough.
# How to Prepare
- the whole margam without a stop, for breath and strength
- every song: raga, tala, composer, words, meaning
- rehearsals with the musicians, not only with a recording
- sleep, food and water in the last week
> Bells from the guru, then the climb to the stage. A beginning, not an end.
`, [['Arangetram, Wikipedia', 'https://en.wikipedia.org/wiki/Arangetram_(dance)'], WIKI]);

C('composers', 'Poets and Composers', 'कवि और वाग्गेयकार', 'Thirteen names whose songs we dance.', `
Visharad Purna asks for **thirteen** poets and composers. For each one learn time, place, language, signature and one song.
~slides The thirteen
@ jayadeva | Jayadeva | जयदेव | 12th century, Sanskrit | nayika-union
The poet of the **Gita Govinda**, the love of Radha and Krishna in twenty-four songs, the **ashtapadis**.
@ meera | Meerabai | मीराबाई | about 1498 to 1547, Rajasthan | lasya-bhakti
A princess who gave up everything for Krishna. Her bhajans call him **Giridhar Gopal** or Giridhar Nagar.
@ purandaradasa | Purandaradasa | पुरन्दरदास | about 1484 to 1564, Kannada | sage-writing
Called the father of Carnatic music, because he arranged its first lessons. His signature is **Purandara Vitthala**.
@ kshetrayya | Kshetrayya | क्षेत्रय्य | 17th century, Telugu | nayika-poet
The master of the **padam**. His signature is **Muvva Gopala**, Krishna of the village Muvva.
@ oothukadu | Oothukadu Venkata Subbaiyer | ऊत्तुक्काडु वेंकट सुब्बय्यर | 18th century, Tamil and Sanskrit | vachika-yashoda
Lively songs on **Krishna**, such as *Alaipayuthe*, full of dance rhythms.
@ arunachala | Arunachala Kavirayar | अरुणाचल कविरायर | 1711 to 1779, Tamil | aharya-forest
He told the Ramayana in songs, the **Rama Natakam**.
@ serfoji | Serfoji II of Thanjavur | सरफोजी महाराज | 1777 to 1832 | angika-queen
The Maratha king and patron of the Quartet, a scholar and collector of books. **Kuravanji** dance dramas and Marathi dance pieces, the *nirupanas*, belong to his court.
@ ghanam | Ghanam Krishna Iyer | घनम् कृष्ण अय्यर | about 1790 to 1854, Tamil | nayika-khandita
Tamil **padams** of great depth. *Ghanam* is a powerful style of singing.
@ quartet | Thanjavur Quartet | तंजौर चतुष्टय | early 19th century | temple-audience
Jatiswarams, varnams and tillanas. See [The Thanjavur Quartet](#bn-natya--quartet).
@ gopalakrishna | Gopalakrishna Bharati | गोपालकृष्ण भारती | about 1811 to 1896, Tamil | tandava-ananda
Songs on **Nataraja** of Chidambaram and the story of Nandanar, the **Nandanar Charitram**.
@ swati | Swati Thirunal | स्वाति तिरुनाल | 1813 to 1846, Travancore | style-kaishiki
King and composer in many languages, with padams, varnams and tillanas. His signature is **Padmanabha**.
@ subbarayar | Dharmapuri Subbarayar | धर्मपुरी सुब्बरायर | 19th century, Telugu | love-anukula
Known above all for his **javalis**.
@ sivan | Papanasam Sivan | पापनाशम् शिवन् | 1890 to 1973, Tamil | lasya-bhakti
Called the Tamil Tyagaraja. Songs on Shiva, Murugan and Devi, and music for films.
~end
# Group Them
| Kind of song | Names |
| Ashtapadi | Jayadeva |
| Bhajan, devaranama | Meerabai, Purandaradasa |
| Padam | Kshetrayya, Ghanam Krishna Iyer, Swati Thirunal |
| Javali | Dharmapuri Subbarayar |
| Keertanam | Oothukadu, Arunachala Kavirayar, Gopalakrishna Bharati, Papanasam Sivan |
| Varnam, Jatiswaram, Tillana | Thanjavur Quartet, Swati Thirunal |
> A signature tells you the composer: Muvva Gopala, Purandara Vitthala, Padmanabha.
`, [['Kshetrayya, Wikipedia', 'https://en.wikipedia.org/wiki/Kshetrayya'], ['Swathi Thirunal, Wikipedia', 'https://en.wikipedia.org/wiki/Swathi_Thirunal_Rama_Varma']]);

// ---------- 4 ----------
S('bn-tala', 'foundation', 'Tala', 'ताल', 'Laghu, drutam and anudrutam, the seven talas, the five jatis, and how to write it all down.', 'palm-leaves');

C('words', 'The Words of Tala', 'ताल की शब्दावली', 'Eight words that every paper asks for.', `
| Word | Meaning |
| **Tala** | the cycle of counts, shown with the hand |
| **Matra** or **akshara** | one count |
| **Laya** | the steady speed |
| **Avartana** | one full cycle |
| **Anga** | a part of the tala: laghu, drutam, anudrutam |
| **Sam** | the first count |
| **Usi** | off the beat, the place between two counts |
| **Kalai** | how many times each count is stretched: one, two or four |
# Three Speeds: Trikala
| Speed | Syllables on one count |
| Vilamba, slow | 1 |
| Madhya, middle | 2 |
| Druta, fast | 4 |
The hand keeps its speed. Only the feet and the syllables change.
# Laya or Kala?
**Laya** is the tempo of the tala itself. **Kala** is the speed at which you fill it.
# Try It
Clap [Eka tala](taal.html#bn-eka) and speak *Ta ka di mi* in three speeds without stopping between them. The practice page can change the speed for you.
> The hand is the clock. The feet may run, the clock does not.
`, [TALA]);

C('angas', 'Laghu, Drutam, Anudrutam', 'लघु, द्रुतम्, अनुद्रुतम्', 'How the hand counts.', `
A tala is not only a number. It has a shape, and the **hand** draws it. The movements are called **kriya**.
| Anga | Sign | Movement | Counts |
| **Laghu** | I with a small number | a clap, then finger counts | 3, 4, 5, 7 or 9 |
| **Drutam** | O | a clap and a wave with the palm up | 2 |
| **Anudrutam** | U | one clap | 1 |
# The Fingers of the Laghu
After the clap the fingers count, beginning with the **little finger**: little, ring, middle, index, thumb. A laghu of seven or nine goes on from the little finger again.
# The Talas to Know First
| Tala | Angas | Counts |
| **Adi** | I4 O O | 4 + 2 + 2 = 8 |
| **Rupaka** | O I4 | 2 + 4 = 6 |
| **Eka**, Chatusra | I4 | 4 |
| **Eka**, Tisra | I3 | 3 |
See the hand for each one: [Adi](taal.html#bn-adi), [Rupaka](taal.html#bn-rupaka), [Eka](taal.html#bn-eka).
# Rupaka in Three Beats
In music and dance Rupaka is usually shown shorter: **clap, clap, wave**. Each of the three beats holds four small counts. In a written answer give the full form, O I4, and say that the short form is common.
# Sounded and Silent
A clap is **sashabda**, with sound. A finger count and a wave are **nishabda**, without sound.
> Laghu claps and counts, drutam claps and waves, anudrutam claps.
`, [TALA]);

C('sapta-tala', 'Seven, Thirty-five, One Hundred and Seventy-five', 'सप्त ताल', 'The whole system on one page.', `
The Carnatic system stands on **seven talas**, the *suladi sapta tala*. **Purandaradasa** used them for his first lessons.
| Tala | Angas | Usual jati | Counts |
| **Dhruva** | I O I I | Chatusra | 4 + 2 + 4 + 4 = 14 |
| **Matya** | I O I | Chatusra | 4 + 2 + 4 = 10 |
| **Rupaka** | O I | Chatusra | 2 + 4 = 6 |
| **Jhampa** | I U O | Misra | 7 + 1 + 2 = 10 |
| **Triputa** | I O O | Tisra | 3 + 2 + 2 = 7 |
| **Ata** | I I O O | Khanda | 5 + 5 + 2 + 2 = 14 |
| **Eka** | I | Chatusra | 4 |
# 7 × 5 = 35
The **laghu** can have five lengths, the five **jatis**. Drutam and anudrutam never change. So each tala has five forms.
| Tala | Tisra | Chatusra | Khanda | Misra | Sankirna |
| Dhruva | 11 | 14 | 17 | 23 | 29 |
| Matya | 8 | 10 | 12 | 16 | 20 |
| Rupaka | 5 | 6 | 7 | 9 | 11 |
| Jhampa | 6 | 7 | 8 | 10 | 12 |
| Triputa | 7 | 8 | 9 | 11 | 13 |
| Ata | 10 | 12 | 14 | 18 | 22 |
| Eka | 3 | 4 | 5 | 7 | 9 |
**Adi tala** is Triputa in Chatusra jati, with 8 counts.
# 35 × 5 = 175
Inside each count there can be 3, 4, 5, 7 or 9 syllables. This is the **gati** or **nadai**. Five gatis for each of the 35 talas make **175**.
# Try It
On the [practice page](taal.html#bn-triputa) choose Triputa and change the jati from Tisra to Chatusra. Which tala do you hear now?
> Seven talas, five jatis, five gatis: 7, 35, 175.
`, [TALA]);

C('jati', 'The Five Jatis', 'पंच जाति', 'Three, four, five, seven, nine.', `
All rhythm in Bharatanatyam is made of five groups.
| Jati | Count | Say | Adds up |
| **Tisra** | 3 | Ta ki ta | 3 |
| **Chatusra** | 4 | Ta ka di mi | 4 |
| **Khanda** | 5 | Ta ka ta ki ta | 2 + 3 |
| **Misra** | 7 | Ta ki ta ta ka di mi | 3 + 4 |
| **Sankirna** | 9 | Ta ka di mi ta ka ta ki ta | 4 + 5 |
# Two Meanings
- **Jati of a tala:** the length of its laghu.
- **Gati** or nadai: the number of syllables in one count.
The groups are the same. The place is different.
# How to Practise
- Clap **Chatusra Eka**, four even counts.
- Say one jati on each count, first speed.
- Second speed, third speed, and back.
- Do all five jatis without a break.
Khanda in Eka needs care: five syllables sit evenly on one clap. Do not hurry the last one.
# For the Examination
| Level | Jatis |
| Praveshika Pratham | Chatusra and Tisra, three speeds |
| Madhyama Pratham | all five in Chatusra Eka |
| Madhyama Purna | Khanda, Misra and Sankirna with a tala |
> 3, 4, 5, 7, 9: Tisra, Chatusra, Khanda, Misra, Sankirna.
`, [TALA, PATH]);

C('same-names', 'Same Name, Another Tala', 'समान नाम, भिन्न ताल', 'Why the talas of Bharatanatyam are not the taals of Kathak.', `
Rupaka and Rupak, Eka and Ektaal, Jhampa and Jhaptaal: the names are cousins. The cycles are not the same. Bharatanatyam is danced to **Carnatic** talas and Kathak to **Hindustani** taals.
# Side by Side
| Carnatic | Counts | Hindustani | Counts |
| **Rupaka** | 2 + 4 = 6, often shown as 3 | **Rupak** | 3 + 2 + 2 = 7, begins with a wave |
| **Eka** | 4, one laghu | **Ektaal** | 12, in six parts of 2 |
| **Jhampa** | 7 + 1 + 2 = 10 | **Jhaptaal** | 2 + 3 + 2 + 3 = 10 |
| **Adi** | 4 + 2 + 2 = 8 | **Teentaal** | 4 + 4 + 4 + 4 = 16 |
| **Misra Chapu** | 3 + 2 + 2 = 7 | **Rupak** | 3 + 2 + 2 = 7 |
The last row is the closest pair: seven quick counts, grouped alike. The hand and the drum still speak differently.
# What Makes a Tala
- A **Carnatic** tala is known by its **angas**: which parts it has, and how the hand shows them. The drummer is free.
- A **Hindustani** taal is known by its **theka**, the fixed line of the tabla, with its **tali** and its empty beat.
- Two Carnatic talas may have the same number of counts and be different: **Matya** is 4 + 2 + 4 and Misra **Jhampa** is 7 + 1 + 2, both ten.
# What You Can Carry Over
Steady laya, three speeds, the groups of 3, 4, 5, 7 and 9, and a phrase said three times that lands on the first count. Whoever learns both dances learns rhythm once and the hand twice.
# In Class
When someone says *Rupak*, ask which one. Count it aloud together before the first step.
> A tala is known by its angas, a taal by its theka. The same name proves nothing.
`, [TALA, GARLAND]);

C('chapu', 'The Chapu Talas', 'चापु ताल', 'Two quick talas that do not belong to the seven.', `
**Chapu** talas come from folk music. They are fast, uneven and full of life. The hand claps and does not count fingers.
| Tala | Counts | Grouped | Claps |
| **Misra Chapu** | 7 | 3 + 4 | 1, 4, 6 |
| **Khanda Chapu** | 5 | 2 + 3 | 1, 3, 4 |
# More Than One Way
Many musicians show the first group of Misra Chapu with the **palm up**, once or twice, and clap on 4 and 6. Some clap Khanda Chapu only on 1 and 3. All of these are in use. Learn the way of your guru.
# Where You Meet Them
- **Shabdam:** Misra Chapu, by tradition
- **Alarippu:** Misra Chapu in Madhyama Pratham
- many padams and keertanams
# Speak Them
Misra Chapu: *Ta ki ta Ta ka di mi*. Khanda Chapu: *Ta ka Ta ki ta*. Hear both: [Misra Chapu](taal.html#bn-misra-chapu), [Khanda Chapu](taal.html#bn-khanda-chapu).
> Misra is 3 + 4, Khanda is 2 + 3.
`, [TALA, ['Tala in Carnatic music, CompMusic', 'https://compmusic.upf.edu/examples-taala-carnatic'], GARLAND]);

C('dasha-prana', 'The Ten Pranas of Tala', 'ताल दशप्राण', 'What makes a tala live.', `
The old theory names **ten life breaths** of tala.
| Prana | Meaning | In simple words |
| **Kala** | time | the measure of time itself |
| **Marga** | path | how the counts are laid out, how many to a movement |
| **Kriya** | action | clap, count and wave, with or without sound |
| **Anga** | limb | anudrutam, drutam, laghu and longer ones |
| **Graha** | the start | where the song begins in the tala |
| **Jati** | kind | 3, 4, 5, 7, 9 |
| **Kalā** | division | how finely each count is divided |
| **Laya** | tempo | slow, middle, fast |
| **Yati** | shape | how the phrases grow or shrink |
| **Prastara** | spreading | all the ways to break a tala into parts |
# Six Angas
| Anga | Counts |
| Anudrutam | 1 |
| Drutam | 2 |
| Laghu | 4, or as the jati says |
| Guru | 8 |
| Plutam | 12 |
| Kakapadam | 16 |
Only the first three are used in the seven talas.
# Graha
- **Sama:** song and tala begin together.
- **Atita:** the song begins before the first count.
- **Anagata:** the song begins after the first count.
# Yati
- **Sama:** all phrases are equal.
- **Gopuccha**, the cow's tail: they get shorter.
- **Srotovaha**, the river: they get longer.
- **Mridanga:** narrow, wide, narrow.
- **Damaru:** wide, narrow, wide.
- **Vishama:** no order.
# Margi and Desi
**Margi** is the old, strict tradition of the texts. **Desi** is what grew in the regions and pleased the people. The talas we dance today are desi.
> Kala, marga, kriya, anga, graha, jati, kala, laya, yati, prastara.
`, [TALA]);

C('notation', 'Writing Tala and Adavus', 'तालांकन', 'How to put an item on paper.', `
In the higher levels you write what you dance. The system is easy once the signs sit.
# The Signs
| Sign | Meaning |
| **I4** | laghu with four counts |
| **O** | drutam |
| **U** | anudrutam |
| one upright line | end of an anga |
| two upright lines | end of the avartana |
| **,** | a rest of one syllable |
| **;** | a rest of two syllables |
# Adi Tala, First Speed
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Ta | ka | di | mi | Ta | ka | ju | nu |
| clap | little | ring | middle | clap | wave | clap | wave |
The angas are **I4 O O**. In the second speed two syllables stand under each count, joined by a line above or below them.
# How to Write a Tisra Alarippu
- Head: name of the item, tala, jati, speed.
- A line for each avartana, with its number.
- Under the syllables write what the body does, in a few words: *eyes right, left; neck; araimandi*.
- Mark a passage that is danced three times with **× 3**.
# How to Write a Jatiswaram
- Head: raga, tala, composer.
- First the swaras of the pallavi under the counts.
- Then each **korvai**: the adavus in order, how often, on which side.
- At the end the tirmanam with its syllables.
# Good Habits
Write with a ruler. Keep one count in one column. Check that each line has the right number of counts before you add the words.
# Try It
Write [Rupaka tala](taal.html#bn-rupaka) in the first and in the second speed. Then compare with the practice page.
> Head, angas, counts, syllables, movement.
`, [TALA]);

C('compare', 'Carnatic and Hindustani Rhythm', 'कर्नाटक और हिन्दुस्तानी', 'Two languages for the same heartbeat.', `
Visharad asks you to compare. Do not say which is better. Show how each one thinks.
| Point | Carnatic | Hindustani |
| A cycle is known by | its **angas** | its **theka** |
| Hand | clap, finger counts, wave | tali and khali |
| Syllables | sollukattu: *ta ka di mi* | bols: *dha dhin dhin dha* |
| Drum for dance | mridangam | tabla, pakhawaj |
| Groups | five jatis | layakari in the taal |
| Change inside a count | gati or nadai | tigun, chaugun, aad and others |
| Ending | tirmanam, korvai | tihai |
| Begin off the first count | atita and anagata eduppu | atit and anagat |
| Mnemonic speech in dance | sollukattu by the nattuvanar | padhant by the dancer |
# Eight Beats and Sixteen
**Adi tala** has 8 counts: I4 O O. **Teentaal** has 16 matras: 4 + 4 + 4 + 4. Both feel square, but the hand draws something else.
# What They Share
Both keep a cycle that returns to its first count. Both love a phrase that comes three times and lands there. Both go back to the same old books.
> Angas and sollus in the south, theka and bols in the north.
`, [TALA]);

// ---------- 5 ----------
S('bn-katha', 'syllabus', 'Stories, Theatre and Stage', 'कथा और रंगमंच', 'The stories of the gods, folk dance and dance theatre, karanas, ballet, the stage and the essays of the higher examinations.', 'banner-festival', true);

C('gods', 'Stories of the Gods for the Dancer', 'देवकथा', 'Ganesha, Krishna, Shiva, Devi and Rama, each with a scene to dance.', `
A dancer needs three things of a story: **what happens**, **which moment** to show, and **which feeling** holds it.
~slides Five gods, five scenes
@ ganesha | Ganesha | गणेश | the one who removes obstacles | vighnas
Shiva and Parvati offer a fruit to the son who first goes round the world. Murugan flies off on his peacock. Ganesha walks once round his parents: they are his world. **Show:** the heavy walk, the clever smile. **Rasa:** hasya and wonder.
@ krishna | Krishna | कृष्ण | the child of Gokula | vachika-yashoda
Yashoda thinks he has eaten earth. He opens his mouth, and she sees the whole universe in it. **Show:** the scolding, then the mother who forgets to breathe. **Rasa:** adbhuta, with vatsalya.
@ shiva | Shiva | शिव | the lord of dance | tandava-ananda
Ganga falls from heaven, so strong that she would break the earth. Shiva catches her in his hair and lets her run out gently. **Show:** the fall, the still god, the single stream. **Rasa:** vira and shanta.
@ devi | Devi | देवी | the goddess | tandava-kalika
The buffalo demon Mahisha cannot be killed by any man. The gods give their light and their weapons, and Durga rises from them on her lion. **Show:** the weapons in her many hands, the fight, the trident. **Rasa:** raudra and vira.
@ rama | Rama | राम | the prince of Ayodhya | aharya-forest
Jatayu, the old vulture, tries to stop Ravana, who is carrying Sita away. His wings are cut off. Dying, he tells Rama which way they went, and Rama gives him the last rites of a father. **Show:** the wings, the fall, Rama's lap. **Rasa:** vira, then karuna.
~end
# Reading Nataraja
| What you see | Meaning |
| Drum in one hand | creation |
| Fire in another | the end of all things |
| Open palm | do not fear |
| Hand pointing to the raised foot | grace, refuge |
| Dwarf under the foot | ignorance |
| Ring of flames | the world that never stands still |
The seven tandavas are told on the page [Tandava](#foundations--tandava).
# How to Tell a Story in Three Avartanas
First the place and the person. Then the moment in which everything turns. Then the face afterwards.
> Do not show the whole story. Show the turn.
`, [['Nataraja, Wikipedia', 'https://en.wikipedia.org/wiki/Nataraja']]);

C('folk', 'Folk, Classical and Bollywood', 'लोक, शास्त्रीय और फ़िल्मी नृत्य', 'Eight folk dances for the examination, and three worlds compared.', `
Madhyama Purna names eight folk dances. Learn region, dancers, dress and one special thing.
| Dance | Region | Who and when | Look for |
| **Santhal** | Jharkhand, West Bengal, Odisha | men drum, women dance in a line with linked arms, at festivals | drums *madal* and *tamak*, flowers in the hair |
| **Lambadi** | Telangana, Andhra Pradesh | women of the Banjara people | mirrors, coins, heavy bangles |
| **Garba** | Gujarat | in a circle round a lamp at Navratri | claps, swirling skirts |
| **Bhangra** | Punjab | men at the harvest, Baisakhi | the dhol, shoulders, high steps |
| **Lavani** | Maharashtra | women, to the dholki | nine-yard sari, wit |
| **Kummi** | Tamil Nadu, Kerala | women in a circle | only claps and song, no instrument |
| **Bihu** | Assam | young people in spring | quick hands and hips, dhol and pepa |
| **Korathi** | Tamil Nadu | the fortune-teller of the hills | basket, stick, reading the palm |
The Korathi also lives in the **Kuravanji** dance dramas, where she foretells the heroine's happiness.
# Three Worlds Compared
| | Folk | Classical | Bollywood |
| Learned | by joining in | from a guru, for years | from a choreographer, for one film |
| Rules | custom | shastra and tradition | whatever works for the camera |
| Purpose | shared joy | rasa | entertainment |
| Music | songs of the region | Carnatic or Hindustani | film songs of every kind |
| Dress | of the region | of the style | of the scene |
| Dancers | everyone | one or a trained group | a star with many dancers |
# Be Fair
Folk dance is not simple, and film dance is not worthless. Many film dancers were trained in Bharatanatyam, such as **Vyjayanthimala** and **Kamala**.
> Region, people, dress, one special thing.
`, [['List of Indian folk dances, Wikipedia', 'https://en.wikipedia.org/wiki/List_of_Indian_folk_dances']]);

C('theatre', 'Bhagavata Mela, Kudiyattam, Yakshagana', 'नृत्य नाट्य परम्परा', 'Three theatres of the south in which drama is danced.', `
~slides Three traditions
@ bhagavata-mela | Bhagavata Mela | भागवत मेला | Tamil Nadu, near Thanjavur | theatre-built
Danced plays in **Telugu**, performed by men of Brahmin families, above all in the village **Melattur**. The poet **Melattur Venkatarama Sastri** wrote the best known, on Prahlada and the man-lion. They are given at the festival of **Narasimha Jayanti**, through the night, as an act of worship.
@ kudiyattam | Kudiyattam | कूडियाट्टम | Kerala | vachika-hanuman
The oldest living **Sanskrit theatre**. The men are Chakyars, and Nangiars play the women. The great drum **mizhavu** leads. One act may take many nights, and one verse an hour. It was played in temple theatres, the **koothambalam**. UNESCO honoured it in 2001.
@ yakshagana | Yakshagana | यक्षगान | coastal Karnataka | aharya-ravana
Open-air theatre through the night, with stories from the epics. The singer is the **bhagavata**. The actors speak freely, dance to **chande** and **maddale**, and wear huge headgear and bright make-up.
~end
# Compared
| | Bhagavata Mela | Kudiyattam | Yakshagana |
| Language | Telugu | Sanskrit, with Malayalam | Kannada |
| Place | in front of the temple | temple theatre | open field |
| Drum | mridangam | mizhavu | chande, maddale |
| Mood | devotion | slow, deep abhinaya | power and speech |
# What They Share With Bharatanatyam
Abhinaya of all four kinds, hastas, stories from the epics and the thought that a play is an offering.
> Melattur dances Telugu plays, Kerala keeps Sanskrit alive, Karnataka plays all night.
`, [['Kutiyattam, UNESCO', 'https://ich.unesco.org/en/RL/kutiyattam-sanskrit-theatre-00010'], ['Bhagavata Mela, Wikipedia', 'https://en.wikipedia.org/wiki/Bhagavata_Mela'], ['Yakshagana, Wikipedia', 'https://en.wikipedia.org/wiki/Yakshagana']]);

C('karana', 'Karana and Angahara', 'करण और अंगहार', 'The dance units of the Natyashastra.', `
The fourth chapter of the *Natyashastra* describes **108 karanas**. A **karana** is hands and feet moving together, in the words of the text the joined movement of hand and foot.
# From Small to Large
| Unit | Made of |
| **Karana** | a stance, a leg movement and a hand movement |
| **Matrika** | two karanas |
| **Angahara** | six to nine karanas |
There are **32 angaharas**. The text says that Shiva danced them and had **Tandu** teach them to Bharata.
# In Stone
The gateways of the **Nataraja temple at Chidambaram** show the karanas with their verses. In the great temple of **Thanjavur** 81 of them were carved, and the last stones stayed empty. A sculpture shows one moment, but a karana is a **movement**. **Padma Subrahmanyam** worked out how the moments could be joined.
# Karana and Adavu
| | Karana | Adavu |
| Source | Natyashastra | living tradition of the south |
| Number | 108 | differs from bani to bani |
| Shape | free, with raised legs and bends | half sitting, straight lines |
| Today | in the work of some dancers | in every class |
> Hand and foot together make a karana, and several make an angahara.
`, [['Karanas in Bharata Natyam and Natyashastra, Wikipedia', 'https://en.wikipedia.org/wiki/Karana_dance']]);

C('ballet', 'Western Ballet', 'पाश्चात्य बैले', 'Another classical dance, and what we can learn from comparing.', `
**Ballet** began at the courts of Italy in the 15th and 16th centuries and grew up in **France**. King **Louis XIV** danced himself and founded an academy of dance in **1661**. In the 19th century **Russia** gave the world *Swan Lake*, *The Sleeping Beauty* and *The Nutcracker*, with music by **Tchaikovsky**.
# Compared With Bharatanatyam
| | Ballet | Bharatanatyam |
| Direction | up, away from the earth | down, into the earth |
| Legs | stretched, turned out | bent, turned out |
| Feet | on the tips of the toes, silent | flat, sounding |
| Hands | one soft line of the arm | a language of hastas |
| Face | quiet | tells the story |
| Dancers | a company | by tradition one |
| Music | orchestra, follows a score | live, answers the dancer |
# What They Share
Both turn the legs out. Both have a basic training that is repeated every day. Both have names for each step. Both tell old stories.
# A Meeting
The Russian ballerina **Anna Pavlova** came to India in the 1920s. She worked with **Uday Shankar**, and she encouraged the young **Rukmini Devi** to look to the art of her own country.
# Modern Dance
**Isadora Duncan** took off the shoes, and **Martha Graham** built a new technique from the breath. In India **Uday Shankar** made a free stage dance, and **Chandralekha** joined Bharatanatyam with yoga and martial arts. More is in [Modern Dance](#bn-katha--aadhunik-nritya).
> Ballet flies, Bharatanatyam roots itself, and both turn the legs out.
`, [['Ballet, Wikipedia', 'https://en.wikipedia.org/wiki/Ballet']]);

// ---------- chapters of the other dance that serve here as well, with their own lines about Bharatanatyam ----------
const BORROW = {katha:'dashavatar-katha mahakavya puranic-dance hasta-tulana', vichar:'loknritya aadhunik-nritya manch-takneek guru-shishya nartak-gun-dosh'};
const AT = {}; for (const s in BORROW) for (const c of BORROW[s].split(' ')) { AT[`${s}--${c}`] = `bn-katha--${c}`; HUB.list.at(-1).chapters.push({...HUB.list.find(x => x.id === s).chapters.find(x => x.id === c)}); }

// ---------- the shared sections speak about Bharatanatyam here ----------
// chapter: [a line that begins like this, the line that stands in its place]. Whatever else is about Kathak alone is left out by clean()
const SWAP = {
'first-performance':[['The stage is a protected place', 'The stage is a protected place. A performer enters it with care, asks for a blessing, and respects the people who watch. The **pushpanjali** and the **namaskriya** still do this work.']],
tandava:[['Its rasas are', 'Its rasas are **vira**, **raudra** and **adbhuta**. In Bharatanatyam you meet it in the strong jatis of a Varnam and in songs on Nataraja.']],
lasya:[['In Kathak', 'In Bharatanatyam you find it in the padams and javalis, and in the soft bends of a Tillana.']],
'tandava-vs-lasya':[['| Drum', ''], ['| In Kathak', '| In Bharatanatyam | jatis, songs on Shiva | padam, javali |'], ['Shiva is also', 'Shiva is also shown as **Ardhanarishvara**, one half himself and one half Parvati. It is the best picture of this chapter. Tandava is not for men only and lasya is not for women only. In one Varnam the same dancer moves from a thundering jati to a quiet line of love within a minute.']],
'natyashastra':[['Kathak is not named', 'Bharatanatyam is not named in it. The dance took its present form much later, but its theory of expression comes from here.']],
'abhinaya-darpana':[['- Kathak dancers', '- In Bharatanatyam it is the book of daily use: its hastas, head, neck and eye movements are learned with their verses.']],
'dimensions-introduction':[['Watch a whole', 'Watch a whole margam and you see different things. Alarippu plays only with rhythm. In a Padam a song is explained with the hands and face. In a dance drama a scene is acted from beginning to end. The old books have a word for each: **nritta**, **nritya** and **natya**.'], ['| In Kathak', '| In Bharatanatyam | Alarippu, Jatiswaram, Tillana | Shabdam, Padam, Varnam | Dance drama, Kuravanji |'], ['The three are', 'The three are rarely alone for long. A Varnam goes from nritta to nritya and back many times. A sanchari comes close to natya, since one dancer plays every person in the scene.']],
nritta:[['Kathak gives', 'Bharatanatyam builds its nritta from **adavus**. Joined together they become a korvai, and a tirmanam closes it. The chapter [Jati, Korvai and Tirmanam](#bn-adavu--korvai) shows how.']],
nritya:[['Begin with one', 'Begin with one short line, such as Krishna stopping Radha on the path to the river. Show it with the hands. Show it again with the eyes only. The items that live from nritya are in the section [The Margam](#bn-margam).']],
natya:[['A Kathak dancer', 'A Bharatanatyam dancer often plays a whole drama alone. With a turn of the body Radha becomes Krishna, and with another she is back. Change your height, your walk and your eyes, and the audience will always know who is there.']],
'abhinaya-theory':[['| Kind |', '| Kind | Works through | You see or hear | In Bharatanatyam |'], ['| Angika', '| Angika | The body | Hands, head, eyes, walk | Hastas, adavus, postures |'], ['| Vachika', '| Vachika | The voice | Words, song, tone | The song and the spoken jatis |'], ['| Aharya', '| Aharya | What is worn | Costume, ornaments, set | Pleated costume, temple jewellery, salangai |'], ['| Sattvika', '| Sattvika | The inner state | Tears, trembling, stillness | The truth in a padam |']],
'vachika-abhinaya':[['Kathak keeps', 'In Bharatanatyam the **singer** and the **nattuvanar** lend the dancer their voices. The dancer moves the lips a little with the words, and some great dancers, like Balasaraswati, sang themselves.']],
'aharya-abhinaya':[['# Aharya in Kathak', '# Aharya in Bharatanatyam'], ['Kathak is sparing', 'Bharatanatyam hardly uses props. A flute, a veil or a bow is drawn in the air with the hands. The costume, the jewellery and the ankle bells are described in [Costume and Jewellery](#bn-natya--aharya).']],
'greeva-bheda':[['**Greeva**', '**Greeva** is the neck. Its small sliding movement wakes the body in **Alarippu** and gives charm to a Tillana.']],
'shiro-bheda':[['Sit or stand', 'Sit or stand tall and keep the shoulders quite still. Do each movement slowly eight times, then in one avartana of Adi tala. Only the head moves.']],
'sthanaka-bheda':[['> Kathak lives', '> Learn the names with the stances, and hold each one without moving.']],
'mandala-bheda':[['# In Kathak', '# In Bharatanatyam'], ['Alidha and', '**Ayata** is close to **araimandi**, the stance of almost every adavu. Alidha and Pratyalidha appear whenever a dancer draws a bow, in a Rama story or in a song on Shiva who burns the three cities. The names araimandi and muzhumandi are explained in [Araimandi and the Stances](#bn-adavu--araimandi).']],
'bhramari-bheda':[['**Bhramari**', '**Bhramari** comes from *bhramara*, the bee that circles a flower. The old book lists seven kinds of turn.'], ['- Count five', '- Practise the turn on a count, and finish on the beat.']],
'chari-bheda':[['# In Kathak', '# In Bharatanatyam'], ['**Kuttana**', '**Kuttana**, the strike of the foot, is close to our Tatta adavu. **Sarana**, gliding, is what you see in the Sarikkal adavu.']],
'utplavana-bheda':[['> Kathak uses', '> Leaps come in the Kuditta Metta adavus and in bright korvais. Land softly.']],
'gati-bheda':[['# Gati and Gat', '# Gati on the Stage'], ['The Kathak word', 'In a Varnam or a Padam the **walk** tells who comes: the elephant, the peacock, the hero, the nayika with a water pot. In tala the word **gati** has another meaning, the number of syllables in one count.']],
dharmi:[['**In Kathak:** much', '**In Bharatanatyam:** many moments of a padam. The scolding mother and the stubborn child look like people we know.'], ['**In Kathak:** hastak', '**In Bharatanatyam:** hastas, adavus, and one dancer who plays every role.']],
vritti:[['**In Kathak:** padhant', '**In Bharatanatyam:** the song and the spoken jatis.'], ['**In Kathak:** Rama', '**On the stage:** Rama, or Krishna as the teacher of Arjuna, a calm and upright vira.'], ['**In Kathak:** parans', '**On the stage:** strong jatis, tandava, Durga against the demon.'], ['**In Kathak:** thaat', '**In Bharatanatyam:** padam, javali and the soft side of a Tillana. It is the home of lasya.']],
'nayikas-in-art':[['- **Kathak** brings', '- **Bharatanatyam** brings her to life in varnams, padams and javalis.']],
'nayika-introduction':[['~pic nayika-union', '~pic nayika-union | Radha and Krishna, the nayika and nayaka of countless songs.']],
bharatanatyam:[['A **bani** is', 'A **bani** is a school of style. More about each is in [The Banis](#bn-natya--banis).']],
kathak:[['A **gharana**', 'A **gharana** is a family of style, handed from guru to student.']],
'dashavatar-katha':[['**To show:** the flute', '**To show:** the flute, the peacock feather, tribhanga. More dances are about him than about any other avatar.'], ['Tell the story', 'Tell the story of Vamana in one slow avartana of Adi tala. The boy takes two counts, each step takes two counts, and on the next sam Bali bows his head.']],
mahakavya:[['The first Kathaks', 'Most songs of the margam take their stories from a small number of great books. Each of these four works gives the dancer something different.'], ['Do not dance', 'Do not dance the whole book. Choose **one moment** in which something changes: the arrow leaves the bow, the sari does not end, the flute falls silent. That is what a sanchari is made of.']],
'hasta-tulana':[['# In Kathak', '# In Bharatanatyam'], ['Kathak never', 'Bharatanatyam uses the hastas of the **Abhinaya Darpana** for names, verses and viniyoga. The **hasta prachara** of the Natyashastra, the direction of the palm, is asked in the oral examination: palm up, palm down and palm to the side.']],
loknritya:[['Classical dance grew', 'Classical dance grew out of the same soil. **Kummi** and **Kolattam** of the Tamil country live on in dance dramas, and a dancer who has danced garba knows what it means to keep tala together.']],
'aadhunik-nritya':[['# In Kathak', '# In Bharatanatyam'], ['Modern work', '**Chandralekha** (1928 to 2006) joined Bharatanatyam with yoga and the martial art kalaripayattu. Others keep the adavus and the tala and change the theme, the group and the space.'], ['Take one tukda', 'Take one korvai. Dance it as if you were in a crowded train. What did you change, and is it still Bharatanatyam?']],
'guru-shishya':[['**Parampara** is', '**Parampara** is an unbroken chain. In the **guru-shishya parampara** the guru gives the pupil not only steps but a way to live with the art. For centuries nobody wrote the adavus down. Everything we have came through this chain.'], ['- **It gives a style', '- **It gives a style.** That is how a **bani** is made.'], ['- Come on time', '- Come on time, prepared, and with the ankle bells in order.'], ['- Speak with', '- Speak with respect of other gurus and banis.']],
'manch-takneek':[['Kathak was once', 'The dance was once seen in a temple hall, close to the audience and by lamp light. Now a dancer stands in a theatre with a thousand seats. **Stage technique** brings the eyes and the feet to the last row.'], ['- **Floor', '- **Floor microphones** pick up the feet and the ankle bells.'], ['- Each musician', '- Each musician has a microphone, and the nattuvanar has one for the voice and one for the cymbals.'], ['- The **mixer**', '- The **mixer** balances everything. If the drum is too loud, the feet are lost.'], ['@ prakash', '@ prakash | Lights | प्रकाश योजना | to lead the eye and give a mood | temple-audience'], ['| dance can be', '| dance can be recorded and sent out live | recorded music kills the talk with the drum |'], ['- Do a **sound', '- Do a **sound check** with adavus in three speeds.'], ['- Try the **floor**', '- Try the **floor** with the ankle bells on.']],
'nartak-gun-dosh':[['# Gunas for', '# Gunas for a Bharatanatyam Dancer'], ['- clear **tatkar**', '- clear **adavus** and clear **sollukattu**'], ['- knowledge of', '- knowledge of tala, song, story and theory'], ['The old books', 'The old books also judge a dancer\'s height, weight, eyes and hair, and call some bodies unfit. That was the taste of courts long ago. You may quote it as history. **The dance today is for every body.** What counts can be learned: laya, line, bhava and work.'], ['Begin with', 'Begin with the ten qualities of the Abhinaya Darpana. Add what Bharatanatyam needs. Then name the faults and, for each one, **how to cure it**. Close with one sentence of your own about what you are working on.'], ['| losing laya', '| losing laya | adavus with a metronome, slowly |']],
};
const K = /\bkathak(s|'s|ars?)?\b|\btatkar|\bchakkar|\bthumri|\bgat\b|\bkavitt|\btukr?[da]|\bparans?\b|\bthaat|\bpadhant|\bkhaa?li\b|\bteentaal|\btabla|\bpakhawaj|\bgharana|\bhastak|\bghazal/i;
const WORDS = [[/\bghungroo\b/g, 'ankle bells'], [/\bGhungroo\b/g, 'Ankle bells'], [/\btaals\b/g, 'talas'], [/\btaal\b/g, 'tala'], [/\bTaal\b/g, 'Tala'], [/\bavartan\b/g, 'avartana']];
const word = t => WORDS.reduce((s, [a, b]) => s.replace(a, b), t);
const bare = t => t.replace(/<[^>]+>/g, ''), keep = t => t.split(/(?<=[.!?](?:<\/\w+>)?)\s+/).filter(x => !K.test(bare(x))).join(' ');
const LINK = t => t.replace(/#((?:katha|vichar)--[\w-]+)/g, (m, a) => { const [s, c, ...x] = a.split('--'), to = AT[`${s}--${c}`]; return to ? '#' + [to, ...x].join('--') : m; });
// our own form of text, a block on each line
function lines(c) {
  const swap = SWAP[c.id] || [], out = []; let skip = false;
  for (const l of c.text.split('\n')) {
    const s = swap.find(x => l.startsWith(x[0])); if (s) { skip = false; if (s[1]) out.push(s[1]); continue; }
    if (/^#+ /.test(l)) { skip = K.test(l); if (skip) continue; }
    if (skip) continue;
    if (/^~photo (\w+)/.test(l) && /kathak/i.test(PICTURES[l.match(/^~photo (\w+)/)[1]]?.[1] || '') || /^~pic kathak-spin/.test(l)) continue;
    if (/^(~|@)/.test(l) || !K.test(l)) { out.push(l); continue; }
    if (/^(- |\||\*\*(In|Scenes for) Kathak)/.test(l)) { if (/^\*\*Scenes for Kathak/.test(l)) out.push(l.replace('Scenes for Kathak', 'Scenes for the dancer')); continue; }
    const k = keep(l); if (k.trim()) out.push(k);
  }
  return word(LINK(out.join('\n')));
}
// a piece of HTML, or a plain sentence
function html(t) {
  if (t === 'In Kathak') return 'On the stage'; if (/^In Kathak: /.test(t)) t = t[11].toUpperCase() + t.slice(12);
  if (!K.test(t)) return word(t); if (!/</.test(t)) return word(keep(t));
  t = t.replace(/<h2>[^<]*<\/h2>\s*(?=(<(p|ul|table|dl|figure)\b[\s\S]*?<\/\2>))/g, m => K.test(m) ? '\u0001' : m).replace(/\u0001<(p|ul|table|dl)\b[\s\S]*?<\/\1>/g, '').replace(/\u0001/g, '');
  t = t.replace(/<table>[\s\S]*?<\/table>/g, m => K.test(bare(m.match(/<thead>[\s\S]*?<\/thead>/)?.[0] || '')) ? '' : m).replace(/<tr>(?:(?!<\/tr>)[\s\S])*<\/tr>/g, m => K.test(bare(m)) ? '' : m).replace(/<li>(?:(?!<\/li>|<li>)[\s\S])*<\/li>/g, m => K.test(bare(m)) ? '' : m);
  t = t.replace(/\[\[(\w+)\|(.*?)\]\]/g, (m, k, x) => K.test(x) || /kathak/i.test(PICTURES[k]?.[1] || '') ? '' : m);
  return word(t.replace(/(<(p|dd)>)((?:(?!<\/\2>)[\s\S])*)<\/\2>/g, (m, a, b, x) => { if (!K.test(bare(x))) return m; const k = keep(x); return bare(k).trim() ? `${a}${k}</${b}>` : ''; }));
}
const deep = (o, seen = new Set()) => { if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o); for (const k in o) if (typeof o[k] === 'string') { if (/[ A-Z]/.test(o[k]) && !/^(key|kind|group)$/.test(k)) o[k] = html(o[k]); } else deep(o[k], seen); };
deep(STEPS); deep(SYLLABUS); deep(MORE);
// the long lessons of the shared chapters: whole sentences about Kathak are left out
for (const k in READING) { let skip = false; READING[k] = word(READING[k].split('\n').filter(l => { if (/^#/.test(l)) skip = K.test(l); return !skip; }).map(l => !K.test(l) ? l : /^(\||- )/.test(l) ? '' : keep(l)).filter((l, i, a) => l || a[i - 1]).join('\n')); }
const SHARED = 'foundations texts dances dimensions abhinaya mudras anga rasa nayika bn-katha'.split(' '), OWN = new Set('gods folk theatre karana ballet'.split(' '));
for (const s of HUB.list) if (SHARED.includes(s.id)) for (const c of s.chapters) if (!OWN.has(c.id)) {
  if (s.id === 'dances') { for (const [a, b] of SWAP[c.id] || []) c.text = c.text.split('\n').map(l => l.startsWith(a) ? b : l).join('\n'); if (c.id === 'kathak') { c.line = 'The storyteller\'s dance of North India.'; c.text = c.text.replace(/\[([^\]]+)\]\(#kathak\)/g, '$1'); } continue; }
  c.text = lines(c); if (K.test(c.line)) c.line = c.line.replace(/Kathak's/g, 'our').replace(/Kathak/g, 'the dance'); c.line = word(c.line);
}
// scenes and films that show a Kathak dancer do not belong here
for (const k of 'what-makes-kathak lucknow jaipur banaras padhant laya order history story-pieces three-dimensions gods deities tandava-lasya'.split(' ')) delete CLIPS[k];
for (const s of LIBRARY) for (const c of s.chapters) c.videos = [];

// ---------- the first page ----------
BHARATA.hero = () => '<img src="img/dance-bharatanatyam.webp" alt="A Bharatanatyam dancer in the half-sitting stance"><small>Made with AI for this site. Not a real person.</small>';

// ---------- a tala on paper ----------
{
const how = b => b.g === 'clap' ? 'clap' : b.g === 'wave' ? 'wave' : b.g === 'rest' ? '' : {pinky:'little', ring:'ring', middle:'middle', index:'index', thumb:'thumb'}[b.g];
const facts = t => `<p><b>Angas:</b> ${t.sign}. <b>Counts:</b> ${t.vib.map(v => v.length).join(' + ')}${t.vib.length > 1 ? ' = ' + t.n : ''}.${t.jatis ? ` <b>Jati:</b> ${BHARATA.JATI[t.jati][1]}.` : ''} <b>Claps:</b> on ${t.beats.flatMap((b, i) => b.g === 'clap' ? [i + 1] : []).join(', ')}.</p>`;
const rows = (t, n) => { const bar = i => i && t.beats[i].v !== t.beats[i - 1].v ? ' class="bar"' : '', at = k => t.beats[k % t.n].bol, row = f => `<tr>${t.beats.map(f).join('')}</tr>`, cell = (i, l) => { const x = Array.from({length:n}, (_, k) => at(i * n + k)[l]).join(' '); return n > 1 ? `<span class="arc">${x}</span>` : x; };
  return `<div class="wide"><table class="likhit"><tbody>${row((_, i) => `<th${bar(i)}>${i + 1}</th>`)}${row((_, i) => `<td${bar(i)}>${cell(i, 0)}</td>`)}${row((_, i) => `<td${bar(i)} lang="hi">${cell(i, 1)}</td>`)}${row((b, i) => `<td${bar(i)}>${how(b)}</td>`)}</tbody></table></div>`; };
Object.assign(LIKHIT, {facts, rows, one:t => facts(t) + rows(t, 1), both:t => `${facts(t)}<h3>First speed</h3>${rows(t, 1)}<h3>Second speed</h3>${rows(t, 2)}`});
}

// ---------- questions: the same form as questions.js ----------
BHARATA.questions = String.raw`
# bn-natya--name
1 | Which state is the home of Bharatanatyam? | Tamil Nadu | Kerala | Odisha | It grew in the temples and courts of the Tamil country.
1 | What does Bha stand for in the name Bharatanatyam? | Bhava | Bhakti | Bhramari | Ra is raga and ta is tala.
1 | Which music goes with Bharatanatyam? | Carnatic | Hindustani | Rabindra Sangeet | It is the classical music of the south.
2 | What was the dance called before the name Bharatanatyam spread? | Sadir | Attakatha | Natwari | Dasi attam and chinna melam were other names. | bn-natya--history
2 | When did the name Bharatanatyam come into general use? | In the 1930s | In the 1830s | In the 1980s | It took the place of sadir in the years of revival.
1 | By tradition Bharatanatyam is a solo dance. | True | False | | Groups and dance dramas came in the 20th century.
# bn-natya--devadasi
1 | What does the word devadasi mean? | Servant of god | Daughter of a king | Teacher of dance | Deva is god and dasi is a servant.
2 | What was the ceremony called that tied a devadasi to the temple? | Pottukattu | Arangetram | Salangai puja | Arangetram is the first full recital of a pupil.
2 | Who conducted the dance and taught it in these families? | The nattuvanar | The bhagavata | The sutradhara | He led with cymbals and spoken syllables. | bn-natya--music
3 | Who first proposed a law against dedication, in 1930? | Muthulakshmi Reddi | Rukmini Devi | Balasaraswati | She was a doctor and a member of the council.
3 | In which year did the Madras presidency forbid the dedication of women to temples? | 1947 | 1936 | 1910 | The law came after long work by reformers.
3 | Which king brought about four hundred women to serve the temple of Thanjavur? | Rajaraja Chola | Serfoji II | Swati Thirunal | An inscription of the early 11th century names them.
# bn-natya--history
1 | Who founded Kalakshetra? | Rukmini Devi Arundale | Balasaraswati | Kamala Laxman | She founded it in 1936. | bn-natya--pioneers
2 | In which Tamil epic do we meet the dancer Madhavi? | Silappatikaram | Kamba Ramayanam | Periya Puranam | It describes her training in dance.
2 | Which movement attacked the dance of the devadasis? | The anti-nautch movement | The bhakti movement | The non-cooperation movement | It emptied the stages around 1900.
2 | Which institution in Madras invited hereditary dancers in the years of revival? | The Music Academy | The Sangeet Natak Akademi | The Kerala Kalamandalam | E. Krishna Iyer worked for it.
3 | Where did the musicians stand in the days of sadir? | Behind the dancer, and they followed the dancer | In a pit before the stage | In another room | Today they sit at the side of the stage.
# bn-natya--quartet
1 | How many brothers were the Thanjavur Quartet? | Four | Three | Five | Chinnayya, Ponnayya, Sivanandam and Vadivelu.
1 | Which of these was one of the Quartet? | Vadivelu | Kshetrayya | Kandappa Pillai | Kshetrayya lived two centuries earlier.
2 | What did the Quartet give to the recital? | The order of the margam | The pleated costume | The name Bharatanatyam | They also composed jatiswarams, varnams and tillanas. | bn-margam--margam
3 | Which brother went to the court of Swati Thirunal and helped to bring the violin into Carnatic music? | Vadivelu | Chinnayya | Sivanandam | Swati Thirunal ruled Travancore.
3 | With which composer did the Quartet study? | Muthuswami Dikshitar | Purandaradasa | Papanasam Sivan | He was one of the trinity of Carnatic music.
# bn-natya--pioneers
1 | For what was Balasaraswati known above all? | Abhinaya | Ballet | Film music | She often sang while she danced.
2 | Who was the guru of Balasaraswati? | Kandappa Pillai | Ramaiah Pillai | Kittappa Pillai | He came from the family line of the Quartet.
2 | Which dancer became known through films as Baby Kamala? | Kamala Laxman | Yamini Krishnamurthy | Alarmel Valli | Her guru was Vazhuvoor Ramaiah Pillai.
2 | Who was the lawyer who fought for the dance and danced it himself? | E. Krishna Iyer | G. S. Arundale | V. P. Dhananjayan | He worked with the Music Academy.
3 | Who rebuilt the movement of the 108 karanas from text and sculpture? | Padma Subrahmanyam | Rukmini Devi | Mrinalini Sarabhai | She is a dancer and a scholar. | bn-katha--karana
2 | Rukmini Devi danced in public in 1935, a year before she founded Kalakshetra. | True | False | | Kalakshetra followed in 1936.
# bn-natya--banis
1 | What is a bani? | A school of style | A kind of drum | A stage lamp | It is handed from guru to pupil.
2 | Which bani is known for soft lines, leaps and sculpture-like poses? | Vazhuvoor | Pandanallur | Kalakshetra | Its guru was Ramaiah Pillai.
2 | Which bani is linked with Meenakshi Sundaram Pillai? | Pandanallur | Mysore | Vazhuvoor | It has deep araimandi and clean lines.
2 | Jatti Thayamma and Venkatalakshamma belong to which bani? | Mysore | Thanjavur | Kalakshetra | It is known for rich abhinaya.
3 | Out of which bani did the Kalakshetra style grow? | Pandanallur | Mysore | Vazhuvoor | Rukmini Devi learned from Meenakshi Sundaram Pillai.
# bn-natya--music
1 | Which drum accompanies Bharatanatyam? | Mridangam | Tabla | Pakhawaj | It is a drum with two heads.
1 | What does the nattuvanar hold in the hands? | Cymbals | A flute | A drum stick and drum | They play what the feet do.
2 | What is the tattu kazhi? | A stick and a block of wood to beat time in class | A pair of ankle bells | A kind of adavu | It gives a dry, exact sound.
2 | Which instrument holds the drone? | Tambura | Violin | Mridangam | Today it is often electronic.
# bn-natya--aharya
1 | What are the ankle bells called in Tamil? | Salangai | Oddiyanam | Vanki | Oddiyanam is the belt.
2 | Where does the dancer wear the oddiyanam? | At the waist | On the forehead | On the upper arm | It is a belt. The vanki sits on the arm.
2 | What do Suryan and Chandran show? | The sun and the moon | Rama and Sita | Day and month of birth | They sit at the two sides of the parting.
2 | From which town do many of the silks come? | Kanchipuram | Varanasi | Patola | They have a broad border.
3 | What is the rakkodi? | The round jewel at the back of the head | The chain at the ear | The nose ring | The nethi chutti lies along the parting.
# bn-natya--patra
2 | How many inner life breaths has a dancer in the Abhinaya Darpana? | Ten | Seven | Four | They run from java, quickness, to gita, song.
2 | What does patra mean? | A vessel, and so the dancer | The audience | The stage | The dancer carries rasa to the audience.
2 | With what does the dancer show the feeling, in the words of the Abhinaya Darpana? | The eyes | The feet | The throat | Throat for song, hands for meaning, eyes for feeling, feet for tala.
3 | Which quality means dancing without tiring? | Ashrama | Medha | Rekha | Medha is memory and rekha is line.
2 | What is the sabhapati? | The head of the assembly | The leading drummer | The stage curtain | He should be wise and generous.
# bn-adavu--namaskriya
1 | Whom does the dancer greet with the hands over the head? | The gods | The audience | The musicians | The guru is greeted before the forehead and the audience at the chest.
1 | Why does the dancer touch the earth? | To ask her forgiveness for stamping on her | To dry the hands | To find the centre of the stage | It opens and closes every class.
2 | Where should the knee point in the turned-out stance? | Over the toes | Straight to the front | Inward | This protects the joint.
# bn-adavu--araimandi
1 | What is the half-sitting stance called? | Araimandi | Samapada | Muzhumandi | Arai means half.
1 | What is the full sitting stance called? | Muzhumandi | Araimandi | Chauka | It is danced on the toes with wide knees.
2 | Which foot of the Natyashastra lies flat on the ground? | Sama | Udghattita | Kunchita | In Udghattita the raised heel strikes down.
2 | In Udghattita the heel is raised and struck down while the toes stay on the ground. | True | False | | Sama is the flat foot.
3 | Which mandala of the Abhinaya Darpana is close to araimandi? | Ayata | Samasuchi | Motita | Samasuchi touches the ground with toes and knees. | anga--mandala-bheda
# bn-adavu--adavu
1 | What is the smallest unit of nritta in Bharatanatyam? | Adavu | Korvai | Margam | Adavus joined together make a korvai.
1 | In how many speeds is each adavu practised? | Three | Two | Five | Each is twice as fast as the one before.
2 | How many steps fall on one count of the tala in the third speed? | Four | Three | Two | One, two and four in the three speeds. | bn-tala--words
2 | What are the spoken syllables of an adavu called? | Sollukattu | Sahitya | Swara | Sahitya are the words of a song.
# bn-adavu--first-adavus
1 | What does tattu mean? | To strike | To jump | To slide | The foot strikes the floor flat.
2 | In which adavu is the leg stretched out with the heel on the floor? | Natta | Tatta | Mandi | Nattu means to stretch out or plant.
2 | Which adavu has the syllables Tai yum tat taa? | Natta | Visharu | Tirmanam | Tirmanam has Gi na tom.
2 | What does kudittu mean? | Jumping | Turning | Sitting | The dancer jumps on the toes and strikes the heels down.
3 | Which adavu closes a phrase on Gi na tom? | Tirmanam | Metta | Natta | Tirmanam means an ending.
3 | How many groups of adavus does Prarambhik ask for? | Seven | Three | Ten | Four steps of each, in three speeds.
# bn-adavu--more-adavus
2 | In which adavu does a knee touch the ground? | Mandi | Sarikkal | Natta | It is danced in full sitting.
2 | What does the foot do in the Sarikkal adavu? | It slides | It kicks high | It stays on the heel | One foot is placed and the other slides up to it.
2 | Which adavu runs under the abhinaya in Shabdam and Varnam? | Tatti Metta | Mandi | Shikhara | Strike flat, then toe and heel.
3 | After what is the Shikhara adavu named? | A hand gesture | A village | A drum | In shikhara the thumb stands upright on a fist.
# bn-adavu--nritta-hastas
1 | What do the hands do in nritta? | They finish the line of the arm | They tell a story | They keep the tala | Words belong to abhinaya.
2 | What is Natyarambham? | The first position, with the arms stretched to the sides | The last verse of a recital | A tala of seven counts | The name means the beginning of the dance.
2 | Which hand opens like a lotus at the end of the arm? | Alapadma | Shikhara | Pataka | It is among the hands you meet first in the adavus.
3 | How many hands does the Abhinaya Darpana name for pure dance? | Thirteen | Thirty | Twenty-eight | The Natyashastra has a list of thirty. | bn-katha--hasta-tulana
# bn-adavu--korvai
1 | What is a korvai? | Adavus strung together to fill the tala | A love song | The cymbals | A tirmanam closes it.
2 | How often is the phrase of a tirmanam usually danced? | Three times | Once | Seven times | So the rhythm closes on the first count.
2 | What has the word jati as its second meaning? | A rhythmic group of 3, 4, 5, 7 or 9 | A costume | A kind of raga | It also sets the length of the laghu. | bn-tala--jati
# bn-adavu--anga-pratyanga-upanga
2 | To which group do the eyes and brows belong? | Upanga | Anga | Pratyanga | The small parts show the feeling.
2 | To which group do the shoulders and arms belong? | Pratyanga | Anga | Upanga | They join the major limbs.
1 | The head and the hands are angas. | True | False | | With chest, sides, waist and feet.
# bn-margam--margam
1 | What does margam mean? | Path | Flower | Rhythm | It is the order of the recital.
1 | Which item stands at the centre and is the longest? | Varnam | Alarippu | Tillana | Nritta and abhinaya take turns in it. | bn-margam--varnam
2 | Which item comes directly after Alarippu? | Jatiswaram | Padam | Tillana | Then follows the Shabdam.
2 | Who compared the margam with a visit to a temple? | Balasaraswati | Kamala Laxman | E. Krishna Iyer | Alarippu is the gateway.
2 | Which item has no abhinaya at all? | Jatiswaram | Shabdam | Javali | It is pure dance on sung swaras. | bn-margam--jatiswaram
# bn-margam--pushpanjali
1 | What does the dancer offer in Pushpanjali? | Flowers | Rice | A lamp | Pushpa is flower.
2 | Which instrument is Mallari music made for? | Nadaswaram | Veena | Violin | It is played when the deity is carried in procession.
3 | Which opening mixes spoken syllables with words in praise of a god? | Kautuvam | Mallari | Javali | Mallari has no words.
# bn-margam--alarippu
1 | With what is the name Alarippu usually connected? | The blossoming of a flower | A battle | A river | The body opens little by little.
2 | What moves first in Alarippu? | The eyes | The feet | The waist | Then the neck and the shoulders.
2 | Which tala carries the first Alarippu most often? | Tisra Eka | Khanda Chapu | Ata | It has three counts. | bn-tala--angas
2 | Alarippu is danced to a song with words. | False | True | | The nattuvanar speaks syllables and the mridangam plays.
# bn-margam--jatiswaram
2 | What does the singer sing in a Jatiswaram? | Swaras | A poem | The names of the adavus | There are no words and no story.
2 | What comes after the pallavi in a Jatiswaram? | Charanams | A padam | Trikala jati | Each charanam has korvais of its own.
# bn-margam--shabdam
2 | In which tala is the Shabdam by tradition? | Misra Chapu | Ata | Dhruva | It has seven counts. | bn-tala--chapu
1 | What comes into the margam for the first time in the Shabdam? | Abhinaya | Rhythm | Cymbals | Hands and face tell the words.
3 | With which word do older shabdams often end? | Salaam | Mangalam | Tillana | It is a greeting to a patron.
# bn-margam--varnam
2 | What stands at the beginning of a Varnam? | Trikala jati | Mangalam | Javali | It is a jati in three speeds.
2 | What are the sancharis? | Little scenes that the dancer paints around a line | The last korvais | The ankle bells | First the line is shown word by word.
3 | Which varnam is made for dance? | Pada varnam | Tana varnam | Raga varnam | The tana varnam is a concert piece.
3 | What is the ettugada pallavi? | The line of the second half that returns like a refrain | The first jati | The tuning of the drum | It is quicker than the first half.
2 | To whom does the nayika of a Varnam usually speak? | Her sakhi, the friend | The audience | The drummer | She sends the friend to the beloved.
# bn-margam--padam
1 | Which is slower, a Padam or a Javali? | A Padam | A Javali | Both are equally quick | The Javali is lighter and quicker.
2 | Who is the great composer of Telugu padams? | Kshetrayya | Jayadeva | Papanasam Sivan | His signature is Muvva Gopala. | bn-margam--composers
2 | What is vatsalya? | The love of a parent for a child | The anger of a hero | The fear of a demon | For example Yashoda with little Krishna.
# bn-margam--keertanam
2 | In what order do the parts of a Keertanam stand? | Pallavi, anupallavi, charanam | Charanam, pallavi, anupallavi | Anupallavi, charanam, pallavi | The pallavi comes back.
2 | Which part usually holds the signature of the composer? | Charanam | Pallavi | The first jati | The signature is called mudra.
1 | Who rides the peacock? | Murugan | Ganesha | Devi | He carries the spear.
# bn-margam--tillana
1 | Which item closes the margam with bright pure dance? | Tillana | Shabdam | Padam | A Mangalam may follow.
2 | To which form of the north is the Tillana related? | Tarana | Dhrupad | Kajri | Both are sung on rhythmic syllables.
3 | Whose famous Tillana is in raga Dhanashree? | Swati Thirunal | Kshetrayya | Jayadeva | He was king of Travancore. | bn-margam--composers
# bn-margam--arangetram
1 | What is an arangetram? | The first full solo recital of a pupil | A kind of adavu | A song for the audience | The word means climbing the stage.
1 | What does a pupil receive in the salangai puja? | The ankle bells | The cymbals | A certificate | Salangai are the ankle bells. | bn-natya--aharya
2 | What is an arangetram called in Kannada and Telugu? | Rangapravesha | Mangalam | Namaskriya | It means entering the stage.
# bn-margam--composers
2 | Whose signature is Muvva Gopala? | Kshetrayya | Purandaradasa | Swati Thirunal | Krishna of the village Muvva.
2 | Who is called the father of Carnatic music? | Purandaradasa | Papanasam Sivan | Jayadeva | He arranged its first lessons.
2 | Who wrote the Gita Govinda? | Jayadeva | Meerabai | Oothukadu | It has twenty-four songs, the ashtapadis.
3 | Who told the Ramayana in Tamil songs, the Rama Natakam? | Arunachala Kavirayar | Ghanam Krishna Iyer | Gopalakrishna Bharati | He lived in the 18th century.
3 | Who wrote the Nandanar Charitram? | Gopalakrishna Bharati | Papanasam Sivan | Arunachala Kavirayar | It tells of the devotee Nandanar.
3 | For what is Dharmapuri Subbarayar known above all? | Javalis | Ashtapadis | Jatiswarams | He lived in the 19th century.
3 | Whose signature is Padmanabha? | Swati Thirunal | Purandaradasa | Kshetrayya | Padmanabha is the deity of Travancore.
# bn-tala--words
1 | What is one full cycle of a tala called? | Avartana | Anga | Usi | An anga is a part of it.
2 | What does usi mean? | Off the beat | The first count | A rest of two avartanas | It is the place between two counts.
1 | What is sam? | The first count of the cycle | The last count | The wave | The tala returns to it.
# bn-tala--angas
1 | How is a drutam shown? | A clap and a wave | Two claps | A clap and four fingers | It has two counts.
1 | How many counts has an anudrutam? | One | Two | Three | It is a single clap.
2 | With which finger does the count of the laghu begin? | The little finger | The index finger | The thumb | Then ring, middle, index and thumb.
2 | Which sign stands for a drutam? | O | I | U | I is the laghu and U the anudrutam.
3 | What is a sashabda kriya? | An action of the hand with sound | An action without sound | A rest | A clap is sashabda, a wave is nishabda.
# bn-tala--sapta-tala
1 | How many talas stand at the base of the Carnatic system? | Seven | Ten | Five | They are the suladi sapta tala.
2 | Which part of the tala changes with the jati? | The laghu | The drutam | The anudrutam | It has 3, 4, 5, 7 or 9 counts.
2 | How many talas do seven talas and five jatis make? | 35 | 12 | 75 | With five gatis there are 175.
2 | Adi tala is another name for which tala? | Chatusra Triputa | Tisra Triputa | Chatusra Dhruva | 4 + 2 + 2 make 8.
3 | Which of the seven has an anudrutam? | Jhampa | Ata | Matya | Its angas are I U O.
3 | How is the number 175 reached? | 35 talas with five gatis | 25 talas with seven jatis | 5 talas with 35 ragas | Gati is the number of syllables in one count.
# bn-tala--jati
1 | How many syllables has Tisra jati? | 3 | 4 | 5 | Ta ki ta.
1 | Which jati is Ta ka di mi? | Chatusra | Tisra | Misra | It has four syllables.
2 | Which jati is Ta ka ta ki ta? | Khanda | Misra | Sankirna | 2 + 3 make 5.
2 | How many syllables has Sankirna jati? | 9 | 7 | 5 | 4 + 5 make 9.
2 | How is Misra jati divided? | 3 + 4 | 2 + 3 | 4 + 5 | Ta ki ta, ta ka di mi.
# bn-tala--same-names
1 | How many counts has the Hindustani Rupak? | 7 | 6 | 3 | The Carnatic Rupaka has 2 + 4 = 6.
2 | By what is a Carnatic tala known? | By its angas | By its theka | By its raga | A Hindustani taal is known by its theka. | bn-tala--compare
2 | Jhampa and Jhaptaal both have ten counts and are divided alike. | False | True | | Jhampa is 7 + 1 + 2 and Jhaptaal 2 + 3 + 2 + 3.
3 | Which two Carnatic talas both have ten counts in their usual form? | Matya and Jhampa | Dhruva and Ata | Eka and Adi | 4 + 2 + 4 and 7 + 1 + 2. | bn-tala--sapta-tala
# bn-tala--chapu
2 | How many counts has Khanda Chapu? | 5 | 7 | 8 | 2 + 3.
2 | How is Misra Chapu grouped? | 3 + 4 | 4 + 4 | 2 + 3 | It has seven counts.
2 | The chapu talas belong to the seven suladi talas. | False | True | | They come from folk music and stand beside them.
# bn-tala--dasha-prana
2 | How many pranas has tala? | Ten | Seven | Five | From kala to prastara.
3 | Which yati looks like the tail of a cow, with phrases that get shorter? | Gopuccha | Srotovaha | Damaru | Srotovaha grows like a river.
3 | What is atita graha? | The song begins before the first count | The song begins after the first count | Song and tala begin together | Anagata begins after it.
3 | How many counts has a guru? | 8 | 12 | 16 | Plutam has 12 and kakapadam 16.
# bn-tala--notation
2 | What does I4 mean? | A laghu with four counts | Four drutams | The fourth avartana | The number gives the jati.
2 | What does a comma mean in the notation? | A rest of one syllable | The end of the tala | A clap | A semicolon is a rest of two.
# bn-tala--compare
2 | By what is a Carnatic tala known? | Its angas | Its theka | Its drum | A Hindustani taal is known by its theka.
2 | What is the ending of a phrase called in the Carnatic tradition? | Tirmanam | Tihai | Mukhda | In the north the threefold ending is the tihai.
3 | How many counts has Adi tala, and how many matras Teentaal? | 8 and 16 | 16 and 8 | 8 and 12 | 4 + 2 + 2 and 4 + 4 + 4 + 4.
# bn-katha--gods
1 | What does the drum in the hand of Nataraja stand for? | Creation | Ignorance | Grace | The fire stands for the end of all things.
2 | What does the dwarf under the foot of Nataraja stand for? | Ignorance | Time | The earth | The ring of flames is the moving world.
1 | How did Ganesha win the race round the world? | He walked round his parents | He rode the peacock | He asked the wind | They were his world.
2 | Who tried to stop Ravana when he carried Sita away? | Jatayu | Hanuman | Vali | He was an old vulture.
2 | Which demon does Durga kill in the form of a buffalo? | Mahisha | Kaliya | Ravana | No man could kill him.
# bn-katha--folk
1 | To which state does Garba belong? | Gujarat | Punjab | Assam | It is danced at Navratri.
2 | Which folk dance has only claps and song and no instrument? | Kummi | Bhangra | Lavani | Women dance it in Tamil Nadu and Kerala.
2 | Which dance do the Banjara women of Telangana dance? | Lambadi | Bihu | Santhal | Look for mirrors and coins.
3 | Who is the Korathi? | The fortune-teller of the hills | A queen | A temple musician | She appears in the Kuravanji dance dramas.
# bn-katha--theatre
2 | Which village is known for the Bhagavata Mela? | Melattur | Pandanallur | Kuchipudi | It lies near Thanjavur.
2 | Which drum leads the Kudiyattam? | Mizhavu | Chande | Dhol | It is the Sanskrit theatre of Kerala.
2 | To which state does Yakshagana belong? | Karnataka | Kerala | Tamil Nadu | It is played in the open through the night.
3 | In which language are the plays of Bhagavata Mela? | Telugu | Tamil | Sanskrit | Venkatarama Sastri wrote the best known.
# bn-katha--karana
1 | How many karanas does the Natyashastra describe? | 108 | 64 | 28 | They stand in the fourth chapter.
2 | What is an angahara? | A series of karanas | A necklace | A single hand | There are 32.
3 | How many karanas were carved in the temple of Thanjavur? | 81 | 108 | 32 | The last stones stayed empty.
# bn-katha--ballet
2 | Which king founded an academy of dance in 1661? | Louis XIV | Peter the Great | Henry VIII | He danced himself.
1 | Who wrote the music of Swan Lake? | Tchaikovsky | Mozart | Beethoven | The Nutcracker is his too.
2 | What do ballet and Bharatanatyam share? | The turned-out legs | The language of hands | The ankle bells | Ballet goes up and Bharatanatyam goes down.
# @bn-prarambhik
1 | How many asamyuta hastas does the Abhinaya Darpana name? | 28 | 24 | 13 | The Natyashastra has 24. | mudras--asamyukta-hasta
1 | To which state does Kuchipudi belong? | Andhra Pradesh | Kerala | Manipur | It is named after a village. | dances--kuchipudi
# %bn-madhyama-pratham
2 | Which item of the margam did the paper of April 2024 count among those with abhinaya? | Padam | Alarippu | Jatiswaram | Alarippu and Jatiswaram are pure nritta. | bn-margam--margam
`;
// the questions of the shared sections stay when they do not speak of Kathak; those of borrowed chapters move with them
const GONE = /^(kathak|taal|more|padhati|jivani|katha|vichar)(--|$)|^taal:|^[@%]/;
BHARATA.asks = shared => {
  const out = [];
  for (const q of shared) {
    if (K.test([q.q, ...q.o, q.why].join(' ')) || q.kind && /^(count|vibhag|divide|claps|theka)$/.test(q.kind)) continue;
    const to = q.to.map(t => { const [a, b, ...x] = t.split('--'), n = AT[`${a}--${b}`]; return n ? [n, ...x].join('--') : t; }).filter(t => !GONE.test(t)); if (to.length) out.push({...q, past:false, to, q:word(q.q), why:word(q.why || '')});
  }
  return out;
};
// made from the talas: counts, angas, claps, the hand on one count, the tala behind the angas
BHARATA.talas = numbers => {
  const out = [], NAME = {clap:'A clap', wave:'A wave', pinky:'Little finger', ring:'Ring finger', middle:'Middle finger', index:'Index finger', thumb:'Thumb'};
  const suladi = TAALS.filter(t => t.angas), say = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : String(l[0]);
  for (const t of TAALS) {
    const own = t.jatis ? `${BHARATA.JATI[t.jati][1]} ${t.name}` : t.name, to = ['taal:' + t.id, 'bn-tala--' + (t.groups ? 'chapu' : /bn-(adi|rupaka|eka)$/.test(t.id) ? 'angas' : 'sapta-tala')], add = (g, kind, q, o, why) => out.push({g, kind, q, o, why, to}), sum = t.vib.map(v => v.length).join(' + ');
    if (t.id === 'bn-rupaka-3') continue;
    add(1, 'count', `How many counts has ${own}?`, numbers(t.n, t.n + 2, t.n - 1), `${sum}${t.vib.length > 1 ? ' = ' + t.n : ''}.`);
    const claps = t.beats.flatMap((b, i) => b.g === 'clap' ? [i + 1] : []);
    if (claps.length > 1) add(3, 'claps', `On which counts is ${own} clapped?`, [say(claps), say(claps.map((x, i) => i ? x + 1 : x)), say(claps.map((x, i) => i ? x - 1 : x))].filter((x, i, l) => l.indexOf(x) === i), `Its groups are ${sum}.`);
    if (!t.angas) continue;
    const sign = x => [...x.angas].join(' '), other = suladi.filter(x => sign(x) !== sign(t));
    add(2, 'angas', `Which angas has ${t.name}?`, [sign(t), sign(other[t.n % other.length]), sign(other[(t.n + 2) % other.length])].filter((x, i, l) => l.indexOf(x) === i), 'I is a laghu, O a drutam, U an anudrutam.');
    if (t.id !== 'bn-adi' && t.id !== 'bn-triputa') add(2, 'which', `Which tala has the angas ${sign(t)}?`, [t.name, ...other.filter(x => x.id !== 'bn-adi').slice(t.n % 3, t.n % 3 + 2).map(x => x.name)], `The jati says how long the laghu is.`);
    for (const i of [1, t.n - 1, Math.floor(t.n / 2)]) { const g = t.beats[i].g, o = Object.keys(NAME).filter(x => x !== g); add(3, 'hand', `What does the hand do on count ${i + 1} of ${own}?`, [NAME[g], NAME[o[i % 6]], NAME[o[(i + 2) % 6]]], `Its groups are ${sum}: a laghu counts from the little finger, a drutam ends with a wave.`); }
    if (t.jatis) for (const x of t.kinds) if (x.jati !== t.jati) add(3, 'jati', `How many counts has ${BHARATA.JATI[x.jati][1]} ${t.name}?`, numbers(x.n, x.n + 2, x.n - 2), `${x.vib.map(v => v.length).join(' + ')}${x.vib.length > 1 ? ' = ' + x.n : ''}.`);
  }
  return out.filter((q, i, l) => q.o.length > 2 && l.findIndex(x => x.q === q.q) === i);
};
}
