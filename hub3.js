// The library, continued: gharanas, nayak and nayika, the ten pranas of taal, and "Kathak in practice". The way of writing is explained in hub1.js.
{
const S = (...a) => HUB.section(...a), C = (...a) => HUB.chapter(...a);

// ---------- 9 ----------
S('kathak', 'classical', 'All about Kathak Gharanas', 'कथकनृत्यस्य घराणानां समग्रपरिचयः', 'Four schools of Kathak: how each began, who shaped it and what to look for.');
const gharana = (id, name, hi, line, text) => C(id, name, hi, line, `~def ${id}\n${text || ''}\n~html ${id}\n~recap ${id}`, {old:id, read:id});
gharana('lucknow', 'Lucknow Gharana', 'लखनऊ घराना', 'Grace, delicacy and deep abhinaya from the court of Awadh.');
gharana('jaipur', 'Jaipur Gharana', 'जयपुर घराना', 'Power, footwork and hard rhythm from Rajasthan.');
gharana('banaras', 'Banaras Gharana', 'बनारस घराना', 'Natwari bols and clean lines from the city on the Ganga.');
gharana('raigarh', 'Raigarh Gharana', 'रायगढ़ घराना', 'Nature in rhythm, from the court of Raja Chakradhar Singh.');

// ---------- 10 ----------
S('nayika', 'abhinaya', 'Nayak & Nayika', 'नायक नायिका', 'The characters of a love story, by nature, by age, by relationship and by situation.');

C('nayika-introduction', 'Introduction & Basic Classification', 'परिचय और वर्गीकरण', 'Who the nayaka and nayika are, and how the books sort them.', `
The **nayaka** and the **nayika** are the leading man and woman of a play, a poem or a dance. They are not only two people in love. They carry the main feeling, and we see the whole story through them.
~pic nayika-union | Radha and Krishna, the nayika and nayaka that Kathak dances most.
# By Prakriti, the Basic Nature
Bharata first sorts all characters, men and women, by their nature, or **prakriti**.
- **Uttama**, the highest: controlled, generous, wise and quick to forgive
- **Madhyama**, the middle: knows the ways of the world, sometimes patient, sometimes not
- **Adhama**, the lowest: harsh, hasty and led by temper
This is about how a character behaves in a play. It is not about birth or wealth.
# How the Books Go On
| Sorted by | Kinds | Chapter |
| Personality of the nayaka | Dhirodatta, Dhiroddhata, Dhiralalita, Dhiraprashanta | 2 |
| His way with the nayika | Anukula, Dakshina, Shatha, Dhrishta and others | 3 |
| Experience, relation and nature of the nayika | Mugdha, Madhya, Pragalbha and others | 4 |
| Her situation in love | The eight nayikas | 5 |
Each list answers another question. So one woman can be young and shy, a wife, gentle by nature, and waiting tonight for a husband who is late.
# Why a Dancer Needs Them
- They tell you how she sits, looks and walks.
- They keep one character apart from another in a solo.
- They help you to choose the right rasa for a line of song.
> First ask who she is, then with whom, then what has just happened.
`, {old:'nayika-types'});

C('nayaka-personality', 'Nayaka Based on Personality', 'स्वभाव से नायक भेद', 'Four kinds of nayaka by nature.', `
All four names begin with **dhira**, steady. A nayaka may be fierce, charming or quiet, but he is never weak. What differs is the second half of the name.
~verse nayaka
# The Four Types
~slides The four types
@ dhirodatta | Dhirodatta | धीरोदात्त | Steady and noble | nature-dhirodatta
**His nature:** brave, truthful, patient. He does not boast.
**Example:** **Rama**
**How to show him:** even steps, a level gaze, hands that finish each movement.
**Rasa:** vira, with karuna
@ dhiroddhata | Dhiroddhata | धीरोद्धत | Steady and proud | nature-dhiroddhata
**His nature:** powerful, proud, quick to anger, fond of display.
**Example:** **Ravana**, or Duryodhana
**How to show him:** a raised chin, wide stance, sudden glances.
**Rasa:** raudra
@ dhiralalita | Dhiralalita | धीरललित | Steady and charming | nature-dhiralalita
**His nature:** light-hearted, tender, in love with music and art.
**Example:** King **Udayana**, and Krishna in Vrindavan
**How to show him:** easy walk, smiling eyes, a flute or a flower in the hand.
**Rasa:** shringara
@ dhiraprashanta | Dhiraprashanta | धीरप्रशान्त | Steady and calm | nature-dhiraprashanta
**His nature:** peaceful, humble, generous, a man of thought.
**Example:** **Charudatta**, the kind merchant of the play *Mrichchhakatika*
**How to show him:** quiet hands, a soft look, no hurry.
**Rasa:** karuna and shanta
~end
# Whom Bharata Has in Mind
| Kind | The *Natyashastra* gives it to |
| Dhiroddhata | Gods |
| Dhiralalita | Kings |
| Dhirodatta | Ministers and generals |
| Dhiraprashanta | Brahmins and merchants |
The examples of Rama, Ravana and Udayana come from later books on drama.
# The Qualities of a Nayaka
Later writers expect every nayaka to be:
- modest and pleasant to look at
- generous and quick to act
- well spoken and loved by the people
- steady, young and intelligent
- brave, and skilled in the arts
# And Krishna?
Krishna does not fit into one box. He is lalita with the gopis, udatta when he guides Arjuna and uddhata before Kamsa. That is why he is such a gift to a dancer.
> Udatta is noble, uddhata is proud, lalita is charming, prashanta is calm.
`, {old:'nayaka', read:'nayaka'});

C('nayaka-in-relation', 'Nayaka in Relation to Nayika', 'नायिका के सम्बन्ध से नायक', 'The nayaka as husband, lover, faithful or false.', `
The last chapter asked what kind of man he is. This one asks how he treats her. The answer decides whether we smile at him or turn away.
# By Relationship
~slides By relationship
@ pati | Pati | पति | The husband | love-pati
He is married to the nayika. Their love has duty, trust and small daily quarrels.
**How to show him:** at ease beside her, a hand held out without a question.
@ upapati | Upapati | उपपति | The secret lover | love-upapati
He loves a woman to whom he is not married. They meet in hiding.
**How to show him:** quick looks over the shoulder, a finger on the lips.
@ vaishika | Vaishika | वैशिक | The man of pleasure | love-vaishika
He visits courtesans. He knows music, manners and flattery.
**How to show him:** rich dress, a flower at the nose, a practised smile.
~end
# By Behaviour
~slides By behaviour
@ anukula | Anukula | अनुकूल | Faithful to one | love-anukula
He loves one woman and no other. Rama with Sita is the model.
**How to show him:** his attention never leaves her.
@ dakshina | Dakshina | दक्षिण | Kind to all | love-dakshina
He has more than one love and is courteous to each.
**How to show him:** a warm greeting to one side, and an equal one to the other.
@ shatha | Shatha | शठ | The sweet deceiver | love-shatha
He speaks lovingly while he hides that he loves someone else.
**How to show him:** tender words, and eyes that slip away.
@ dhrishta | Dhrishta | धृष्ट | The shameless one | love-dhrishta
He comes back with the marks of another woman and feels no shame.
**How to show him:** he laughs, shrugs and comes nearer when he is sent away.
~end
# By Situation
~slides By situation
@ proshita | Proshita | प्रोषित | Far from home | love-proshita
He is travelling and thinks of her. The cloud in Kalidasa's *Meghaduta* carries the message of such a man.
@ virahi | Virahi | विरही | Separated and suffering | love-virahi
He is apart from her and cannot rest. Rama asks the trees and birds where Sita is.
@ vipralabdha | Vipralabdha | विप्रलब्ध | Disappointed | love-vipralabdha
He came to the meeting place, and she did not. This time it is he who waits.
~end
# Pratinayaka, the Opponent
A story also needs someone who stands against the nayaka. **Ravana** is the **pratinayaka** to Rama. He is powerful and proud, and without him there is no play.
# The Two Together
| She is | Because he is |
| Svadhinabhartrika | Anukula |
| Khandita | Shatha or dhrishta |
| Proshitabhartrika | Proshita |
| Vipralabdha | Absent from the promised place |
> His behaviour is the cause of her mood. Learn the two lists together.
`, {old:'nayaka'});

C('nayika-classifications', 'Nayika Classifications', 'नायिका भेद', 'The nayika by experience, relationship and nature.', `
The nayika is sorted in several ways at once. Take the lists as questions for building a character: how much does she know of love, who is he to her, and how does she behave?
# By Experience
~items nayika-types: mugdha, madhya, pragalbha
# By Relationship
~items nayika-types: svakiya, parakiya, samanya
Where a man has two wives, the books add two more.
~slides Where there are two wives
@ jyeshtha | Jyeshtha | ज्येष्ठा | The one he loves more | kind-jyeshtha
She is sure of him. She may be generous to the other, or proud.
**How to show her:** relaxed shoulders, a smile that knows.
@ kanishtha | Kanishtha | कनिष्ठा | The one he loves less | kind-kanishtha
She sees every small difference in the way he treats them.
**How to show her:** a look that waits, and a hand drawn back.
~end
# By Nature
~items nayika-types: uttama, madhyama, adhama
# The Same Moment, Three Nayikas
| Nayika | He takes her hand |
| Mugdha | She looks at the floor and does not pull away. |
| Madhya | She pulls back, then looks to see if he noticed. |
| Pragalbha | She takes his other hand. |
# The Sakhi
The **sakhi** is the friend. She carries messages, teases, scolds and comforts. In a solo you play her too, and she can say aloud what the nayika cannot.
# Please Note
These categories come from another age and reflect its ideas about women. Dancers use them as ways into a character. They are not rules about real people.
> Experience, relationship, nature. Three questions, one woman.
`, {old:'nayika-types', read:'nayika-types'});

C('ashtanayika', 'Ashtanayika', 'अष्टनायिका', 'Eight nayikas, eight situations in love.', `
**Ashta** is eight. The **ashtanayika** are eight states of a woman in love, named by Bharata and loved ever since by poets, painters and dancers. Each one is a single situation with one clear feeling: where he is, and what she knows.
~verse ashtanayika
# The Eight Nayikas
~items ashtanayika: svadhina, vasaka, viraha, kalaha, khandita, vipra, proshita, abhisar
# Quick Comparison
| Nayika | Where is he? | Her main feeling |
| Svadhinabhartrika | At her side | Delight, pride |
| Vasakasajja | On his way | Happy expectation |
| Virahotkanthita | Late, but faithful | Longing |
| Kalahantarita | Sent away by her | Regret |
| Khandita | Back from another woman | Anger, hurt |
| Vipralabdha | Never came | Disappointment |
| Proshitabhartrika | In a far country | Patient sorrow |
| Abhisarika | She goes to him | Courage |
~html ashtanayika
> The eight are not eight women. One woman can pass through all of them.
`, {old:'ashtanayika', read:'ashtanayika'});

C('nayikas-in-art', 'Nayikas in Art, Literature & Shringara', 'कला, साहित्य और शृङ्गार में नायिका', 'Where you meet the nayikas outside the dance class.', `
The nayikas did not stay in books of theory. Poets gave them words, painters gave them colour and musicians gave them a voice. When you dance one, all of these stand behind you.
~pic nayika-poet | A poet writes of the nayika by lamplight.
# In Literature
| Work | Poet | The nayika in it |
| Gita Govinda | Jayadeva, 12th century | Radha, in almost all her moods |
| Amarushataka | Amaru | Quarrels and tender moments in single verses |
| Meghaduta | Kalidasa | The wife who waits, a Proshitabhartrika |
| Rasamanjari | Bhanudatta | A full catalogue of nayikas and nayakas |
| Rasikapriya | Keshavdas, 16th century | The nayikas in Brajbhasha, a favourite of painters |
| Bihari Satsai | Bihari, 17th century | Tiny couplets full of glances |
# In Painting and Performance
- **Rajput and Pahari painters** made whole series of the eight nayikas. The dark night, snakes and lightning around Abhisarika come from there.
- **Ragamala paintings** joined a raga with a scene, and often with a nayika.
- **Thumri** speaks almost always in the voice of a nayika.
- **Kathak** brings her to life in gat bhav, thumri and ghazal.
~photo abhisar2 | Abhisarika goes out through the dark while lightning flashes.
# Sambhoga Shringara, Love Together
~pic nayika-union | Together: the world is quiet and there is time.
In **sambhoga** the two are together. There is talk, play, a swing in the rain, a garland tied by a clumsy hand. **Svadhinabhartrika** lives here, and Vasakasajja is on the way to it.
# Vipralambha Shringara, Love Apart
~pic nayika-parting | Apart: the same love, with nobody to receive it.
In **vipralambha** they are apart. The books give several reasons: they have not met yet, pride keeps them apart, he has travelled, or fate divides them. **Virahotkanthita, Proshitabhartrika, Vipralabdha, Khandita** and **Kalahantarita** belong here.
Many poets say that love grows deeper in separation, because every small thing then speaks of the beloved.
# Why This Matters to a Dancer
- A painting gives you a pose, a time of day and a colour.
- A poem gives you the thoughts between two gestures.
- A song gives you the time to change slowly from one mood to the next.
# Conclusion
The nayika is a way of looking closely at feeling. Learn her names for the exam. Then listen to a thumri, look at a miniature and ask which of the eight she is at this moment.
> Sambhoga is love together, vipralambha is love apart.
`, {old:'ashtanayika'});

// ---------- 11 ----------
S('taal', 'classical', 'Tala Dasa Prana', 'तालदशप्राण', 'The ten life breaths of taal, explained for a student of Kathak and Hindustani music.');

C('taal-introduction', 'Introduction', 'परिचय', 'What the ten pranas are and why they matter.', `
**Prana** is the breath of life, and *dasha* means ten. The old writers said that a taal is alive because of ten things. Take one away, and only counting is left.
~pic tabla-hands | Taal in the hands: the tabla keeps the cycle that the feet answer.
~verse ten-pranas
The list was written down by theorists of music in later medieval times. Some of the ten are used every day in Hindustani music under other names, and some live on mainly in books and exams. Each chapter tells you which.
# Words You Need First
| Word | Meaning |
| Matra | One beat |
| Avartan | One full cycle |
| Vibhag | A section of the cycle |
| Sam | The first beat |
| Tali | A clap |
| Khali | The empty beat, shown with an open palm |
| Theka | The basic bols of the tabla |
| Laya | The speed |
# The Ten Pranas
| Prana | The question it answers | In your practice |
| Kaala | What is it made of? | Time, measured in matras |
| Marga | How is time shared out? | How many small beats fit one count |
| Kriya | How do the hands show it? | Tali and khali |
| Anga | What are its parts? | Vibhags |
| Graha | Where does the music begin? | On sam, before it or after it |
| Jati | How is a part grouped? | Groups of 3, 4, 5, 7 or 9 |
| Kala | How finely is it divided? | One, two or four syllables a beat |
| Laya | How fast does it go? | Vilambit, madhya, drut |
| Yati | What shape does it have? | How the pace changes in a piece |
| Prastara | In how many ways can it be arranged? | Making tihais and layakari |
~html words
> Kaala, marga, kriya, anga, graha, jati, kala, laya, yati, prastara.
`, {old:'words', read:'ten-pranas'});

C('kaala', 'Kaala', 'काल', 'Time, from the blink of an eye to a full cycle.', `
**Kaala** is time. Music has no body and no colour, so time is the cloth from which it is cut. Before we can count, we need a unit.
# What Is a Kshana?
The smallest unit in the old books is the **kshana**. Imagine a hundred lotus petals laid on top of each other, and a sharp needle pushed through them. The time it takes to pass through one petal is a kshana. Nobody can measure that by ear. It says only that time can be divided further than we can feel.
# The Ladder of Time
| This many | Make one | In kshanas |
| 8 kshana | Lava | 8 |
| 8 lava | Kashtha | 64 |
| 8 kashtha | Nimisha | 512 |
| 8 nimisha | Kala | 4,096 |
| 2 kala | Chaturbhaga | 8,192 |
| 2 chaturbhaga | Anudruta | 16,384 |
| 2 anudruta | Druta | 32,768 |
| 2 druta | Laghu | 65,536 |
| 2 laghu | Guru | 131,072 |
| 3 laghu | Pluta | 196,608 |
| 4 laghu | Kakapada | 262,144 |
# The Units You Can Count
The first units are too small to use. From **anudruta** on, you can count them with the hand.
| Unit | Counts |
| Anudruta | 1 |
| Druta | 2 |
| Laghu | 4 |
| Guru | 8 |
| Pluta | 12 |
| Kakapada | 16 |
Books give other ladders too, so name your source in an exam.
# In Hindustani Music
We do not use this ladder today. Our unit is the **matra**. Its length depends on the laya, but once chosen it must stay equal from the first beat to the last.
# Try It
Open the [taal practice page](taal.html), choose Teentaal and set 60 beats a minute. Clap for one minute. Then switch off the sound for a cycle and see whether you still meet it on sam.
> Kaala is time itself. The matra is the piece of it that we count.
`, {});

C('marga', 'Marga', 'मार्ग', 'How many small units fit into one count.', `
**Marga** means path. It tells us how many small units, called **kalas** or matras, are given to each action of the hand. The more units there are, the wider and slower the path.
# The Six Margas
| Marga | Units to one count | Feels like |
| Dakshina | 8 | Very wide and slow |
| Vartika | 4 | Wide |
| Chitra | 2 | Medium |
| Chitratara | 1 | One unit to one count |
| Chitratama | 1/2 | Two counts to one unit |
| Atichitratama | 1/4 | Four counts to one unit |
Dakshina, Vartika and Chitra are the old ones, already known to Bharata. The others came later.
# How to Work It Out
Take a pattern of 4 counts.
- In **Chitra** it needs 4 × 2 = **8** units.
- In **Vartika** it needs 4 × 4 = **16** units.
- In **Dakshina** it needs 4 × 8 = **32** units.
The pattern is the same. Only the road is longer.
# In Hindustani Music
The name marga is not used by tabla players today. The idea is. In an **ati vilambit** Ektaal, each beat is so long that the tabla fills it with four smaller ones. A student can count those four and never get lost.
# Try It
Clap 4 slow beats. Say *1 2* inside each beat, then *1 2 3 4*, then eight numbers. The clap must not move.
> Marga is the width of the road, not the speed of the traveller.
`, {});

C('kriya', 'Kriya', 'क्रिया', 'Actions of the hand, sounded and silent.', `
**Kriya** means action. Taal cannot be seen, so the hand makes it visible. Some actions can be heard and some cannot.
- **Sashabda**, with sound
- **Nishabda**, without sound
You use both each day. **Tali** is sashabda and **khali** is nishabda.
~pic guru-student | A student learns to show the taal by hand before the feet begin.
# Marga Kriya, the Old System
## With Sound
| Kriya | How it is done |
| Dhruva | A snap of thumb and finger while the hand comes down |
| Shamya | The left hand strikes the right |
| Tala | The right hand strikes the left |
| Sannipata | Both hands meet equally |
## Without Sound
| Kriya | How it is done |
| Avapa | Fold the fingers in, palm up |
| Nishkrama | Open the fingers, palm down |
| Vikshepa | Move the open hand to the right |
| Pravesha | Bring it back and fold the fingers |
# Deshi Kriya, the Later System
One action has sound: **Dhruvaka**, a snap or beat. Seven are silent.
| Kriya | How it is done |
| Sarpini | The hand glides to the left |
| Krishya | The hand glides to the right |
| Padmini | The palm turns down |
| Visarjita | The palm goes outward |
| Vikshipta | The fingers close in |
| Pataka | The hand goes up |
| Patita | The hand comes down |
The old and the later system together have **16** kriyas: **5** with sound and **11** silent.
# In Kathak
We need only a few of them. In Teentaal you clap on 1, 5 and 13 and show khali on 9. The fingers count the beats between.
On this site's [taal practice page](taal.html) the hands show it for each taal, with the right palm turned up in khali and the thumb touching its own fingers.
# Try It
Say the theka of Teentaal and show tali and khali. Then keep the hand going and stop speaking. Can you still say which beat it is?
> Tali is heard, khali is seen. Both are kriya.
`, {old:'ten-pranas'});

C('anga', 'Anga', 'अंग', 'The parts from which a taal is built.', `
**Anga** means limb. A body has limbs, and a taal has parts. In Hindustani music they are called **vibhags**.
# Vibhags of the Taals You Know
| Taal | Matras | Vibhags |
| Teentaal | 16 | 4 + 4 + 4 + 4 |
| Jhaptaal | 10 | 2 + 3 + 2 + 3 |
| Ektaal | 12 | 2 + 2 + 2 + 2 + 2 + 2 |
| Rupak | 7 | 3 + 2 + 2 |
| Dhamaar | 14 | 5 + 2 + 3 + 4 |
| Dadra | 6 | 3 + 3 |
| Keherwa | 8 | 4 + 4 |
# The Six Angas of the Old Books
| Anga | Counts |
| Anudruta | 1 |
| Druta | 2 |
| Laghu | 4, or by jati 3, 4, 5, 7 or 9 |
| Guru | 8 |
| Pluta | 12 |
| Kakapada | 16 |
Kathak and tabla do not name them today, but exam papers on theory still may.
# Building a Taal from Its Parts
- 4 + 4 + 4 + 4 gives the steady walk of **Teentaal**.
- 2 + 3 + 2 + 3 gives the gentle limp of **Jhaptaal**.
- 3 + 2 + 2 gives **Rupak**, which even begins with khali.
Two taals can have the same number of beats and feel quite different. **Ektaal** and **Chautaal** both have 12. The parts, the bols and the drum make the difference.
# Try It
Walk Jhaptaal through the room: 2 steps, 3 steps, 2 steps, 3 steps, with a small stop at each new vibhag.
> The same number of beats, cut in another way, is another taal.
`, {old:'ten-pranas'});

C('graha', 'Graha', 'ग्रह', 'Where the music takes hold of the taal.', `
**Graha** means grasping. A song or a piece does not have to begin on the first beat. Graha tells us where it takes hold of the taal.
# The Two Kinds
**Sama graha:** the piece begins on **sam**, exactly with the taal.
**Vishama graha:** it begins somewhere else. There are two ways.
- **Atita**, or ateet: the melody or phrase arrives **after** the beat has passed
- **Anagata**, or anaghat: it arrives **before** the beat
| Graha | Where it lands | How it feels |
| Sama | On sam | Settled |
| Atita | Just after sam | Held back, teasing |
| Anagata | Just before sam | Surprising, eager |
Teachers do not all use atit and anagat in the same way. Follow the use in your class.
# In Kathak
Most thumris and bandishes start in the middle of the cycle, very often on beat 9 of Teentaal, and come home to sam. Dancers also land a tihai a moment early or late on purpose, so that the audience holds its breath.
# Try It
Set Teentaal at a medium speed. Say *dha* on beat 1 four times. Then say it half a beat after the clap, and then half a beat before. Always go back to a clean sam at the end.
> You may play with sam only when you always know where it is.
`, {old:'theka'});

C('jati', 'Jati', 'जाति', 'Groups of three, four, five, seven and nine.', `
**Jati** means kind or family. In rhythm it is the size of the group in which we count. Say *takita* and you are in three. Say *takadimi* and you are in four.
# The Five Jatis
| Jati | Counts | A way to say it |
| Tisra | 3 | ta ki ta |
| Chaturasra | 4 | ta ka di mi |
| Khanda | 5 | ta ka ta ki ta |
| Misra | 7 | ta ki ta ta ka di mi |
| Sankirna | 9 | ta ka di mi ta ka ta ki ta |
Tisra and chaturasra are the two basic ones. The others grow from them: khanda is 2 + 3, misra is 3 + 4 and sankirna is 4 + 5.
# In Kathak
- A **tisra jati** tukra inside Teentaal makes the feet run in threes over a beat of four.
- **Aad laya**, 1½ to a beat, is felt in threes.
- **Jhaptaal** has the feeling of five, and **Rupak** of seven.
# Try It
Clap 12 steady beats. First stress each third clap, then each fourth. After 12, both patterns meet again on 1.
> Three and four are the roots. Five, seven and nine are their children.
`, {old:'ten-pranas'});

C('kala', 'Kala', 'कला', 'How finely each beat is divided.', `
**Kala** here means a small part. It tells how many units go to one kriya of the hand. Do not mix it up with **kaala**, which is time itself.
# Three Stages
| Name | Units to one kriya | In Kathak |
| Ekakala | 1 | Ekgun, or thah |
| Dvikala | 2 | Dugun |
| Chaturkala | 4 | Chaugun |
The clap stays where it is. What changes is how much you put between two claps.
# With the Bols of Teentaal
| Beat | 1 | 2 | 3 | 4 |
| Ekgun | dha | dhin | dhin | dha |
| Dugun | dha dhin | dhin dha | dha dhin | dhin dha |
| Chaugun | dha dhin dhin dha | dha dhin dhin dha | dha tin tin ta | ta dhin dhin dha |
In dugun the whole theka passes twice in one cycle, and in chaugun four times.
# Marga or Kala?
They look alike. **Marga** speaks of the width of each count in a whole composition. **Kala** speaks of the small divisions inside it. In class, both ideas appear as **layakari**.
# Try It
Dance tatkar in Teentaal: one cycle in ekgun, one in dugun, one in chaugun, and back again. The hand of a friend, or the [taal practice page](taal.html), should not change speed at all.
> The beat stands still. The steps inside it multiply.
`, {old:'laya'});

C('laya', 'Laya', 'लय', 'The speed that flows between the beats.', `
**Laya** is rest or flow. It is the even space between one beat and the next. Wide spaces make a slow laya, and narrow ones a fast laya. **Even** is the word to remember.
# The Three Layas
| Laya | Speed | On our practice page | In Kathak |
| Vilambit | Slow | Up to about 60 beats a minute | Thaat, aamad |
| Madhya | Medium | About 60 to 150 | Tukra, gat nikas |
| Drut | Fast | About 150 and more | Tatkar, ladi, chakkars |
The numbers are a rough guide. Musicians feel the laya and do not measure it.
# Practise with a Steady Beat
- Open the [taal practice page](taal.html) and begin slower than you think you need.
- Dance for two minutes without a mistake, then go up by five beats a minute.
- When the sound of the feet becomes unclear, go back by ten.
- End slowly, so that the body remembers the clean version.
# Laya or Kala?
| Laya | Kala, or layakari |
| The beat itself becomes faster or slower | The beat stays, and more steps fit inside |
| The whole group must agree | One dancer can do it alone |
~html laya
> Speed is easy. Evenness is the art.
`, {old:'laya', read:'laya'});

C('yati', 'Yati', 'यति', 'The shape of the flow, from river to drum.', `
**Yati** is the shape that a piece draws in time. Does it stay the same, get narrower or widen out? The old writers chose pictures for this that nobody forgets.
# The Six Yatis
| Yati | Picture | What happens |
| Sama | An even road | The same from beginning to end |
| Gopuchcha | A cow's tail | Wide first, then narrow |
| Srotovaha | A river | Narrow first, then wide |
| Damaru | Shiva's hourglass drum | Wide, narrow, wide |
| Mridanga | A barrel drum | Narrow, wide, narrow |
| Vishama | An uneven road | No regular order |
Some books turn the tail and the river round, because they think of the speed and not of the length of the phrases. Say what you mean by wide.
# Seen in Syllables
**Gopuchcha:**
- ta ka di mi ta ki ta
- ta ka di mi ta
- ta ka di mi
- ta ka
- ta
**Srotovaha** is the same, read from the bottom to the top.
# In Kathak
A **paran** or **tukra** may shorten its phrases before the tihai. The audience feels the pull toward sam even without knowing the word gopuchcha. A tatkar that grows from ekgun to chaugun and comes back has a yati too.
# Try It
Recite *ta ka di mi* four times, *ta ki ta* three times, *ta ka* twice and *ta* once, and land on sam.
> The tail narrows, the river widens, and Shiva's drum is thin in the middle.
`, {old:'ten-pranas'});

C('prastara', 'Prastara', 'प्रस्तार', 'All the ways to spread out the same number of beats.', `
**Prastara** means spreading out. Take a number of beats and ask in how many ways it can be arranged. It is mathematics with sound.
# A Small Example
Take **7** beats.
- 3 + 4
- 4 + 3
- 2 + 5
- 1 + 6
All of them fill the same time, and each has its own swing.
Now fill **4** counts using only parts of 1, 2 and 4. There are exactly six ways: 4, 2 + 2, 2 + 1 + 1, 1 + 2 + 1, 1 + 1 + 2 and 1 + 1 + 1 + 1.
# The Ten Kinds in the Books
Theorists worked out methods to list, count and find such patterns.
| Name | What it does |
| Nashta | Finds a lost pattern when you know its number |
| Uddishta | Finds the number when you know the pattern |
| Patala | Counts how often each part appears |
| Druta meru | A table of patterns by drutas |
| Laghu meru | A table of patterns by laghus |
| Guru meru | A table of patterns by gurus |
| Pluta meru | A table of patterns by plutas |
| Samyoga meru | A table of the parts combined |
| Khanda prastara | Patterns made from fixed pieces |
| Yati prastara | Patterns arranged by yati |
You need to know that they exist. Nobody asks a dancer to calculate them on stage.
# In Kathak
Every **tihai** is a small prastara. You have some beats left before sam, and you must fill them with three equal phrases and two equal pauses.
**An example in Teentaal:** a phrase of 5 beats, three times, with a pause of 1 beat between them, takes 5 + 1 + 5 + 1 + 5 = **17** beats. Start on sam, and the last beat falls exactly on the next sam.
# Try It
Find a tihai with a phrase of 3 beats and a pause of 1. How long is it? On which beat must you start so that it ends on sam? *It is 11 beats long, so start on beat 7.*
> The same time can be filled in many ways. Choosing one is composing.
`, {old:'ten-pranas'});
HUB.list.at(-1).quiz = [
['Which of these is the smallest unit of time in the old books?',['Kshana','Laghu','Matra'],0,'It is pictured as a needle that passes through one lotus petal.'],
['How many counts does a laghu have in the ladder of time?',['1','4','16'],1,'Anudruta has 1, druta 2 and laghu 4.'],
['How are the vibhags of Jhaptaal divided?',['3 + 2 + 2','2 + 3 + 2 + 3','4 + 4'],1,'3 + 2 + 2 is Rupak, and 4 + 4 is Keherwa.'],
['What does sama graha mean?',['The piece begins on sam','The piece is fast','The piece has no khali'],0,'Vishama graha begins before or after it.'],
['What is misra jati made of?',['2 + 3','3 + 4','4 + 5'],1,'It has seven counts.'],
['Which yati widens like a river?',['Gopuchcha','Srotovaha','Sama'],1,'Gopuchcha narrows like a cow\'s tail.'],
['A phrase of 3 beats, three times, with pauses of 1 beat: how long is the tihai?',['9 beats','11 beats','12 beats'],1,'3 + 1 + 3 + 1 + 3 makes 11.']];

// ---------- Kathak in practice: chapters of our own that stand beside the eleven sections ----------
S('more', 'classical', 'Kathak in Practice', 'कथक अभ्यास', 'The history of Kathak, the pieces of a recital, padhant, theka, music and dress.');
HUB.list.at(-1).extra = true;
for (const [id, name, hi, line, items] of [
 ['history', 'History of Kathak', 'कथक का इतिहास', 'From the storytellers to the modern stage.'],
 ['what-makes-kathak', 'What Makes Kathak', 'कथक की विशेषताएँ', 'The features that tell you at once that it is Kathak.'],
 ['order', 'The Order of a Recital', 'प्रस्तुति क्रम', 'The pieces of a Kathak recital, from vandana to ladi.', 1],
 ['nritta-pieces', 'Nritta: the Pieces', 'नृत्त के अंग', 'Tatkar, tukra, paran, tihai and the others.', 1],
 ['story-pieces', 'Nritya: the Pieces', 'नृत्य के अंग', 'Gat, kavitt, thumri, bhajan and tarana.', 1],
 ['padhant', 'Padhant', 'पढ़न्त', 'Speaking the bols before dancing them.'],
 ['music-dress', 'Music, Ghungroo and Dress', 'संगीत, घुँघरू और वेशभूषा', 'What you hear and what the dancer wears.'],
 ['words', 'The Words of Taal', 'ताल की शब्दावली', 'Matra, vibhag, sam, tali, khali and avartan.', 1],
 ['theka', 'Theka', 'ठेका', 'The bols of the tabla that carry the taal.'],
 ['layakari', 'Laya and Layakari', 'लय और लयकारी', 'Fitting more steps into the same beat.'],
 ['using-hands', 'Using the Hands', 'हस्त विनियोग', 'One hasta, many meanings.']]) {
  const k = id === 'layakari' ? 'laya' : id;
  C(id, name, hi, line, `~def ${k}\n${k === 'laya' ? '' : `~verse ${k}\n`}${items ? `# The Parts, One by One\n~items ${k}\n` : ''}~html ${k}\n~recap ${k}`, {old:k, read:k});
}
}
