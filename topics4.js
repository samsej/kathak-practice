// Topics the examination syllabus asks for and the library does not have, 4 of 4: dance, society and the stage.
{
const S = (id, name, hi, blurb, cover) => { HUB.section(id, 'syllabus', name, hi, blurb); Object.assign(HUB.list.at(-1), {course:true, cover}); };
const C = (id, name, hi, line, text, src) => HUB.chapter(id, name, hi, line, text, {src});

S('vichar', 'Dance, Society and Stage', 'नृत्य, समाज और मंच', 'Teacher and pupil, temple and court, folk and modern dance, the stage, and the essays of the higher examinations.', 'banner-festival');

C('parichay', 'Introducing Yourself', 'आत्म परिचय', 'The first question of the first examination.', `
The first examination begins in a friendly way. The examiner wants to know **who you are**, **where you learn**, **what you learn** and **who teaches you**. Prepare short, clear sentences and say them calmly.
~photo vandana | Every introduction in Kathak begins with a namaskar.
# Four Things to Say
- **You:** your name, your age, your class.
- **Your institute:** its name, the city, and when you joined.
- **Your dance form:** Kathak, one of the classical dances of India.
- **Your guru:** the full name with respect, and the gharana.
# A Pattern to Fill In
| Say | Then add |
| Namaskar. My name is … | your full name |
| I am … years old. I study in class … | your school |
| I learn Kathak at … in … | institute and city |
| I have been learning for … | months or years |
| My guru is … | the full name, with Guru, Pandit or the title your teacher uses |
| We follow the … gharana. | ask your teacher |
| What I like best in Kathak is … | tatkar, chakkar, gat or something else |
# Kathak in Five Sentences
- **Kathak** is a classical dance of **North India**.
- The word comes from *katha*, a story. *Katha kahe so Kathak*: whoever tells a story is a Kathak.
- The dancer wears **ghungroo** and keeps the taal with the feet, which is called **tatkar**.
- Kathak is known for its fast turns, the **chakkars**, and for **abhinaya**, telling with face and hands.
- Its main gharanas are **Lucknow, Jaipur and Banaras**, and many count **Raigarh** too.
# Good Manners
- Greet the examiner and your guru first.
- Touch the ghungroo with respect before you tie them.
- Look at the person who asks. If you do not know something, say so politely.
# Try It
Say your introduction to someone at home. Can you do it in one minute, without reading?
> You, your institute, your dance, your guru.
`);

C('loknritya', 'Loknritya: Folk Dance', 'लोकनृत्य', 'The dances of the people, from every corner of India.', `
**Loka** means the people and **nritya** means dance. **Loknritya** is the dance that the people of a region dance together at festivals, weddings and harvests. It is passed on by joining in, and not by lessons.
~photo rasmandal | Dancing in a circle: here Krishna and the gopis in the raas.
# Five Folk Dances From Five States
~slides Five dances
@ lavani | Lavani | लावणी | Maharashtra
Danced to quick songs and the beat of the **dholki**. The women wear a nine-yard sari and heavy ghungroo. It is witty, proud and full of expression.
@ garba | Garba | गरबा | Gujarat
Danced in a circle round a lamp or an image of the goddess in the nine nights of **Navratri**. The claps keep the rhythm. With sticks it is called **Dandiya Raas**.
@ ghoomar | Ghoomar | घूमर | Rajasthan
Women in wide ghagras and long veils turn slowly in a circle. The name comes from *ghoomna*, to turn.
@ bhangra | Bhangra | भाँगड़ा | Punjab
A dance of joy for the harvest, at **Baisakhi**, with the big drum, the **dhol**. The women's dance of Punjab is **Giddha**.
@ bihu | Bihu | बिहू | Assam
Danced at the spring festival **Rongali Bihu**, with quick steps and swaying hips, to the dhol, the horn *pepa* and the *gagana*.
~end
# More Names
| State | Folk dance |
| Uttar Pradesh | Charkula, Nautanki dances |
| West Bengal | Baul, Purulia Chhau |
| Chhattisgarh | Panthi, Raut Nacha |
| Kashmir | Rouf |
| Goa | Fugdi, Dekhni |
| Karnataka | Dollu Kunitha |
| Andhra Pradesh and Telangana | Kolatam, Bathukamma |
# Folk and Classical Compared
| | Loknritya | Shastriya nritya |
| Learned | by joining in | from a guru, for years |
| Rules | few, and they may change | fixed in the shastras |
| Dancers | a whole group | often one alone |
| Where | in the open, in the village | on the stage, once in temple and court |
| Purpose | shared joy | rasa for an audience |
| Dress | what the region wears | a dress of its own |
# What They Share
Classical dance grew out of the same soil. Kathak has the **raas** of Braj in its memory, and a dancer who has danced garba knows what it means to keep taal together.
# Try It
Find someone in your family who knows a folk dance. Learn eight beats of it from them.
> Lavani Maharashtra, Garba Gujarat, Ghoomar Rajasthan, Bhangra Punjab, Bihu Assam.
`, [['List of Indian folk dances, Wikipedia','https://en.wikipedia.org/wiki/List_of_Indian_folk_dances']]);

C('aadhunik-nritya', 'Aadhunik Nritya: Modern Dance', 'आधुनिक नृत्य', 'New movement for new themes.', `
**Aadhunik nritya** is modern dance. It is not a mixture of everything. The dancer takes the freedom to leave the old rules, and looks for a movement that fits a **new idea**.
~photo lineup | A group on a modern stage.
# What Makes It Modern
- **Themes** from today: the city, nature in danger, the life of women, loneliness, peace.
- **Movement** that is invented for the piece, or taken freely from classical, folk, martial and other dance.
- **Music** of any kind, also silence and everyday sounds.
- **Groups** and the space between dancers count as much as the steps.
- **Light, costume and stage** are part of the idea.
# The Pioneers
| Name | What they did |
| **Uday Shankar** (1900 to 1977) | Created his own modern Indian style, toured the world, opened a centre at Almora, made the film *Kalpana* |
| **Rabindranath Tagore** (1861 to 1941) | Brought dance to Santiniketan and wrote dance dramas such as *Chitrangada* and *Chandalika* |
| **Madame Menaka** (1899 to 1947) | Made ballets out of Kathak and won prizes abroad |
| **Kumudini Lakhia** (1930 to 2025) | Took Kathak from solo to group and from the old stories to new subjects |
| **Chandralekha, Manjusri Chaki Sircar** | Questioned the body, the woman and tradition |
# Classical and Modern Compared
| Classical | Modern |
| fixed technique | technique is chosen or invented |
| known stories | any theme |
| rasa for the audience | often a question to the audience |
| guru and parampara | choreographer and group |
# In Kathak
Modern work in Kathak keeps the **tatkar, the chakkar and the taal** and changes the theme, the group and the space. *Dhabkar* and *Atah Kim* by Kumudini Lakhia are famous examples.
# Film and Reality Shows
What we see in films is usually called *filmi* or *Bollywood* dance. It is meant to entertain. Modern dance also wants to **say** something.
# Try It
Take one tukda. Dance it as if you were in a crowded train. What did you change, and is it still Kathak?
> New theme, free movement, and an idea behind each step.
`, [['Kumudini Lakhia, Wikipedia','https://en.wikipedia.org/wiki/Kumudini_Lakhia'], ['Uday Shankar, Wikipedia','https://en.wikipedia.org/wiki/Uday_Shankar']]);

C('mandir-darbar', 'Mandir and Darbar Traditions', 'मन्दिर और दरबार परम्परा', 'How the temple and the court each shaped Kathak.', `
Kathak had two homes. In the **mandir**, the temple, it was a prayer and a story. In the **darbar**, the court, it became an art of brilliance and fine manners. What you dance today holds both.
~pic temple-audience | In the temple the dance is an offering.
~slides The two homes
@ mandir | Mandir Parampara | मन्दिर परम्परा | the temple tradition | lasya-bhakti
The **Kathakars** told stories from the Ramayana, the Mahabharata and the Puranas in temples and villages. They sang, spoke, played and danced.
**Purpose:** devotion and teaching.
**Subjects:** Krishna, Rama, Shiva.
**Pieces that remain:** vandana, kavitt, bhajan, kirtan, gat bhav, the raas.
**Rasa:** bhakti and shanta.
@ darbar | Darbar Parampara | दरबार परम्परा | the court tradition | order-salami
From the Mughal time on, dancers served at the courts of emperors, nawabs and rajas. The audience was small, sat close and knew the art.
**Purpose:** delight, skill and refinement.
**Subjects:** love, beauty, the wit of rhythm.
**Pieces that remain:** aamad, salami, thaat, thumri, ghazal, fast tatkar, chakkars, tarana.
**Rasa:** shringara and adbhuta.
~end
# The Two Compared
| | Mandir | Darbar |
| Audience | devotees | the ruler and his guests |
| Dancer | kathakar, storyteller | court artist with a salary |
| Beginning | vandana | aamad and salami |
| Language | Sanskrit, Braj, Awadhi | Urdu, Persian words, Braj |
| Music | pakhawaj, manjira, kirtan | tabla, sarangi, thumri, ghazal |
| Dress | dhoti, sari, simple ornaments | angarkha, churidar, cap, fine veil |
| Stress | bhava and story | layakari, grace, brilliance |
# Not Two Dances
There was no wall between them. Families of Kathaks served **both**. In the Hindu courts of **Rajasthan** the subjects stayed devotional, and in **Lucknow** the Nawab himself played Krishna in his Rahas. So the devotional poem and the court's grace met in one body.
# Today
A recital still travels this road. It opens with a **vandana**, goes on to **thaat** and **aamad**, and ends with a **bhajan**. The modern stage is the third home.
# Try It
Begin once with a vandana and once with a salami. What happens to your eyes, your spine and your hands?
> Mandir gave the story and the prayer, darbar gave the polish and the play of laya.
`, [['Kathak, temples and royal courts, Darbar','https://www.darbar.org/article/north-indian-classical-dance-styles-kathak-temples-and-royal-courts']]);

C('veshbhusha-vadya', 'Costumes and Instruments of the Classical Dances', 'शास्त्रीय नृत्यों की वेशभूषा और वाद्य', 'Six styles side by side.', `
Each classical dance has a dress and an orchestra of its own. The Visharad papers ask for **Bharatanatyam, Manipuri and Kathakali** in the first year and **Odissi, Kuchipudi and Mohiniyattam** in the second. For their history read [Classical Dances of India](#dances).
~pic all-dances | The eight classical dances of India.
~slides Six styles
@ bharatanatyam | Bharatanatyam | भरतनाट्यम् | Tamil Nadu | dance-bharatanatyam
**Costume:** stitched from a silk sari, with a pleated fan in front that opens in the half-sitting stance. Temple jewellery, a long plait with flowers, ghungroo on leather pads.
**Instruments:** mridangam, nattuvangam (the small cymbals of the conductor), violin, flute, veena, and a singer in the Carnatic style.
**Content:** alarippu, jatiswaram, shabdam, varnam, padam, tillana.
@ manipuri | Manipuri | मणिपुरी | Manipur | dance-manipuri
**Costume:** the women wear the **kumil**, a stiff, round skirt with mirrors and embroidery, and a thin white veil over the face. Krishna wears a yellow dhoti and a crown with a peacock feather. The drummers wear white. No ghungroo are heard.
**Instruments:** pung (the drum), kartal, flute, pena, conch.
**Content:** the Raas Leela, sankirtana, the pung cholom.
@ kathakali | Kathakali | कथकली | Kerala | dance-kathakali
**Costume:** a huge skirt, a thick jacket, long silver nails, a great headdress. The **face paint** tells the character: green for noble heroes, green with red for the proud and wicked, black for hunters, beards in red, white and black.
**Instruments:** chenda, maddalam, chengila (gong), ilathalam (cymbals). Two singers tell the story.
**Content:** plays from the Ramayana, the Mahabharata and the Puranas, once through the whole night.
@ odissi | Odissi | ओडिसी | Odisha | dance-odissi
**Costume:** a silk sari of Odisha, silver filigree jewellery, a silver belt, and the **tahiya**, a white crown of pith that looks like a temple tower.
**Instruments:** mardala (the pakhawaj of Odisha), manjira, flute, violin, sitar.
**Content:** mangalacharan, batu, pallavi, abhinaya to the Gita Govinda, moksha.
@ kuchipudi | Kuchipudi | कुचिपुड़ि | Andhra Pradesh | dance-kuchipudi
**Costume:** a stitched silk dress like that of Bharatanatyam, with a longer fan. A serpent plait, and jewellery of light wood in the old tradition.
**Instruments:** mridangam, nattuvangam, violin, flute, veena, Carnatic song. The dancer may also speak and sing.
**Content:** dance drama, *Bhama Kalapam*, and **tarangam**, danced on the rim of a brass plate.
@ mohiniyattam | Mohiniyattam | मोहिनीअट्टम् | Kerala | dance-mohiniyattam
**Costume:** a white or cream sari with a gold border, gold jewellery, the hair in a bun at the left side with jasmine.
**Instruments:** maddalam, edakka, mridangam, veena, flute, kuzhitalam (small cymbals), song in the sopana style.
**Content:** cholkettu, varnam, padam, tillana. Slow, round, full of lasya.
~end
# At a Glance
| Style | Sign of the costume | Main drum |
| Bharatanatyam | pleated fan | mridangam |
| Manipuri | round mirror skirt, veil | pung |
| Kathakali | face paint and headdress | chenda |
| Odissi | silver, white crown | mardala |
| Kuchipudi | long fan, serpent plait | mridangam |
| Mohiniyattam | white and gold | maddalam, edakka |
| **Kathak** | angarkha and churidar, or ghagra | tabla, pakhawaj |
# Try It
Cover the names and look only at the pictures. Can you name the style from the dress alone?
> Fan, mirror skirt, face paint, silver, serpent plait, white and gold.
`, [['Centre for Cultural Resources and Training','https://ccrtindia.gov.in/']]);

C('kathak-labh', 'The Benefits of Kathak', 'कथक के लाभ', 'What Kathak does for body, feeling and mind.', `
People begin Kathak because it is beautiful. They go on because it changes them. The syllabus asks for three kinds of benefit: **physical, psychological** and **intellectual**.
~photo greenspin | Balance, strength and joy in one turn.
~slides Three kinds of benefit
@ sharirik | Physical | शारीरिक लाभ | for the body | feet-front-flat
- **Tatkar** strengthens the feet, ankles, calves and thighs.
- An hour of riyaz trains the **heart and lungs**.
- **Chakkars** train balance and the sense of direction.
- The straight spine of Kathak helps **posture**, also at a desk.
- Hastas keep fingers and wrists supple.
@ manasik | Psychological | मानसिक लाभ | for feeling and character | sattva-joy
- Dance lets **feelings** out in a healthy way.
- The steady laya **calms** a restless mind.
- Standing on a stage builds **self-confidence**.
- Daily riyaz teaches **patience and discipline**.
- To play another person in abhinaya is to learn **sympathy**.
- Dancing and learning with others makes **friends**.
@ bauddhik | Intellectual | बौद्धिक लाभ | for the mind | guru-student
- Long bols train the **memory**.
- Layakari is **arithmetic** that you can feel.
- You do several things at once: feet, hands, face and counting. That trains **attention**.
- Improvising in a thaat or a tihai trains **quick decisions**.
- You learn **poetry, languages, history and mythology**.
~end
# Social and Cultural Value
Kathak ties you to a tradition. You learn respect for the guru, for the instruments and for other artists. You also learn to sit still and enjoy the art of someone else.
# With Care
- Always **warm up** and cool down.
- Dance on a floor that gives a little, never on bare concrete for long.
- Pain is a sign to **stop**. Tell your teacher, and see a doctor if it stays.
- Drink water, and rest.
Dance is good for health. It is not a medicine and does not take the place of a doctor.
# Try It
Feel your pulse. Dance tatkar in dugun for three minutes, and feel it again. How long does it take to become calm?
> Body: strength and balance. Heart: confidence and calm. Mind: memory and attention.
`);

C('guru-shishya', 'Guru-Shishya Parampara', 'गुरु-शिष्य परम्परा', 'The bond that has carried Kathak for centuries.', `
**Parampara** is an unbroken chain. In the **guru-shishya parampara** the guru gives the pupil not only steps but a way to live with the art. Kathak had no written scores for centuries. Everything we have came through this chain.
~pic guru-student | From one person to the next, for hundreds of years.
# Why It Matters
- **It keeps the art alive.** A bandish lives only when someone dances it.
- **It gives a style.** That is how a **gharana** is made.
- **It is personal.** The guru sees what this one pupil needs.
- **It teaches more than technique:** taste, behaviour, humility, devotion.
- **It gives a name.** The pupil carries the guru's name with honour.
# How It Was, and How It Is
| Then | Now |
| the pupil lived in the guru's house | classes at a school or institute, and online |
| no fixed fees or hours | courses, fees, examinations |
| learning by watching and serving | learning with notes, recordings and theory |
| one guru for life | often several teachers |
A pupil was bound to the guru in the **ganda bandhan** ceremony, when a thread was tied on the wrist.
# The Qualities of a Good Shishya
- **Shraddha:** trust in the guru and the art
- **Vinaya:** modesty
- **Curiosity:** the wish to understand and to ask well
- **Regular riyaz:** a little every day
- **Patience:** no hurry to be on a stage
- **Concentration**, a good **memory** and a sense of **laya**
- **Discipline** in time, dress and behaviour
- A **healthy body** and a clean life
# Duties Towards the Guru
- Come on time, prepared, and with ghungroo in order.
- Listen first, then try, then ask.
- Practise what was taught **before** you ask for more.
- Name your guru when you dance the guru's composition.
- Speak with respect of other gurus and gharanas.
- Pass on what you learned honestly.
# The Guru Has Duties Too
A good guru teaches without holding back, treats all pupils fairly and keeps them **safe**. Respect goes both ways. A pupil may always say when something hurts or feels wrong, and may tell parents.
# Guru Purnima
On the full moon of the month of **Ashadha**, in June or July, pupils thank their gurus with flowers, and often with a dance.
# Try It
Write down the chain behind you: your guru, your guru's guru, and as far back as you can. Whose name stands at the top?
> The guru gives the light, the shishya keeps it burning and carries it on.
`);

C('videsh-mein', 'Indian Dance in Other Countries', 'विदेशों में भारतीय नृत्य', 'How Indian dance became popular across the world.', `
Today you can learn Kathak in London, Toronto, San Francisco or Tokyo. A hundred years ago hardly anyone outside India had seen it. How did it travel?
~photo duo | Kathak at the Musée Guimet in Paris.
# The Road, Step by Step
| When | Who and what |
| 1920s and 30s | **Uday Shankar** danced with Anna Pavlova and then toured Europe and America with his own company |
| 1930s | **Madame Menaka** showed ballets based on Kathak in Europe and won prizes at the dance festival of the 1936 Berlin Olympics |
| 1950s to 70s | **Sitara Devi, Birju Maharaj, Gopi Krishna** and others danced abroad. Ravi Shankar's concerts opened many ears to Indian taal |
| from the 1970s | Indian families settled abroad and wanted their children to learn. Teachers opened schools |
| today | university courses, festivals, online classes, and dancers of every origin |
# People to Know
~slides Dancers abroad
@ das | Pt. Chitresh Das | पं. चित्रेश दास | United States
He taught in California from the 1970s, founded the **Chhandam** school, and created *Kathak yoga*, in which the dancer sings, plays and dances at once.
@ siddiqui | Nahid Siddiqui | नाहिद सिद्दीकी | Pakistan and Britain
A pupil of Maharaj Ghulam Hussain and of Birju Maharaj. She made Kathak known in **Britain** from the 1980s.
@ khan | Akram Khan | अकरम ख़ान | Britain
A pupil of Pratap Pawar. He joins Kathak and contemporary dance and is seen on the biggest stages of the world. He danced at the opening of the London Olympics in **2012**.
~end
# Why People Love It
- **Rhythm** needs no translation. An audience feels a tihai coming home to sam.
- **Abhinaya** tells stories with the face, and every face is understood.
- **Costume, music and turns** are a joy to see.
- For families abroad it is a **bond with their culture**.
- Many find in it calm, discipline and spirit.
# Who Helps
The **Indian Council for Cultural Relations** sends artists and teachers and gives scholarships to students who come to India. Festivals of India, universities, and private academies do much as well. Examinations such as yours can be taken in several countries.
# The Other Side
- Short classes can lose the depth.
- The dance may be shown as something merely exotic.
- Mixtures can hide the tradition.
A good teacher abroad explains the taal and the story, and does not only show steps.
# Try It
Explain sam to someone who has never heard Indian music. Use only your hands and four beats of tatkar.
> Uday Shankar and Menaka opened the door, families and teachers kept it open.
`, [['Chitresh Das, Wikipedia','https://en.wikipedia.org/wiki/Chitresh_Das']]);

C('manch-takneek', 'New Techniques of the Stage', 'मंच की आधुनिक तकनीक', 'Sound, light, cyclorama and projection.', `
Kathak was once danced in a room, close to the audience and by lamp light. Now a dancer stands in a hall with a thousand seats. **Stage technique** brings the eyes and the feet to the last row.
~photo duet5 | Light separates the dancers from a dark stage.
~slides The tools
@ dhwani | Sound System | ध्वनि व्यवस्था | so that every bol is heard | order-ladi
- **Floor microphones** pick up the tatkar and the ghungroo.
- Each musician has a microphone, and the dancer has one for the padhant.
- **Monitors** let the dancer hear the lehra.
- The **mixer** balances everything. If the tabla is too loud, the feet are lost.
@ prakash | Lights | प्रकाश योजना | to lead the eye and give a mood | kathak-spin
- **General light** shows the whole stage.
- A **spotlight** follows one dancer.
- **Side light** gives the body depth, and is loved for dance.
- **Colour** gives a mood: blue for night, amber for morning or festivity, red for anger.
- For abhinaya the **face** must be lit. That comes first.
@ cyclorama | Cyclorama | साइक्लोरामा | the great curtain at the back | moon-garden
A large, smooth, pale curtain or wall behind the stage. Coloured with light it becomes a sky, a sunrise or the sea. A dancer in front of it can also be seen as a dark figure, a silhouette.
@ slides | Slides and Projection | स्लाइड और प्रोजेक्शन | pictures on the back wall | theatre-built
Once painted glass **slides**, today digital **projection** and LED walls: a temple, rain, the text of a poem, or its translation.
@ manch | Set, Wings and Costume | मंच सज्जा | the frame | banner-festival
**Wings** hide those who wait. **Levels and steps** give a group different heights. The floor must be smooth, clean and even, without nails, and best of wood.
~end
# What It Gives and What It Takes
| Gain | Danger |
| everyone sees and hears | the machine fails, so rehearse without it too |
| place and time change in a second | the pictures draw the eye away from the dancer |
| groups can be shaped with light | smoke or coloured light hides the face |
| dance can be recorded and sent out live | recorded music kills the talk with the tabla |
# Before the Show
- Walk the stage and find the centre.
- Try the **floor** with ghungroo.
- Do a **sound check** with tatkar in all layas.
- Give the light person a **sheet**: item, mood, colour, entry, exit.
- Rehearse once in full costume.
> Technique serves the dancer. When people talk only about the lights, something went wrong.
`);

C('kala-sambandh', 'Dance and the Other Arts', 'नृत्य और अन्य कलाएँ', 'Its bond with song, instruments, painting, sculpture and literature.', `
In the **Vishnudharmottara Purana** a king asks to be taught how to make images. The sage answers that he must first know painting. For painting he must know dance, for dance the instruments, and for the instruments song. In this way **all the arts hang together**.
~photo todi | A ragamala painting shows a raga as a person in a scene.
~slides The bonds
@ gayan | Singing | गायन | the words and the mood | nayika-poet
Song gives dance its **text, raga and feeling**. In thumri and bhajan the dancer makes the singer's words visible. *Sangeet* in the old sense means song, instruments and dance together.
@ vadan | Playing Instruments | वादन | rhythm and tune | tabla-hands
**Tabla and pakhawaj** give the bols and the taal. The **sarangi** or harmonium plays the **lehra**, which holds the cycle. The dancer's ghungroo are an instrument too.
@ chitrakala | Painting | चित्रकला | line and colour | nayika-abhisar
A painter stops one moment, a dancer lets it move. **Ragamala** and **nayika** miniatures teach the dancer dress, look and pose. A held thaat is a painting.
@ murtikala | Sculpture | मूर्तिकला | the body in stone | dance-odissi
On temple walls stand dancers in stone. At **Chidambaram** the karanas of the Natyashastra are carved. Dance took poses from the sculptures, and the sculptors had taken them from dancers.
@ sahitya | Literature | साहित्य | the story | sage-writing
From Valmiki and Vyasa to Jayadeva, Surdas, Meera and Tulsidas, the **poets** give the dancer what to say. A kavitta is literature that you can dance.
~end
# What Each Gives, What Each Gets
| Art | Gives to dance | Gets from dance |
| Singing | words, raga | a visible meaning |
| Instruments | taal, lehra, bols | an answer in footwork |
| Painting | colour, composition | movement and pose |
| Sculpture | line, balance, stillness | living models |
| Literature | story, character | a voice without words |
# Rasa Joins Them
They use different materials: voice, string, colour, stone, word, body. The aim is one: **rasa**. Shringara can be sung, painted, carved, written and danced.
# In Kathak
One thumri shows all of them. The poet wrote it, the singer sings it, the tabla carries it, the pose could be a painting, the stillness a statue.
# Try It
Look at one nayika painting for a full minute. Take her pose. Now let her move: what does she do next?
> Song gives words, instruments taal, painting colour, sculpture line, literature story, and dance gives all of them life.
`);

C('raas-kathak', 'Essay: Raas and Kathak', 'निबन्ध: रास और कथक', 'What the dance of Braj and Kathak have given each other.', `
**Raas** is the round dance of Krishna and the gopis. **Kathak** is the art of the storyteller. The two grew up as neighbours in the north of India, and they share stories, words and steps.
~photo rasmandal | The raas mandal: one Krishna for each gopi.
# What Raas Is
The tenth book of the **Bhagavata Purana** tells how Krishna played the flute on the full moon night of autumn. The gopis left everything and came. He danced in a circle with them, and each believed that he was hers alone. The meaning is: God is wholly there for every soul.
In **Braj**, around Mathura and Vrindavan, this became a theatre, the **Raas Lila**. Boys play Krishna and Radha. First comes the **nitya raas**, the round dance, and then a **lila**, a story. It flourished from the 16th century on with the songs of **Surdas** and the other poets of the Ashtachhap.
# What They Share
| | Raas Lila | Kathak |
| Stories | Krishna's life | much of it Krishna's life |
| Bols | *ta thei, tat ta thei* in the poems and songs | *ta thei thei tat* |
| Turns | chakkars in the circle | chakkars, alone and in rows |
| Poetry | pads in Braj Bhasha | kavitt, thumri and bhajan in Braj |
| Music | pakhawaj, sarangi, manjira | pakhawaj, tabla, sarangi |
# Where They Differ
| Raas Lila | Kathak |
| a group and a play | mostly a solo |
| each person has one role | one dancer has every role |
| worship | worship, concert and theatre |
| simple steps, joy in the circle | fine technique and layakari |
# Who Learned From Whom?
Scholars do not agree. Some say that Kathak received its *natwari* bols and turns from the raas. Others say that Kathaks taught the players of the raas, and there is evidence that dance teachers worked with them. The safe sentence for an examination is: **they influenced each other**.
# The Raas at Court
**Nawab Wajid Ali Shah** loved the raas so much that he created his **Rahas** in Lucknow, with splendid dress and stage. So the village play became court theatre, and Kathak dancers danced in it.
# Raas in Kathak Today
- **Holi, panghat, makhan chori** and **maan** as gat bhav
- the **raas** as a group piece with chakkars in a circle
- **Raas taal** of 13 beats, which you can hear on the [taal page](taal.html#raas)
# How to Build the Essay
Begin with the meaning of raas. Go on to its history in Braj. Then compare it with Kathak under four headings: story, bols, poetry, form. Close with the Rahas and the Kathak of today.
> One circle, one storyteller, and Krishna in the middle of both.
`, [['Raslila, Wikipedia','https://en.wikipedia.org/wiki/Raslila'], ['The origins of Kathak, Sahapedia','https://www.sahapedia.org/looking-the-origins-of-kathak-journey-the-16th-20th-century']]);

C('thumri-kathak', 'Essay: Thumri and Kathak', 'निबन्ध: ठुमरी और कथक', 'Why this song and this dance belong together.', `
People often derive the word **thumri** from *thumak*, the graceful step with which a dancer makes the ghungroo ring. The song carries the dance in its very name.
~photo tearful | Radha in tears: a mood from which a thumri is made.
# What a Thumri Is
- a **light classical** song of love
- in **Braj** or Awadhi, short, with a **sthayi** and one or more **antaras**
- in soft ragas such as **Khamaj, Kafi, Bhairavi, Pilu, Des**
- in taals such as **Deepchandi, Jat, Addha, Dadra, Keherwa**
- spoken mostly by a **nayika**, often Radha
# How They Came Together
In the 19th century the court of **Wajid Ali Shah** in Lucknow was the place where thumri blossomed. The Nawab wrote thumris as *Akhtarpiya*. **Bindadin Maharaj** composed about fifteen hundred, and he wrote them **as a dancer**: every line has an image that hands and eyes can show.
# Two Kinds
| Bandish ki thumri | Bol banav ki thumri |
| quick, with many words | slow, with few words |
| lively, close to the rhythm of dance | each word is turned over and coloured |
| nearer to Lucknow | nearer to Banaras |
# How It Is Danced
- The dancer sits or stands, and the line is sung.
- First comes the **plain meaning** of the words.
- Then the same line comes again, each time with a new idea. This is **sanchari bhava**, and in Kathak also **bhava batana**.
- At the end a quick **laggi** on the tabla lets the feet dance, and all meet on sam.
# An Example
Take a line that says only: *he will not let me pass on my way*. He may block the path, pull the veil, throw a pebble at the pitcher or simply smile. The nayika may be angry, may plead, may laugh. One line, and ten little scenes.
# What They Give Each Other
| Thumri gives to Kathak | Kathak gives to thumri |
| feeling and poetry | a face and a body |
| a place for the nayikas | its sense of rhythm and laggi |
| rest after fast nritta | the stage |
# The Masters
**Bindadin Maharaj, Shambhu Maharaj** and **Birju Maharaj** in dance. In song **Begum Akhtar, Siddheshwari Devi, Girija Devi** and others made thumri great.
# How to Build the Essay
Word and form, history in Lucknow, the two kinds, how it is danced, what each gives the other, the masters.
> Thumri is the voice of Kathak's heart.
`, [['Thumri, Wikipedia','https://en.wikipedia.org/wiki/Thumri']]);

C('kavitta-thumri', 'Kavitta and Thumri in Kathak', 'कथक में कवित्त और ठुमरी', 'Two ways of dancing a poem.', `
Both are poems, and both are danced. But the **kavitta** is spoken in strict rhythm, and the **thumri** is sung and has all the time in the world. A dancer who knows both can speak and can sing with the body.
~photo savant | Krishna and Radha, the pair of most kavittas and thumris.
~slides The two forms
@ kavitta | Kavitta | कवित्त | the spoken poem | vachika-hanuman
Words about Krishna, Shiva, Ganesha or a season are set to the taal together with bols. The dancer first gives the **padhant** and then dances. Each word gets its picture, exactly in its matra. It ends with a **tihai**.
**Length:** a few avartans.
**Rasa:** often vira, adbhuta, bhakti.
@ thumri | Thumri | ठुमरी | the sung poem | rasa-shringara
A singer sings one line again and again. The dancer finds a new shade each time and does not have to follow each beat.
**Length:** ten minutes or more.
**Rasa:** shringara, viraha, karuna, bhakti.
~end
# Compared
| | Kavitta | Thumri |
| Voice | spoken, by the dancer | sung, by a singer |
| Laya | fixed, often madhya or drut | slow and free, then laggi |
| One word | is shown once, on its beat | is shown in many ways |
| Place in the recital | in the nritta part, with tukda and paran | in the abhinaya part |
| Joins | nritta and nritya | song and abhinaya |
| Seen in | all gharanas, much in Jaipur | above all Lucknow and Banaras |
# Why the Kavitta Matters
- It is a **bridge** between pure dance and storytelling.
- It keeps the old **kathakar** alive, who recited and danced.
- It trains clear **speech**, memory, and exact abhinaya in taal.
- It brings **Braj and Hindi poetry** to the stage.
# Why the Thumri Matters
- It trains **depth**: one feeling, seen from all sides.
- It gives the dancer freedom to **invent**.
- It is the home of the **nayikas** and of the Radha and Krishna theme.
- It showed the world that Kathak is more than speed.
# Listen and Practise
You can hear a kavitta in [Raas Taal](taal.html#raas--kavitta) and follow each word. Read about thumri in [Thumri and Kathak](#vichar--thumri-kathak).
> The kavitta paints on the beat, the thumri paints between the beats.
`);

C('nartak-gun-dosh', 'The Qualities and Drawbacks of a Dancer', 'नर्तक के गुण और दोष', 'What the old books ask for, and what matters today.', `
The old books say clearly what makes a good dancer and what spoils one. **Guna** is a quality, and **dosha** is a fault.
~photo face | The eyes and the face show whether the dancer is present.
# The Ten Inner Qualities
The **Abhinaya Darpana** names ten qualities as the **inner life** of the dancer, the *antah prana*.
| Sanskrit | Meaning |
| Java | speed, lightness |
| Sthiratva | steadiness |
| Rekha | clean line and symmetry |
| Bhramari | skill in turning |
| Drishti | expressive glances |
| Ashrama | ease, no sign of tiredness |
| Medha | intelligence and memory |
| Shraddha | devotion and trust |
| Vacha | clear speech |
| Gita | a sense of song |
# The Outer Life
The *bahih prana* is what supports the dancer from outside: drum, cymbals, flute, voices, the drone, the veena, the bells, and a fine singer.
# Gunas for a Kathak Dancer
- firm **laya**, and love for sam
- clear **tatkar** and clear **padhant**
- **angashuddhi**, the clean and correct line of the body
- **bhava** that comes from inside
- knowledge of taal, song, story and theory
- a tidy, fitting costume
- respect for the musicians and the audience
- daily riyaz
# Doshas
- losing the laya, or missing sam
- a stiff body, a bent back, careless hands
- a face without expression, or too much of it
- eyes on the floor
- untidy feet hidden behind speed
- too many turns only for applause
- the wrong gesture for the word
- a costume that hides the line
- **pride**, and no riyaz
# About the Old Lists
The old books also judge a dancer's height, weight, eyes and hair, and call some bodies unfit. That was the taste of courts long ago. You may quote it as history. **Kathak today is for every body.** What counts can be learned: laya, line, bhava and work.
# How to Build the Essay
Begin with the ten qualities of the Abhinaya Darpana. Add what Kathak needs. Then name the faults and, for each one, **how to cure it**. Close with one sentence of your own about what you are working on.
| Fault | Cure |
| losing laya | tatkar with a metronome, slowly |
| empty face | speak the line aloud, then without voice |
| eyes down | choose three points in the room |
| untidy feet | half speed, one foot at a time |
# Try It
Film one minute of your own dance. Write down two gunas and one dosha. Work on the dosha for a week and film it again.
> Java, sthiratva, rekha, bhramari, drishti, ashrama, medha, shraddha, vacha, gita.
`, [['The Mirror of Gesture, Wisdom Library','https://www.wisdomlib.org/hinduism/book/the-mirror-of-gesture/d/doc143260.html']]);

HUB.list.at(-1).quiz = [
['Which folk dance belongs to Maharashtra?',['Lavani','Ghoomar','Bihu'],0,'Ghoomar is from Rajasthan and Bihu from Assam.'],
['Round what do people dance the garba?',['A lamp or an image of the goddess','A brass plate','A tree with bells'],0,'It belongs to the nine nights of Navratri.'],
['Who made the film Kalpana and opened a dance centre at Almora?',['Uday Shankar','Akram Khan','V. Shantaram'],0,'He is a pioneer of modern Indian dance.'],
['Which pieces come from the darbar tradition?',['Kirtan and vandana','Aamad and salami','Bhajan and kavitt'],1,'They greeted the ruler and his guests.'],
['In which style does face paint show the character?',['Odissi','Kathakali','Manipuri'],1,'Green is the noble hero.'],
['What is the kumil?',['The round skirt of Manipuri','The crown of Odissi','A drum of Kerala'],0,'It is stiff and shines with mirrors.'],
['Which drum leads Kathakali?',['Pung','Chenda','Mardala'],1,'Pung is Manipuri and mardala is Odissi.'],
['What is ganda bandhan?',['A kind of tihai','A ceremony that binds guru and pupil','A stage light'],1,'A thread is tied on the pupil\'s wrist.'],
['Who founded the Chhandam school in California?',['Chitresh Das','Nahid Siddiqui','Pratap Pawar'],0,'He also created Kathak yoga.'],
['What is a cyclorama?',['A floor microphone','A large pale curtain at the back of the stage','A moving spotlight'],1,'With light it becomes sky or sea.'],
['Which text links image making, painting, dance and song in one chain?',['Vishnudharmottara Purana','Gita Govinda','Sangita Ratnakara'],0,'The sage explains it to a king.'],
['What is the name of Wajid Ali Shah\'s form of the raas?',['Rahas','Tarangam','Lavani'],0,'He staged it in Lucknow.'],
['How does a kavitta differ from a thumri?',['It is spoken in strict taal','It has no words','It is only played'],0,'The thumri is sung, and one line is repeated.'],
['Which of the ten qualities means steadiness?',['Java','Sthiratva','Medha'],1,'Java is speed and medha intelligence.']];
}
