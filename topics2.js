// Topics the examination syllabus asks for and the library does not have, 2 of 4: the lives.
// Dates that the sources give differently are marked so in the text. src: where the facts were checked.
{
const S = (id, name, hi, blurb, cover) => { HUB.section(id, 'syllabus', name, hi, blurb); Object.assign(HUB.list.at(-1), {course:true, cover}); };
const WIKI = (n, a) => [n + ', Wikipedia', 'https://en.wikipedia.org/wiki/' + a];
const C = (id, name, hi, line, text, src) => HUB.chapter(id, name, hi, line, text, {src});

S('jivani', 'Lives in Kathak', 'जीवनी', 'The gurus, dancers, patrons and saint poets whose lives the examinations ask you to tell.', 'guru-student');

C('bindadin-maharaj', 'Pt. Bindadin Maharaj', 'पं. बिन्दादीन महाराज', 'The dancer and poet of the Lucknow gharana.', `
**Pt. Bindadin Maharaj** gave Kathak its voice of love and devotion. He was a dancer, a singer and a poet, and the thumris he wrote are still danced today.
~photo rumi | The Rumi Darwaza in Lucknow, the city of Bindadin Maharaj.
# At a Glance
| Born | 1830, in Handia, in today's Uttar Pradesh |
| Died | 1918 |
| Gharana | Lucknow |
| Gurus | his father Durga Prasad and his uncle Thakur Prasad |
| Brother | Pt. Kalika Prasad |
| Known for | about 1,500 thumris, and abhinaya |
# His Life
Training began when he was **nine**. For years, it is told, he practised little more than the basic *tigda digdig* until it was perfect. At about twelve he danced before **Nawab Wajid Ali Shah**. The family tells how the boy matched the great pakhawaj player Kudau Singh, beat for beat.
After 1857 the court of Lucknow was gone, and the brothers kept the art alive by teaching. Bindadin was a devotee of Krishna and lived simply. He had no children, and he trained his brother's sons as his own.
# His Work
- He composed **thumris, dadras and bhajans** in which Radha and Krishna speak in the plain language of the heart.
- He built the **nazakat** of Lucknow, its delicacy, and gave the face and the eyes their great role.
- With Kalika Prasad he shaped the style so strongly that people speak of the **Kalka-Bindadin gharana**.
# What Remains
The house of the brothers in Lucknow, the **Kalka-Bindadin ki Dyodhi**, is now a museum of Kathak.
> Bindadin wrote the words, Kalika held the laya, and together they are the Lucknow gharana.
`, [WIKI('Bindadin Maharaj', 'Bindadin_Maharaj')]);

C('kalika-prasad', 'Pt. Kalika Prasad', 'पं. कालिका प्रसाद', 'The master of laya, and the father of three masters.', `
**Pt. Kalika Prasad**, also written Kalka Prasad, was the younger brother of Bindadin Maharaj. People remember Bindadin for abhinaya and Kalika Prasad for **laya**.
~photo tabla | Kalika Prasad knew the drum as well as the dance.
# At a Glance
| Lived | 1842 to 1913 |
| Gharana | Lucknow |
| Father | Durga Prasad |
| Brother | Pt. Bindadin Maharaj |
| Sons | Achchan, Lachhu and Shambhu Maharaj |
| Known for | command of taal and layakari |
# His Life
He was born into a family of dancers and learned from his father and his uncle Thakur Prasad. He also spent part of his life in **Banaras**. The two brothers danced and taught together, and their names became one word: *Kalka-Bindadin*.
# His Art
- He was at home in many taals and danced difficult layakari with ease.
- He played the tabla and pakhawaj well, so his footwork answered the drum like an equal.
- His laya gave a firm frame to his brother's songs.
# His Gift to Kathak
His greatest gift was his three sons.
- **Jagannath**, called **Achchan Maharaj**
- **Baijnath**, called **Lachhu Maharaj**
- **Shambhunath**, called **Shambhu Maharaj**
Each found a style of his own, and through them the gharana reached the whole of India. Birju Maharaj was his grandson.
> Kalika Prasad: laya. Father of Achchan, Lachhu and Shambhu, grandfather of Birju.
`, [['Nad Sadhna, lives of dancers','https://nadsadhna.com/indian-music/dance-forms/biography-of-indian-dancers/']]);

C('hari-hanuman-prasad', 'Pt. Hari Prasad and Pt. Hanuman Prasad', 'पं. हरि प्रसाद और पं. हनुमान प्रसाद', 'The two brothers of Jaipur who danced as one.', `
**Hari Prasad** and **Hanuman Prasad** were brothers of the **Jaipur gharana**, sons of **Dulhaji**. They danced together so beautifully that people called them **Devpari ki jodi**, a pair from the world of the gods.
~photo hawa | The Hawa Mahal in Jaipur. Both brothers served in this city.
# At a Glance
| Gharana | Jaipur |
| Father | Dulhaji |
| Place | the Gunijankhana, the house of artists of the Jaipur court |
| Together | known as Devpari ki jodi |
~slides The two brothers
@ hari-prasad | Pt. Hari Prasad | पं. हरि प्रसाद | strength and flight
He was the master of **tandava**. He was famous for his **akash chari**, movements in the air, and for his fast turns. He had no children.
**In one line:** the power of Jaipur.
@ hanuman-prasad | Pt. Hanuman Prasad | पं. हनुमान प्रसाद | grace and devotion
He was the master of **lasya**. He was a deeply devout man, and his bhava came from prayer. His sons **Mohanlal, Chiranjilal and Narayan Prasad** all became dancers.
**In one line:** the devotion of Jaipur.
~end
# Why They Are Remembered
- Seen together, they showed **tandava and lasya side by side** on one stage.
- They proved that Jaipur is more than speed and power. Bhava has its place there too.
- Through Hanuman Prasad's sons and pupils the line goes on to **Kundanlal Gangani** and **Durga Lal's** generation.
# Please Note
There was another Hanuman Prasad, of the **Banaras** gharana (1872 to 1952). In an examination write "of the Jaipur gharana", so that there is no mistake.
> Hari is tandava, Hanuman is lasya, and Dulhaji is their father.
`, [['Nad Sadhna, Jaipur gharana','https://nadsadhna.com/indian-music/dance-gharanas/jaipur-gharana/']]);

C('achchan-maharaj', 'Pt. Achchan Maharaj', 'पं. अच्छन महाराज', 'The eldest son, who carried Lucknow to the royal courts.', `
**Pt. Achchan Maharaj**, whose real name was **Jagannath**, was the eldest son of Kalika Prasad. Many dancers of his time thought him the most complete Kathak artist they had seen.
~photo lucknow | A dancer of the Lucknow gharana today.
# At a Glance
| Real name | Jagannath Prasad |
| Born | in Lamuha, Sultanpur district |
| Died | 1946 or 1947. Sources differ. |
| Gharana | Lucknow |
| Gurus | his uncle Bindadin and his father Kalika Prasad |
| Son | Pt. Birju Maharaj |
# His Life
He grew up under the strict care of Bindadin Maharaj. When he was grown he served in princely courts, among them **Rampur** and **Raigarh**, and he also danced in **Nepal**. Later he taught in Delhi. He died when his son Birju was only about nine years old.
# His Art
- He had a heavy body, yet he moved as lightly as a feather. This is what people who saw him say first.
- He mastered both sides of Kathak, nritta and abhinaya, and rare taals as well.
- His **gat** was admired above all: a small walk, a glance, and the story was there.
# His Pupils
He trained his brothers **Lachhu** and **Shambhu**, his son **Birju**, and dancers of the Raigarh court such as Kartik Ram and Kalyandas.
> Achchan is Jagannath: eldest son of Kalika Prasad, and father of Birju Maharaj.
`, [['Nad Sadhna, lives of dancers','https://nadsadhna.com/indian-music/dance-forms/biography-of-indian-dancers/']]);

C('lachhu-maharaj', 'Pt. Lachhu Maharaj', 'पं. लच्छू महाराज', 'The brother who took Kathak to the cinema and the ballet.', `
**Pt. Lachhu Maharaj**, whose real name was **Baijnath**, was the second son of Kalika Prasad. He showed millions of people who had never sat in a concert what Kathak can say.
~pic theatre-built | He thought in groups, scenes and stories, as a choreographer does.
# At a Glance
| Real name | Baijnath Prasad |
| Lived | 1 September 1901 to 19 July 1978 |
| Gharana | Lucknow |
| Gurus | his uncle Bindadin, and then his brother Achchan |
| Award | Sangeet Natak Akademi Award, 1957 |
| Known for | lasya, choreography, films |
# His Life
He learned for about ten years with Bindadin Maharaj. Then he moved to **Bombay**, where the film world was growing. In later years he returned to Lucknow and became the founder director of the state's **Kathak Kendra**.
# His Work in Films
- **Mahal**, 1949
- **Mughal-e-Azam**, 1960
- **Pakeezah**, 1972
He gave film heroines real gats, real glances and real grace, at a time when film dance often had none.
# His Work for the Stage
He made dance dramas such as **Goutam Buddha** and **Chandravali**, with many dancers moving as one picture.
# His Style
His Kathak was the most **lasya** of the three brothers: soft, flowing, with fine movements of wrist, neck and eye.
> Lachhu is Baijnath: films, ballets, and lasya.
`, [WIKI('Lachhu Maharaj', 'Lachhu_Maharaj_(dancer)')]);

C('shambhu-maharaj', 'Pt. Shambhu Maharaj', 'पं. शम्भू महाराज', 'The great master of abhinaya.', `
**Pt. Shambhu Maharaj**, whose real name was **Shambhunath**, was the youngest son of Kalika Prasad. For many people he is the greatest abhinaya artist that Kathak has had. He could sit on the floor, sing one line of a thumri, and show it in twenty ways without repeating himself.
~photo face | One line of a song, and the face says the rest.
# At a Glance
| Real name | Shambhunath Mishra |
| Lived | 1910 (some say 1907) to 4 November 1970 |
| Gharana | Lucknow |
| Gurus | his uncle Bindadin and his brother Achchan |
| Honours | Padma Shri in the 1950s, Sangeet Natak Akademi Fellowship 1967 |
| Known for | seated abhinaya, thumri, bhava batana |
# His Life
He also learned Hindustani singing, and that is why word and gesture were one in his art. In **1952** he joined the **Bharatiya Kala Kendra** in Delhi and headed its Kathak department. There he taught a whole generation.
# His View of Dance
He held that **bhava** is the soul of Kathak. Speed and long tatkar without feeling did not impress him.
# His Pupils
- Pt. Birju Maharaj, his nephew
- Kumudini Lakhia
- Damayanti Joshi
- Maya Rao
- Uma Sharma
- his son Krishna Mohan
> Shambhu is abhinaya: one line of thumri, and a hundred shades.
`, [WIKI('Shambhu Maharaj', 'Shambhu_Maharaj')]);

C('birju-maharaj', 'Pt. Birju Maharaj', 'पं. बिरजू महाराज', 'The face of Kathak for more than half a century.', `
**Pt. Birju Maharaj** made the whole world know the word Kathak. His real name was **Brijmohan Nath Mishra**. He was a dancer, a singer, a drummer, a poet, a painter and above all a teacher.
~photo birju | Pt. Birju Maharaj.
# At a Glance
| Real name | Brijmohan Nath Mishra |
| Lived | 4 February 1938 to January 2022 |
| Born in | Handia, in today's Uttar Pradesh |
| Gharana | Lucknow |
| Father | Pt. Achchan Maharaj |
| Gurus | his father, and his uncles Lachhu and Shambhu Maharaj |
| School | Kalashram, Delhi |
# His Life
As a small child he already danced beside his father. When he was about nine his father died, and his uncles took over his training. At about **fourteen** he was teaching at Sangeet Bharati in Delhi. He later taught at the Bharatiya Kala Kendra and headed the faculty of the **Kathak Kendra** until he retired in 1998. Then he opened his own school, **Kalashram**.
# His Art
- He heard rhythm everywhere: in a telephone, in birds, in a train. He turned such sounds into **ladis and tihais** that children understand at once.
- He made large **group works** and dance dramas, and proved that Kathak is not only a solo art.
- He was a fine **thumri** singer and played tabla, pakhawaj and naal.
- In films he composed for Satyajit Ray's *Shatranj Ke Khilari*, and later for *Devdas*, *Vishwaroopam* and *Bajirao Mastani*.
# Honours
| 1964 | Sangeet Natak Akademi Award |
| 1986 | Padma Vibhushan |
| 1987 | Kalidas Samman |
| 2012 | National Film Award, for Vishwaroopam |
| 2016 | Filmfare Award, for Bajirao Mastani |
# His Pupils
**Saswati Sen** worked with him for decades. His sons **Jaikishan** and **Deepak Maharaj** and his daughter **Mamta Maharaj** also carry on the line.
> Brijmohan Nath Mishra: son of Achchan, nephew of Lachhu and Shambhu, founder of Kalashram.
`, [WIKI('Birju Maharaj', 'Birju_Maharaj')]);

C('narayan-prasad', 'Pt. Narayan Prasad', 'पं. नारायण प्रसाद', 'The devotional voice of Jaipur.', `
**Pt. Narayan Prasad** was the youngest son of Hanuman Prasad of the Jaipur gharana. From his father he had **bhakti**, and from the family he had fire and rhythm.
~photo gangani | A dancer in the Jaipur style.
# At a Glance
| Lived | 1908 to 1958 |
| Gharana | Jaipur |
| Father | Pt. Hanuman Prasad |
| Title | Nrityacharya, 1957 |
| Sons | Charan Girdhar Chand and Tej Prakash |
| Known for | kavitt, bhajan, powerful layakari |
# His Life
He began to learn at **eight**. He danced at many princely courts and became part of the artists' house of the Jaipur court, as his father had been. Later he also taught in Delhi.
# His Art
- He recited and danced **kavitts** so clearly that the audience saw the poem.
- He sang **bhajans** and danced them with true devotion.
- He played both **tabla and pakhawaj**, and that gave his parans their weight.
# His Pupils
His nephew **Kundanlal Gangani** learned from him, and so did his sons. He was also invited to the court of Raigarh.
> Son of Hanuman Prasad, guru of Kundanlal Gangani, master of the kavitt.
`, [['Nad Sadhna, lives of dancers','https://nadsadhna.com/indian-music/dance-forms/biography-of-indian-dancers/']]);

C('jailal', 'Pt. Jailal', 'पं. जयलाल', 'The lion of laya in the Jaipur gharana.', `
**Pt. Jailal** was one of the strongest dancers the Jaipur gharana has known. He was a drummer as well as a dancer, and rhythm was his kingdom.
~photo pakhawaj | The pakhawaj, whose deep bols fill the parans of Jaipur.
# At a Glance
| Lived | 1885 to 1949 |
| Gharana | Jaipur |
| Father | Chunnilal |
| Brother | Pt. Sundar Prasad |
| Children | Ram Gopal and Jai Kumari, both dancers |
| Known for | difficult layakari, parans, tabla and pakhawaj |
# His Life
He served at many courts: **Jaipur, Jodhpur, Sikar, Raigarh, Maihar** and **Nepal**. At Raigarh he taught the young dancers of Raja Chakradhar Singh. In his last years he lived in **Calcutta**, where he taught and where he died.
# His Art
- He danced long **parans** and **chakkardars** with great force and exact timing.
- He could take a composition through one laya after another without losing sam.
- His tatkar was famous for its clean, even sound.
# His Gift to Kathak
He carried the Jaipur style to the east of India. His daughter **Jai Kumari** was among the first women to dance the bold Jaipur repertoire in public, and his son **Ram Gopal** became a well known teacher in Calcutta.
> Son of Chunnilal, brother of Sundar Prasad, king of laya.
`, [['Nad Sadhna, lives of dancers','https://nadsadhna.com/indian-music/dance-forms/biography-of-indian-dancers/']]);

C('sundar-prasad', 'Pt. Sundar Prasad', 'पं. सुन्दर प्रसाद', 'The Jaipur master who taught in Bombay, Madras and Delhi.', `
**Pt. Sundar Prasad** belonged to Jaipur by birth and also learned in Lucknow. He gave most of his life to teaching, and through his pupils the Jaipur gharana reached modern India.
~pic guru-student | He was a teacher first.
# At a Glance
| Died | 29 May 1970 |
| Gharana | Jaipur |
| Father | Chunnilal |
| Brother | Pt. Jailal |
| Gurus | his father, and Pt. Bindadin Maharaj of Lucknow |
| Award | Sangeet Natak Akademi Award, late 1950s |
# His Life
He grew up with Jaipur's strong nritta. Then he became a pupil of **Bindadin Maharaj** and took in the bhava of Lucknow. In the 1930s he opened a school in **Bombay** and named it after his guru, the *Maharaj Bindadin School of Kathak*. He worked there for many years. He also taught in Madras, and from **1958** in Delhi, at the Bharatiya Kala Kendra.
# His Teaching
- Clean **tatkar** before everything else.
- Exact **padhant**: first say it, then dance it.
- Technique from Jaipur, feeling from Lucknow.
# His Pupils
- Mohanrao Kalyanpurkar
- Pt. Durga Lal
- Roshan Kumari
- Puru Dadheech
> Jaipur by birth, Lucknow by training, and teacher of Durga Lal.
`, [WIKI('Sunder Prasad', 'Sunder_Prasad')]);

C('mohanrao-kalyanpurkar', 'Guru Mohanrao Kalyanpurkar', 'गुरु मोहनराव कल्याणपुरकर', 'The scholar who learned from two gharanas.', `
**Guru Mohanrao Kalyanpurkar**, also written Kallianpurkar, was not born into a family of Kathak dancers. He came to it by love, learned from the best of two gharanas, and became one of its finest teachers and thinkers.
~pic sage-writing | He wanted Kathak to have clear terms and clear reasons.
# At a Glance
| Lived | 12 August 1913 to 1 December 1985 |
| Gurus | Sundar Prasad of Jaipur, Achchan and Shambhu Maharaj of Lucknow |
| Taught at | Marris College of Music, Lucknow, from 1939 to 1967 |
| Awards | Sangeet Natak Akademi Award 1962, and honours from Karnataka and Uttar Pradesh |
| Known for | teaching, theory, choreography |
# His Life
He came from Karnataka. After his training he joined the **Marris College** in Lucknow, now the Bhatkhande university, and taught there for almost thirty years. He died in Hubli.
# His Work
- He taught Kathak **in a classroom**, step by step, with terms and theory. At that time most gurus taught only inside the family.
- He joined Jaipur's rhythm and Lucknow's bhava, and did not count himself as belonging to only one gharana.
- He made ballets on Sanskrit themes: **Shakuntala, Meghadoot** and **Malati Madhav**.
# His Pupils
The best known is **Rohini Bhate** of Pune, herself a great teacher and writer on Kathak.
> Two gharanas, one classroom, and theory beside practice.
`, [WIKI('Mohanrao Kallianpurkar', 'Mohan_Rao_Kallianpurkar')]);

C('kundanlal-gangani', 'Guru Kundanlal Gangani', 'गुरु कुन्दनलाल गंगानी', 'The teacher of the Jaipur gharana in Delhi.', `
**Guru Kundanlal Gangani** brought the Jaipur gharana into the big teaching institutions. Many of the best known Jaipur dancers of today learned from him or from his pupils.
~photo duo | Two dancers in the Jaipur line.
# At a Glance
| Born | 1926, in Sujangarh, Churu district, Rajasthan |
| Died | 16 July 1984 |
| Gharana | Jaipur |
| Guru | his mother's brother, Pt. Narayan Prasad |
| Taught at | the university in Baroda, and Kathak Kendra, Delhi |
| Son | Rajendra Gangani |
# His Life
He was still a child when he danced at the court of **Raigarh**, at about eleven. In 1953 he began to teach at the university in **Baroda**. In **1970** he came to the **Kathak Kendra** in Delhi as its guru for the Jaipur gharana, and stayed there until he died.
# His Art
- He made hundreds of **bandishes**: tukdas, parans, tihais and kavitts, which are danced everywhere today.
- He loved **bhajans** and danced and sang them with devotion.
- He taught the bold line of Jaipur with straight arms, strong tatkar and clear chakkars.
# His Pupils
- **Rajendra Gangani**, his son
- **Prerana Shrimali**
> Nephew of Narayan Prasad, father of Rajendra Gangani, Jaipur's voice at Kathak Kendra.
`, [['Indianetzone, Kundan Lal Gangani','https://indianetzone.com/guru_kundan_lal_gangani_indian_dancer']]);

C('durga-lal', 'Pt. Durga Lal', 'पं. दुर्गा लाल', 'The star of Jaipur who died too young.', `
**Pt. Durga Lal** danced with a speed and a joy that nobody who saw him forgets. He was only about 41 when he died.
~photo rounds3 | Chakkars, the turns for which Durga Lal was famous.
# At a Glance
| Born | 1948, in Mahendragarh |
| Died | 21 January 1990 |
| Gharana | Jaipur |
| Guru | Pt. Sundar Prasad |
| Brother | Devi Lal, also a dancer |
| Honours | Sangeet Natak Akademi Award 1984, Padma Shri |
# His Life
He and his brother became pupils of **Sundar Prasad** in Delhi. Later he taught at the **Kathak Kendra**. In 1989 he danced the leading role in **Ghanashyam**, the ballet by Ravi Shankar, in Britain and in India. He died in January 1990, at the height of his fame.
# His Art
- **Chakkars** at great speed, always ending exactly on sam.
- **Tatkar** in which every bol was clear, also in the fastest laya.
- He was a good **pakhawaj** player and singer, and so he knew each composition from the inside.
- With all this strength he could stand still and move an audience with one bhajan.
> Pupil of Sundar Prasad, dancer of Ghanashyam, lightning of Jaipur.
`, [WIKI('Durga Lal', 'Durga_Lal')]);

C('gopi-krishna', 'Natraj Gopi Krishna', 'नटराज गोपीकृष्ण', 'The dancer who filled the cinemas.', `
**Gopi Krishna** made a whole country dream of Kathak. His title **Natraj**, king of dancers, came to him when he was still a boy.
~photo solo9 | Kathak on a modern stage.
# At a Glance
| Born | 22 August 1935, in Calcutta |
| Died | 18 February 1994, in Bombay |
| Gharana | Banaras family |
| Grandfather and guru | Pt. Sukhdev Maharaj |
| Aunt | Sitara Devi |
| Award | Padma Shri, 1975 |
# His Life
He learned from his grandfather **Sukhdev Maharaj** and also from Shambhu Maharaj. At about **fifteen** he received the title *Nataraj*. At seventeen he was already composing dances for the film *Saqi* of 1952.
# Jhanak Jhanak Payal Baaje
In **1955** V. Shantaram gave him the leading role in this film about a Kathak dancer and his father. It was one of the first great Hindi films about classical dance.
# His Art
- Great **speed and stamina**. He once danced without a break for 9 hours and 20 minutes, which was reported as a record.
- He mixed Kathak with elements of other styles for the screen.
- On the stage he returned to pure Kathak, with bold tatkar and turns.
> Grandson of Sukhdev Maharaj, hero of Jhanak Jhanak Payal Baaje.
`, [WIKI('Gopi Krishna', 'Gopi_Krishna_(dancer)')]);

C('sitara-devi', 'Kathak Queen Sitara Devi', 'कथक क्वीन सितारा देवी', 'The woman whom Tagore called the empress of dance.', `
**Sitara Devi** danced at a time when society did not want women to dance in public. She did not ask for permission. She simply became the best known Kathak dancer of India.
~photo solo10 | A Kathak soloist. Sitara Devi filled such stages alone for hours.
# At a Glance
| Born | 8 November 1920, in Calcutta |
| Died | 25 November 2014, in Mumbai |
| Birth name | Dhanlakshmi, called Dhanno |
| Gharana | Banaras |
| Father and guru | Pt. Sukhdev Maharaj |
| Title | Nritya Samragni, given by Rabindranath Tagore |
# Her Life
Her father **Sukhdev Maharaj** was a scholar who taught dance to his daughters, although neighbours and relatives were angry about it. When she was about sixteen she danced before **Tagore**. He praised her, and the name *Nritya Samragni*, empress of dance, stayed with her for life.
She also danced in films, among them **Mother India** of 1957. Later she gave up films for the classical stage. She danced at the **Royal Albert Hall** in London in 1967 and at **Carnegie Hall** in New York in 1976.
# Her Art
- Fire, speed and stamina, with recitals that lasted for hours.
- Strong **tandava** and tender **lasya**, both in one evening.
- Her own singing and padhant.
# Honours
She received the Sangeet Natak Akademi Award in 1969, the **Padma Shri** in 1973 and the Kalidas Samman in 1995. Later she refused the Padma Bhushan, because she felt that it came too late and was too little.
> Daughter of Sukhdev Maharaj, empress of dance, and a door opened for women.
`, [WIKI('Sitara Devi', 'Sitara_Devi')]);

C('krishna-kumar', 'Maharaj Krishna Kumar', 'महाराज कृष्ण कुमार', 'A guru of the Banaras line who built a school.', `
**Maharaj Krishna Kumar** belonged to the line of **Janki Prasad**, the Banaras gharana. He is less famous than the film stars and the court dancers, but his work as a teacher earned him a national honour.
~pic guru-student | A guru passes on more than steps.
# At a Glance
| Gharana | Banaras, the line of Janki Prasad |
| Father | Gopal Das |
| Gurus | Hanuman Prasad and Ashiq Hussain, and later Shambhu Maharaj |
| School | in Bareilly, from 1947 |
| Honour | Padma Shri, 1992 |
| Died | 1992 |
| Son | Ashok Maharaj |
# His Life
He learned within the family line. He continued his studies with **Shambhu Maharaj**, so that the abhinaya of Lucknow joined the bols of Banaras. In **1947** he opened a school in **Bareilly**. In 1958 he danced the leading role in **Malati Madhava** in Delhi.
# His Art
- The special bols of Banaras, the **natwari** bols of the dance itself.
- Clear tatkar that uses the heel.
- Expressive gat bhav.
# Please Note
Books say little about him, and some details differ. If your teacher has the book your centre uses, add the facts from there.
> The Banaras line, a school in Bareilly, and the Padma Shri in 1992.
`);

C('gurus-today', 'Kathak Gurus of Today', 'आज के कथक गुरु', 'Names from the present generation, with their gharana.', `
The first examination asks for **five Kathak gurus of the present generation**. Here are some whom you can see and hear today. Your own guru belongs to this list too.
~photo lineup | Kathak on the stage of the Kamani Auditorium in Delhi.
# The Gurus
| Guru | Gharana | Known for |
| **Rajendra Gangani** | Jaipur | son of Kundanlal Gangani, long at Kathak Kendra, Delhi |
| **Saswati Sen** | Lucknow | foremost pupil of Birju Maharaj, danced in *Shatranj Ke Khilari* |
| **Prerana Shrimali** | Jaipur | pupil of Kundanlal Gangani |
| **Shama Bhate** | taught in Pune | pupil of Rohini Bhate, founder of Nad-Roop, Pune |
| **Sunayana Hazarilal** | Banaras | the Janki Prasad line, Padma Shri 2011 |
| **Shovana Narayan** | Lucknow | pupil of Birju Maharaj, Delhi, writer on Kathak |
| **Uma Dogra** | Jaipur | pupil of Durga Lal, Mumbai |
| **Maneesha Sathe** | taught in Pune | pupil of Gopi Krishna, group choreography |
# How to Learn Them
Learn five names with **one fact** for each: the gharana, the guru, or the city. A name with a fact is easy to remember. A bare name is not.
# Please Check
The word "present" changes with every year. Ask your teacher whether the list is still right before your examination.
# Try It
Watch a short film of three of them. Write one line about each: what did you notice first, the feet, the hands or the face?
> Five names, each with a gharana and one fact.
`, [WIKI('List of Kathak dancers', 'List_of_Kathak_dancers')]);

C('tabla-today', 'Tabla Artists With Kathak', 'कथक के तबला वादक', 'The players who sit beside the dancer today.', `
A Kathak dancer never dances alone. The **tabla player** watches the feet, answers the bols and shares every sam. The syllabus asks for five of them from the present generation.
~photo tabla2 | The dayan and the bayan, the two drums of the tabla.
# Five Names
| Artist | Known for |
| **Fateh Singh Gangani** | of the Gangani family of Jaipur, plays for many Kathak dancers |
| **Yogesh Gangani** | of the same Jaipur family, honoured with the Bismillah Khan Yuva Puraskar |
| **Kalinath Mishra** | Banaras gharana of tabla, played with Birju Maharaj and Uma Dogra |
| **Nikhil Phatak** | Pune, plays with Maneesha Sathe and others |
| **Shakeel Ahmed Khan** | plays with Durga Arya and others |
# What a Kathak Tabla Player Must Do
- Keep the **theka** steady while the dancer plays against it.
- Know the **dance bols**, and not only the tabla bols.
- Play the same tukda with the dancer after hearing the padhant once.
- Take part in the **jugalbandi**, the question and answer.
- See with the eyes, and not only listen: the dancer's body shows when sam is coming.
# Please Check
Ask your teacher who plays at your own school and in your own city. A player you have heard yourself is the best name to write.
> The tabla gives the taal, answers the feet, and meets the dancer on sam.
`);

C('wajid-ali-shah', 'Nawab Wajid Ali Shah', 'नवाब वाजिद अली शाह', 'The last Nawab of Awadh, and the patron of Lucknow Kathak.', `
**Nawab Wajid Ali Shah** ruled **Awadh**, with Lucknow as its capital, from 1847 to 1856. He was a weak ruler in the eyes of the British, and a great friend of the arts in the eyes of every dancer.
~photo wajid | Wajid Ali Shah on a horse, painted in the 19th century.
# At a Glance
| Lived | 1822 to 1887 |
| Ruled | Awadh, from 1847 until the British took it in 1856 |
| Pen name | Akhtar, and Akhtarpiya in his songs |
| Kathak gurus at court | Thakur Prasad and Durga Prasad |
| Later home | Matiya Burj, near Calcutta |
# What He Did for Kathak
- He was not only a patron. He **learned** Kathak himself, from Thakur Prasad.
- He gave dancers a salary, honour and time to work. In this calm the **Lucknow gharana** took its shape.
- He wrote **thumris**, and thumri became the heart of Lucknow's abhinaya.
- He staged the **Rahas**, his own form of Krishna's raas, with music, costumes, sets and many dancers. It was one of the first dance theatres of its time.
- He trained groups of women at the court, the **parikhana**.
- He wrote **books** about music and dance, among them *Bani*, in which he describes gats and the raas.
# Exile
In 1856 the British took his kingdom and sent him to Calcutta. There, in **Matiya Burj**, he built a little Lucknow with musicians and dancers. So Kathak and thumri found a second home in the east.
> He danced, wrote and staged, and Lucknow Kathak grew in his court.
`, [WIKI('Wajid Ali Shah', 'Wajid_Ali_Shah')]);

C('chakradhar-singh', 'Raja Chakradhar Singh', 'राजा चक्रधर सिंह', 'The ruler of Raigarh who made a gharana.', `
**Raja Chakradhar Singh** ruled the small state of **Raigarh**, today in Chhattisgarh. He brought the masters of Lucknow and Jaipur to one court, and a fourth style of Kathak grew there.
~photo girivilas | The Girivilas palace.
# At a Glance
| Lived | 1905 to 1947 |
| Ruled | Raigarh, from 1924 |
| Played | tabla, pakhawaj and sitar |
| Gharana | Raigarh |
| Remembered in | the Chakradhar Samaroh, a yearly festival in Raigarh |
# What He Did for Kathak
- He invited **Achchan Maharaj** from Lucknow and **Jailal**, **Narayan Prasad** and others from Jaipur, and they all taught in one place.
- He looked for gifted children in the villages and had them trained at his cost. Among them were **Kartik Ram, Kalyandas, Firtu Maharaj** and **Barman Lal**.
- He composed hundreds of **bols**, many of them named after nature: thunder, clouds, birds, elephants.
- He played for the dancers himself, so he understood what a composition needs.
# His Books
He had large works on music and dance written, with beautiful pages. They include **Nartan Sarvasvam, Talatoyanidhi, Ragaratna Manjusha, Muraj Paran Pushpakar** and **Talabal Pushpakar**.
# The Two Patrons Compared
| Wajid Ali Shah | Chakradhar Singh |
| Awadh, 19th century | Raigarh, 20th century |
| thumri and Rahas | bols, taal and books |
| the Lucknow gharana | the Raigarh gharana |
> He brought two gharanas together, and a third way was born.
`, [WIKI('Chakradhar Singh', 'Chakradhar_Singh')]);

C('surdas', 'Saint Surdas', 'संत सूरदास', 'The poet who sang of little Krishna.', `
**Surdas** was a saint poet of the 16th century. By tradition he was **blind**, and yet nobody has described the child Krishna so clearly. Kathak dancers have danced his songs ever since.
~photo butter | Little Krishna and the butter, the scene that Surdas loved most.
# At a Glance
| Time | about 1478 to 1583, as tradition gives it |
| Language | Braj Bhasha |
| Guru | Vallabhacharya, by tradition |
| Great work | Sur Sagar, the ocean of Sur |
| Subject | Krishna's childhood, Radha and the gopis |
# His Life
He is said to have left home as a child and to have lived by the Yamuna, singing. When **Vallabhacharya** heard him, he asked him to sing of Krishna's play instead of his own sorrow. Surdas did so for the rest of his life. He is counted among the **Ashtachhap**, the eight poets who sang in the temple of Shrinathji.
# His Poetry
- **Vatsalya:** the love of Yashoda for her child. Here he has no equal.
- **Shringara:** Radha and Krishna meet, quarrel and part.
- **Viraha:** the gopis speak to the bee after Krishna has gone, in the songs called *Bhramar Geet*.
# In Kathak
His best known pad is *Maiya mori, main nahin makhan khayo*. The child has butter on his face and says that he did not eat it. In one song the dancer is the angry mother, the clever child and the mother whose anger melts. It is a perfect exercise in [gat bhav](#more--story-pieces) and in **vatsalya**.
# Try It
Show little Krishna hiding his hands behind his back. Now be Yashoda, who sees the butter on his lip. What does your face do first?
> Surdas: Braj, Sur Sagar, and the love of a mother.
`, [WIKI('Surdas', 'Surdas')]);

C('meerabai', 'Saint Meerabai', 'संत मीराबाई', 'The princess who danced for Krishna.', `
**Meerabai** was a Rajput princess of the 16th century who gave up palace and honour for Krishna. She tied on ghungroo and danced before his image, and for that dancers love her more than any other poet.
~photo flute | Krishna with the flute. Meera called him Giridhar, the lifter of the mountain.
# At a Glance
| Time | about 1498 to 1546 |
| Born | in the family of Merta, Rajasthan |
| Married | Prince Bhojraj of Mewar |
| Guru | Ravidas, by tradition |
| Language | Rajasthani mixed with Braj |
| Signature | Meera ke prabhu Giridhar Nagar |
# Her Life
The story says that as a little girl she received an image of Krishna and took him as her husband. She was married to the prince of Mewar, who died young. She sang and danced in the temple among ordinary people, and her in-laws were angry. They sent her a cup of **poison**, it is told, and it turned to nectar. A **snake** in a basket became a holy stone. At last she left the palace and went to Vrindavan and Dwarka.
# Her Poetry
- It speaks in the first person, from a woman to her beloved.
- It is full of **madhurya bhakti**, the love of the soul for God as a bride loves her husband.
- The words are simple, so everyone sings them.
# In Kathak
*Pag ghungroo bandh Meera nachi re* says that Meera tied ghungroo to her feet and danced. In this bhajan the **tatkar itself** becomes part of the story. The dancer shows the bells, the angry family, the cup of poison and the smile of Krishna.
# Surdas and Meerabai
| Surdas | Meerabai |
| Braj | Rajasthani and Braj |
| sees Krishna as a child | sees Krishna as her Lord and husband |
| vatsalya | madhurya |
| Sur Sagar | her padavali |
> Meera: ghungroo, Giridhar, and love without fear.
`, [WIKI('Meera', 'Meera')]);

HUB.list.at(-1).quiz = [
['Which brother was the poet with about 1,500 thumris?',['Kalika Prasad','Bindadin Maharaj','Lachhu Maharaj'],1,'Kalika Prasad was the master of laya.'],
['Who were the three sons of Kalika Prasad?',['Achchan, Lachhu and Shambhu','Hari, Hanuman and Narayan','Jailal, Sundar and Durga'],0,'Jagannath, Baijnath and Shambhunath were their real names.'],
['Which pair was called Devpari ki jodi?',['Kalka and Bindadin','Hari Prasad and Hanuman Prasad','Jailal and Sundar Prasad'],1,'They were the sons of Dulhaji of Jaipur.'],
['Which Maharaj worked on Mughal-e-Azam and Pakeezah?',['Lachhu Maharaj','Shambhu Maharaj','Achchan Maharaj'],0,'He took Kathak to the films.'],
['For what is Shambhu Maharaj remembered above all?',['Akash chari','Abhinaya','Bols of nature'],1,'He could show one line of thumri in many ways.'],
['Who was the father of Birju Maharaj?',['Achchan Maharaj','Lachhu Maharaj','Shambhu Maharaj'],0,'The other two were his uncles and also his gurus.'],
['Who gave Sitara Devi the title Nritya Samragni?',['V. Shantaram','Rabindranath Tagore','Wajid Ali Shah'],1,'He saw her dance when she was about sixteen.'],
['Who danced the leading role in Jhanak Jhanak Payal Baaje?',['Durga Lal','Gopi Krishna','Birju Maharaj'],1,'The film came out in 1955.'],
['Who was the guru of Durga Lal?',['Sundar Prasad','Narayan Prasad','Sukhdev Maharaj'],0,'Durga Lal and his brother Devi Lal both learned from him.'],
['Which guru taught at Marris College, Lucknow?',['Kundanlal Gangani','Mohanrao Kalyanpurkar','Krishna Kumar'],1,'He taught there from 1939 to 1967.'],
['What did Wajid Ali Shah stage at his court?',['The Rahas','Ghanashyam','Malati Madhav'],0,'It was his own form of Krishna\'s raas.'],
['Which court brought Lucknow and Jaipur masters together?',['Rampur','Raigarh','Maihar'],1,'Raja Chakradhar Singh made it a home of both.'],
['Which rasa is Surdas most loved for?',['Raudra','Vatsalya','Bibhatsa'],1,'He sings of Yashoda and her child.'],
['What signature closes Meera\'s songs?',['Akhtarpiya','Giridhar Nagar','Sur Shyam'],1,'Akhtarpiya is the pen name of Wajid Ali Shah.']];
}
