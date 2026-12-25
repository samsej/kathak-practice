// The syllabus order for the origin stories, the texts, abhinaya and rasa. The format is explained at the top of syllabus1.js.
{
const {terms, people, table, steps, list} = LAYOUT;

// ---------- Foundations ----------
SYLLABUS['fifth-veda'] = {term:'Natya Veda', hi:'नाट्य वेद', en:'the origin of drama, the fifth Veda',
 def:`<p>The <b>Natyashastra</b> tells that <b>Brahma</b> made the <b>Natya Veda</b>, the fifth Veda, by taking one element from each of the four Vedas. He gave it to the sage <b>Bharata</b>.</p><p>Its purpose was to teach and to please everyone, whatever their birth.</p>`,
 html:`<h2>The story</h2>
${steps(['People had become greedy and quarrelsome. The gods, led by <b>Indra</b>, went to Brahma.','They asked for a <b>kridaniyaka</b>, an entertainment that could be both seen and heard, and that was open to all. Not everyone was allowed to study the four Vedas.','Brahma meditated on the Vedas and made a fifth.','He taught it to <b>Bharata</b>, who trained his hundred sons.','For the graceful style, Brahma created the <b>apsaras</b>. Narada and the <b>gandharvas</b> joined to sing and play.'])}
[[brahma|Brahma on his swan, painted in the Himalayan foothills about 1720.]]
<h2>What came from each Veda</h2>
${table(['Veda','Element','In a Kathak class'],[['Rig Veda','<b>Pathya</b>, the spoken word','Reciting a kavitt or a tukra'],['Sama Veda','<b>Gita</b>, song','The thumri, and the lehra'],['Yajur Veda','<b>Abhinaya</b>, acting and gesture','The hands that draw a flute'],['Atharva Veda','<b>Rasa</b>, feeling','What the audience tastes']])}
<h2>Why it matters</h2><p>This is a sacred story, not a dated history. It says something true all the same: a performance needs words, music, movement and feeling together. It also says that art belongs to everybody.</p>
<h2>Try it</h2><p>Take the word <i>rain</i>. Say it. Sing it. Show it. Then make someone feel wet. You have used all four Vedas.</p>`};

SYLLABUS['first-play'] = {term:'Pratham natya prayog', hi:'प्रथम नाट्य प्रयोग', en:'the first performance',
 def:`<p>Bharata's troupe gave the first play at the festival of <b>Indra's banner</b>. Demons and <b>Vighnas</b>, spirits of obstacle, attacked it. The staff <b>Jarjara</b> and the first playhouse were the answer.</p>`,
 html:`<h2>The story, scene by scene</h2>
${steps(['<b>The festival.</b> The gods celebrate victory. Indra\'s banner stands tall.','<b>The nandi.</b> The actors begin with a blessing.','<b>The play.</b> The gods win and the demons lose. The gods cheer and give presents.','<b>The trouble.</b> The demons are offended. With the Vighnas they freeze the actors\' speech, movement and memory.','<b>Jarjara.</b> Indra seizes his banner staff and beats them back. The staff becomes the protector of the stage.','<b>The playhouse.</b> <b>Vishvakarma</b>, builder of the gods, makes a theatre, with a guardian at each part.','<b>The peace.</b> Brahma speaks kindly to the demons and explains what drama is for.'])}
[[indra|Indra on his elephant Airavata.]]
<h2>What Brahma said drama is for</h2>
${terms([['Upadesha','teaching','It shows right conduct through a story.'],['Vinoda','entertainment','It gives pleasure.'],['Vishranti','rest','It comforts people who are tired or in grief.'],['Lokanukarana','a mirror of the world','It shows gods, demons and people alike, and takes no side.']])}
<h2>What dancers keep from this story</h2>
${list(['A performance begins with a prayer that the stage may be free of obstacles.','Flowers are offered to the stage, because gods guard it.','Anyone who has forgotten a step under bright lights knows the Vighnas. Pray, and prepare well.'])}
<h2>Try it</h2><p>Dance the story with three characters: a proud actor, an angry demon and calm Brahma. Give each one a walk before you give them a face.</p>`};

SYLLABUS['bhumi-pranam'] = {term:'Bhumi pranam', hi:'भूमि प्रणाम', en:'the salutation to the earth',
 def:`<p><b>Bhumi pranam</b> is the bow with which a dancer touches the ground before and after every class and performance.</p><p>Its purpose is to <b>ask pardon</b> of the earth, to <b>give thanks</b> and to <b>settle the mind</b>.</p>`,
 html:`<h2>How to do it</h2>
${steps(['Stand still with your feet together and hands joined at the heart.','Raise the joined hands above the head, for the <b>divine</b>.','Bring them before the face, for the <b>guru</b>.','Bring them to the chest, for <b>everyone present</b>.','Kneel and touch the floor with your fingertips.','Bring the fingers to your eyes or forehead, rise slowly and join your hands again.'])}
<p class="note">This is one common way. Schools differ in the steps and the bols, so learn the version your guru gives you.</p>
[[bow|A dancer bends low over the floor.]]
<h2>What it is for</h2>
${terms([['Kshama','asking pardon','In Indian homes you apologise if your foot touches someone. The earth is a goddess, Bhumi, and we are about to strike her thousands of times.'],['Kritagyata','giving thanks','To the guru, the musicians, the audience and the divine.'],['Ekagrata','a settled mind','The bow draws a line between ordinary life and practice.']])}
<h2>Try it</h2><p>Do your pranam even when you practise alone at home. It takes twenty seconds and tells your mind that practice has begun.</p>`};

SYLLABUS['tandava-lasya'] = {term:'Tandava aur lasya', hi:'ताण्डव और लास्य', en:'the vigorous and the graceful dance',
 def:`<p><b>Tandava</b> is the strong dance of <b>Shiva</b>. <b>Lasya</b> is the gentle dance of <b>Parvati</b>. All Indian dance is made of these two energies, and every dancer needs both.</p>`,
 list:'The kinds of tandava and lasya', labels:['What it is','How to dance it'], kinds:['how','kat'],
 groups:{ananda:'Seven tandavas', yauvata:'Two lasyas'},
 steps:{items:[
 ['ananda','Ananda tandava','आनन्द ताण्डव','the dance of joy','Shiva as Nataraja. He creates, keeps, dissolves, veils and frees the world in one dance.','A lifted foot, a steady centre and a calm face.','shiva'],
 ['sandhya','Sandhya tandava','सन्ध्या ताण्डव','the evening dance','Danced at dusk on Kailasa, while the gods play and sing for him.','Medium tempo. Wide arms, and a quiet joy.'],
 ['kalika','Kalika tandava','कालिका ताण्डव','the dance of Kali\'s power','A fierce dance that destroys evil and ignorance.','Raudra rasa, wide eyes and heavy stamps.'],
 ['tripura','Tripura tandava','त्रिपुर ताण्डव','the victory over Tripura','Danced when Shiva burns the three cities of the demons with one arrow.','The archer\'s stance, then a powerful paran. Vira and raudra.'],
 ['gauri','Gauri tandava','गौरी ताण्डव','with Gauri','Shiva dances with Parvati, called Gauri, the fair one, beside him.','Strength that softens toward her.'],
 ['uma','Uma tandava','उमा ताण्डव','with Uma','Shiva dances with Parvati, called Uma. Old descriptions make it wild and full of night.','Vigorous steps with moments of tenderness.'],
 ['samhara','Samhara tandava','संहार ताण्डव','the dissolution','At the end of an age the dance draws the whole world back into Shiva.','Speed and force that end in complete stillness.'],
 ['yauvata','Yauvata lasya','यौवत लास्य','the dancer\'s own charm','A dancer enchants with graceful movement alone.','Thaat, kasak and a slow gat nikas.'],
 ['churita','Chhurita lasya','छुरित लास्य','the dance of a loving pair','Nayaka and nayika show their affection through bhav and rasa.','Radha and Krishna in a thumri.']]},
 table:{title:'Tandava and lasya compared', head:['','Tandava','Lasya'], rows:[['Belongs to','Shiva','Parvati'],['Named after','Tandu, who taught it to Bharata','<i>Las</i>, to shine or play'],['Quality','Strong, wide, fast','Soft, curved, flowing'],['Rasas','Vira, raudra, adbhuta','Shringara, karuna, shanta'],['In Kathak','Paran, Shiv tandav, strong tatkar','Thaat, thumri, gat nikas, kasak'],['Drum','Pakhawaj','Tabla']]},
 html:`<p class="note">These names are taught in many schools, but books do not agree on one list of tandavas or lasyas, and some give other names. Use your own syllabus in an exam.</p>
<h2>Where the names come from</h2><p>The <i>Natyashastra</i> tells how Shiva had his attendant <b>Tandu</b> teach his dance to Bharata, and names it tandava after him. It also tells how Parvati danced in a delicate way. Later books, the <i>Abhinaya Darpana</i> among them, call her dance lasya.</p>
[[ardha|Ardhanarishvara, half Shiva and half Parvati, painted about 1800. Tandava and lasya in one body.]]
<h2>Karana and angahara</h2><p>The fourth chapter of the <i>Natyashastra</i> lists 108 <b>karanas</b>, units of movement that join hands, feet and body, and 32 longer sequences called <b>angaharas</b>.</p>
<h2>Try it</h2><p>Dance the same tukra twice. First as Shiva, then as Parvati. Keep every step the same and change only the weight, the size and the eyes.</p>`};

// ---------- Texts ----------
SYLLABUS.natyashastra = {term:'Natyashastra', hi:'नाट्यशास्त्र', en:'Bharata\'s book of theatre, dance and music',
 def:`<p>The <b>Natyashastra</b> is the oldest surviving handbook of Indian theatre, dance and music. Its author, by tradition, is the sage <b>Bharata Muni</b>.</p>`,
 html:`<h2>Facts to know</h2>
${table(['Question','Answer'],[['Author','Bharata Muni. Many scholars think that several people wrote it.'],['Date','Often placed between 200 BCE and 200 CE. Some parts may be later.'],['Size','36 chapters, or 37 in some manuscripts, and about 6,000 verses'],['Language','Sanskrit'],['Most famous idea','Rasa'],['Great commentary','<i>Abhinavabharati</i> by Abhinavagupta of Kashmir, about 1000 CE']])}
[[manuscript|A page from a later commentary on the Natyashastra, written by King Jagajjyoti Malla of Bhaktapur, Nepal.]]
<h2>What it covers</h2>
${table(['Chapters','Subject'],[['1 to 5','The birth of drama, the playhouse, the worship of the stage, tandava, and what happens before a play'],['6 and 7','<b>Rasa</b> and <b>bhava</b>, the heart of the book'],['8 to 13','<b>Angika abhinaya</b>: head, eyes, hands, body, feet, and ways of walking'],['Middle chapters','Language, metre, plots, kinds of play, costume, nayakas and nayikas'],['28 onward','Music: notes, strings, flutes, taal, songs and drums'],['Last chapters','Casting, and how drama came from heaven to earth']])}
<p class="note">Editions number the later chapters differently.</p>
<h2>Key ideas for a dancer</h2>
${terms([['Rasa','taste of feeling','The aim of every performance.'],['Bhava','state of feeling','What the performer creates, so that rasa can arise.'],['Chaturvidha abhinaya','four ways to express','Angika, vachika, aharya and sattvika.'],['Dharmi','two practices','Lokadharmi, natural, and natyadharmi, stylised.'],['Vritti','four styles','Kaishiki, sattvati, arabhati and bharati.'],['Karana','unit of dance','108 of them, in chapter 4.']])}
<h2>Is Kathak in it?</h2><p>Not by name. Kathak took its present form much later. What it shares with the book is a way of thinking: feeling before display, the eyes following the hand, and rasa as the goal.</p>`};

SYLLABUS['abhinaya-darpana'] = {term:'Abhinaya Darpana', hi:'अभिनय दर्पण', en:'the mirror of gesture',
 def:`<p>The <b>Abhinaya Darpana</b> is a short working manual for dancers by <b>Nandikeshvara</b>. The name means <b>the mirror of gesture</b>. Most hand, head and eye movements that students learn come from it.</p>`,
 html:`<h2>Facts to know</h2>
${table(['Question','Answer'],[['Author','Nandikeshvara'],['Date','Unsure. Scholars often place it in the medieval period.'],['Size','About 324 verses'],['Subject','Angika abhinaya, the language of the body'],['Opens with','The dhyana shloka, <i>Angikam bhuvanam yasya</i>']])}
<h2>What it teaches</h2>
${table(['Term','What it is','How many'],[['Shiro bheda','Movements of the head','9'],['Drishti bheda','Glances','8'],['Griva bheda','Movements of the neck','4'],['Asamyukta hasta','Single-hand gestures','28'],['Samyukta hasta','Two-hand gestures','23'],['Mandala and sthanaka','Stances and ways of standing','10 and 6'],['Utplavana','Leaps','5'],['Bhramari','Turns','7'],['Chari','Steps','8'],['Gati','Walks','10']])}
[[lucknow2|The eyes rest on the hand, just as the verse asks.]]
<h2>The verse every dancer knows</h2>
<p><b>Yato hastas tato drishti</b>: where the hand goes, the eyes follow. Where the eyes go, the mind follows. Where the mind goes, there is bhava. Where there is bhava, there is rasa.</p>
<h2>How to practise it</h2>
${steps(['<b>Hasta.</b> Move one hand slowly from left to right without looking at it.','<b>Drishti.</b> Do it again and let your eyes travel with it.','<b>Mana.</b> Do it again and think of what you are looking at. A bird, perhaps.','<b>Bhava.</b> Do it once more and care about the bird.'])}
<h2>The audience has a part too</h2><p>The book compares the assembly to a wishing tree. The Vedas are its branches, the sciences its flowers, and learned people the bees. It also lists the qualities of a good dancer, or <b>patra</b>, and of a good president of the assembly, or <b>sabhapati</b>.</p>`};

SYLLABUS.compare = {term:'Granth tulana', hi:'ग्रन्थ तुलना', en:'the two great texts compared',
 def:`<p>The <b>Natyashastra</b> gives the ideas of the whole theatre. The <b>Abhinaya Darpana</b> gives the dancer's daily practice. Their lists overlap but do not match, so always say which book a list comes from.</p>`,
 html:`<h2>Side by side</h2>
<table class="stack"><thead><tr><th></th><th>Natyashastra</th><th>Abhinaya Darpana</th></tr></thead><tbody>
<tr><td>Author</td><td>Bharata</td><td>Nandikeshvara</td></tr><tr><td>Size</td><td>36 chapters, about 6,000 verses</td><td>About 324 verses</td></tr><tr><td>Subject</td><td>All of theatre, with music and dance</td><td>Gesture and movement for dancers</td></tr><tr><td>Single hands</td><td>24</td><td>28</td></tr><tr><td>Two hands</td><td>13</td><td>23</td></tr><tr><td>Head</td><td>13</td><td>9</td></tr><tr><td>Neck</td><td>9</td><td>4</td></tr><tr><td>Best for</td><td>Ideas and theory</td><td>Daily practice</td></tr></tbody></table>
<h2>Where they agree</h2>${list(['Drama is a gift that came through Brahma and Bharata.','There are four kinds of abhinaya.','The aim is rasa.'])}
<h2>Where they part</h2><p>They count hand gestures differently, and the same name can stand for a different shape. If two dancers argue about a mudra, both may be right, each from a different book.</p>
[[cover|A painted cover for a palm-leaf manuscript from Nepal, about the 12th century, with scenes from Kalidasa's play Shakuntala.]]
<h2>Other granths to know</h2>
${table(['Book','Author','Time','Why it matters'],[['Abhinavabharati','Abhinavagupta','About 1000','The great commentary on the Natyashastra, and the fullest account of rasa'],['Dasharupaka','Dhananjaya','10th century','Ten kinds of play, with nayakas and nayikas'],['Gita Govinda','Jayadeva','12th century','A poem of Radha and Krishna that Kathak dancers perform'],['Sangita Ratnakara','Sharngadeva','13th century','Music above all, with a long chapter on dance'],['Nartananirnaya','Pandarika Vitthala','16th century','Describes the dances of Akbar\'s time. Scholars of Kathak study it closely.']])}`};

// ---------- Abhinaya ----------
SYLLABUS['three-dimensions'] = {term:'Nritta, nritya, natya', hi:'नृत्त, नृत्य, नाट्य', en:'the three parts of dance',
 def:`<p><b>Nritta</b> is pure dance. <b>Nritya</b> is dance with meaning. <b>Natya</b> is drama. One Kathak recital can hold all three.</p>`,
 list:'The three, one by one', labels:['What it is','What it is for','In Kathak'], kinds:['how','use'],
 steps:{items:[
 ['nritta','Nritta','नृत्त','pure dance','Rhythm, line and footwork, without a story and without bhava.','Beauty, joy and surprise in movement itself.','rounds9'],
 ['nritya','Nritya','नृत्य','dance with meaning','Rhythm joined with bhava. The face, eyes and hands tell what the music says.','To wake rasa through expression.','ghunghat'],
 ['natya','Natya','नाट्य','drama','A story with characters, a plot and often speech.','To show the ways of the world and teach through a tale.','duet5']]},
 it:{nritta:{k:'Tatkar, tukra, tora, paran, tihai and ladi.'},nritya:{k:'Gat nikas, kavitt, thumri and bhajan.'},natya:{k:'Dance dramas on Krishna or the Ramayana. Gat bhav comes close, because one dancer plays every part.'}},
 table:{title:'At a glance', head:['','Nritta','Nritya','Natya'], rows:[['Made of','Rhythm','Rhythm and bhava','Story, bhava and speech'],['Face','Pleasant and present','Full abhinaya','A character'],['Meaning','None','Yes','A whole plot'],['Example','Tukra','Thumri','Dance drama']]},
 html:`<h2>Try it</h2><p>Take eight beats of tatkar. Dance it as nritta. Now dance it as someone running late, which makes it nritya. Now add a friend who blocks the way, and you have natya.</p>`};

SYLLABUS.dhyana = {term:'Dhyana shloka', hi:'ध्यान श्लोक', en:'the prayer that names the four abhinayas',
 def:`<p>The <b>dhyana shloka</b> is the first verse of the <i>Abhinaya Darpana</i>. It praises <b>Shiva</b>, and at the same time it names the four kinds of abhinaya. Many classes begin with it.</p>`,
 html:`<h2>Word by word</h2>
${table(['Words','Meaning','What it names'],[['angikam bhuvanam yasya','whose body is the whole world','<b>Angika</b>, the body'],['vachikam sarva vangmayam','whose speech is all that is made of language','<b>Vachika</b>, the voice'],['aharyam chandra taradi','whose ornaments are the moon, the stars and the rest','<b>Aharya</b>, dress and ornament'],['tam vande sattvikam shivam','to him I bow, to Shiva, who is pure feeling','<b>Sattvika</b>, true feeling']])}
<h2>How to dance it</h2>
${steps(['<b>Bhuvanam.</b> Open the arms to show the world.','<b>Vangmayam.</b> A hand moves outward from the lips, for speech.','<b>Chandra taradi.</b> Place the crescent moon in the hair, and let the fingers sparkle for stars.','<b>Tam vande.</b> Join the palms and bow to Shiva.'])}
<p class="note">Many schools use simple gestures like these. Your guru will have a version.</p>
[[shivaparvati|Shiva and Parvati at rest in the forest, painted in Kangra about 1810 to 1820.]]
<h2>What it is for</h2>${list(['It begins practice with a prayer and a quiet mind.','It fixes the four abhinayas in memory.','It reminds the dancer that the whole world can be shown with one body.'])}`};

SYLLABUS['four-kinds'] = {term:'Chaturvidha abhinaya', hi:'चतुर्विध अभिनय', en:'the four kinds of expression',
 def:`<p><b>Abhinaya</b> comes from <i>abhi</i>, toward, and <i>ni</i>, to lead. It leads the meaning toward the audience. There are four ways to do it: <b>angika</b>, <b>vachika</b>, <b>aharya</b> and <b>sattvika</b>.</p>`,
 list:'The four, one by one', labels:['How it is done','What it is for'],
 steps:{items:[
 ['angika','Angika','आङ्गिक','with the body','Use the <b>anga</b>, large parts such as head, hands and feet; the <b>pratyanga</b>, such as shoulders, arms and thighs; and the <b>upanga</b>, small parts such as eyes, brows and lips.','It draws the picture: who, where and what is happening.','lucknow'],
 ['vachika','Vachika','वाचिक','with the voice','Use words, song, tone and recitation.','It tells the story in sound.','anurekha'],
 ['aharya','Aharya','आहार्य','with what is worn and seen','Use costume, jewellery, make-up, props and the stage.','It tells the audience who you are before you move.','namrata'],
 ['sattvika','Sattvika','सात्त्विक','with true inner feeling','Believe the moment, until tears, trembling or a changed voice come by themselves. There are eight such signs.','It turns skill into rasa.','tearful']]},
 it:{angika:{k:'Hastaks, tatkar, glances and gat nikas.'},vachika:{k:'Padhant, the kavitt, and the singer\'s thumri.'},aharya:{k:'Lehenga or angarkha, and ghungroo. In a solo the flute and the veil are often imagined.'},sattvika:{k:'The heart of thumri. You cannot order a tear to come. You can only prepare for it.'}},
 html:`<h2>Try it</h2><p>Show rain. First use only your hands. Then add your eyes. Then remember being caught in a real storm. The last step is where sattvika begins.</p>`};

// ---------- Rasa ----------
SYLLABUS['what-is-rasa'] = {term:'Rasa aur bhava', hi:'रस और भाव', en:'how feeling reaches the audience',
 def:`<p><b>Rasa</b> means taste. <b>Bhava</b> means a state of feeling. The dancer creates bhava, and the audience tastes rasa.</p><p>Bharata's <b>rasa sutra</b> says that rasa arises when <b>vibhava</b>, <b>anubhava</b> and <b>vyabhichari bhava</b> come together.</p>`,
 list:'The parts of rasa', labels:['What it means','When Radha waits for Krishna'], kinds:['how','kat'],
 steps:{items:[
 ['sthayi','Sthayi bhava','स्थायी भाव','the lasting emotion','The one emotion that stays under everything else. There are eight, or nine with shama, and each ripens into its own rasa.','<b>Rati</b>, love. It becomes shringara rasa.'],
 ['vibhava','Vibhava','विभाव','the cause','What gives rise to the feeling. <b>Alambana</b> is the person it rests on. <b>Uddipana</b> is what makes it stronger.','Krishna is the alambana. The moonlight and the flute are the uddipana.'],
 ['anubhava','Anubhava','अनुभाव','the visible result','What the body does because of the feeling. This is what the dancer shows.','She turns her head, her eyes widen and she smiles.'],
 ['vyabhichari','Vyabhichari or sanchari bhava','व्यभिचारी भाव','the passing moods','Moods that rise and fall like waves on the lasting emotion. There are 33.','Hope, shyness, then worry that he may not come.'],
 ['sattvika','Sattvika bhava','सात्त्विक भाव','the involuntary signs','Eight signs that the body cannot hide, such as tears and trembling.','The hair on her arms rises at the sound of the flute.'],
 ['rasa','Rasa','रस','the taste','What the <b>sahridaya</b>, the spectator with heart, enjoys at the end.','You are not in love with Krishna, and yet you feel something sweet.']]},
 table:{title:'How they work together', head:['Step','In the story of Yashoda and the lost child'], rows:[['Vibhava','Krishna is not in his bed. The door is open.'],['Anubhava','She calls, looks under things and runs outside.'],['Vyabhichari bhava','Worry, hope at a sound, despair, relief.'],['Sthayi bhava','A mother\'s love'],['Rasa','<b>Vatsalya</b>, tenderness. Some later writers count it as a rasa of its own.']]},
 html:`<h2>Bharata's comparison with food</h2><p>Many spices cook together, and what you enjoy at the end is one taste. In the same way many bhavas combine, and what you enjoy is one rasa.</p>
[[savant|Krishna offers a lotus to Radha. Kishangarh, about 1760. One look can hold a whole rasa.]]
<h2>Try it</h2><p>Choose one small scene, such as finding a letter. Name its vibhava, its anubhava, two passing moods and its sthayi bhava. Then dance it.</p>`};

const rasa = (sthayi, vib, anu, k) => ({p:[['how','How to show it (anubhava)',anu],['use','What causes it (vibhava)',vib],['kat','In Kathak',k],['base','Its lasting emotion (sthayi bhava)',sthayi]]});
SYLLABUS['nine-rasas'] = {term:'Navarasa', hi:'नवरस', en:'the nine rasas',
 def:`<p>The <b>navarasa</b> are nine tastes of feeling: shringara, hasya, karuna, raudra, vira, bhayanaka, bibhatsa, adbhuta and shanta. Each grows from its own <b>sthayi bhava</b>, a lasting emotion.</p><p>Bharata's verse names eight. <b>Shanta</b> appears only in some manuscripts, and later writers made it the ninth.</p>`,
 list:'The nine, one by one', labels:['How to show it (anubhava)','What causes it (vibhava)','In Kathak','Its lasting emotion (sthayi bhava)'], kinds:['how','use'], key:['how','use','kat','base'],
 it:{
 shringara:rasa('<b>Rati</b>, love','The beloved, spring, flowers, music, moonlight, fine clothes.','Soften the eyes, raise the brows a little and let a small smile appear. Glances and a graceful walk.','Radha hears the flute, or looks in a mirror as she dresses. It has two sides: <b>sambhoga</b>, together, and <b>vipralambha</b>, apart.'),
 hasya:rasa('<b>Hasa</b>, mirth','Odd clothes, clumsiness, nonsense, someone caught in a trick.','Let the cheeks rise until the eyes narrow. The smile opens, and the shoulders may shake.','Little Krishna is caught with butter on his face.'),
 karuna:rasa('<b>Shoka</b>, grief','Loss, separation, misfortune, the pain of someone dear.','Lower the eyes and lift the inner ends of the brows. Slow breath, tears, and limbs that grow heavy.','Sita alone in the garden in Lanka.'),
 raudra:rasa('<b>Krodha</b>, anger','Insult, injustice, a challenge, battle.','Pull the brows down and together, open the eyes and press the lips. Hard, quick movements.','Durga facing the buffalo demon, or Shiva\'s third eye.'),
 vira:rasa('<b>Utsaha</b>, eager energy','A worthy cause, confidence, discipline, a duty to protect.','Lift the chin. Keep the gaze steady, the chest open and the steps firm.','Rama strings the bow, or Rani Lakshmibai rides out.'),
 bhayanaka:rasa('<b>Bhaya</b>, fear','A strange sound, darkness, a wild animal, a powerful enemy.','Raise the brows, widen the eyes and let them dart. The lips part, and the hands tremble.','A deer that hears the hunter, or Kamsa hearing that he will die.'),
 bibhatsa:rasa('<b>Jugupsa</b>, disgust','Something foul or cruel, seen, heard or smelt.','Turn the face aside, narrow the eyes, pull the mouth down and draw the body in.','A battlefield after the fight.'),
 adbhuta:rasa('<b>Vismaya</b>, amazement','A miracle, a god\'s appearance, a wish that comes true.','Lift the brows high, open the eyes and let the lips part. Hold the breath for a moment.','Yashoda sees the whole universe in Krishna\'s mouth. Krishna lifts Mount Govardhan.'),
 shanta:rasa('<b>Shama</b>, calm','True knowledge, prayer, the end of desire.','Rest every muscle. The lids come down and the breath is slow.','The end of a vandana, or a sage in the forest.')},
 table:{title:'The table to learn', head:['Rasa','Sthayi bhava','Colour','Deity'], rows:[['Shringara','Rati, love','Shyama, dark or green','Vishnu'],['Hasya','Hasa, mirth','White','Pramathas, attendants of Shiva'],['Karuna','Shoka, grief','Dove grey','Yama'],['Raudra','Krodha, anger','Red','Rudra'],['Vira','Utsaha, energy','Gaura, pale gold','Indra'],['Bhayanaka','Bhaya, fear','Black','Kala'],['Bibhatsa','Jugupsa, disgust','Blue','Mahakala'],['Adbhuta','Vismaya, amazement','Yellow','Brahma'],['Shanta','Shama, calm','White, in later books','Narayana, in later books']]},
 html:`<p class="note">The first eight colours and deities follow chapter 6 of the Natyashastra. The colour behind each face above is the colour of its rasa.</p>
<h2>Four that give rise to four</h2>
<p>Bharata calls four rasas the source of the others. <b>Shringara</b> gives hasya, <b>raudra</b> gives karuna, <b>vira</b> gives adbhuta, and <b>bibhatsa</b> gives bhayanaka.</p>
<h2>The rasas in old paintings</h2>
<div class="gal">[[savant|Shringara. Krishna and Radha, Kishangarh.]][[sitalanka|Karuna. Sita, a prisoner in the garden of Lanka.]][[ravanafight|Raudra. Rama and Hanuman fight Ravana.]][[ravanaarrow|Vira. Rama's arrows find their mark.]][[govardhan|Adbhuta. Krishna lifts Mount Govardhan.]][[hermitage|Shanta. Rama, Sita and Lakshmana listen to a sage.]]</div>
<h2>How to practise</h2>
${steps(['Start with shanta, a face at rest.','Change the breath first, then move into a rasa over four slow counts.','Hold it for four. Keep breathing.','Return to shanta over four.','Use the smallest change that still reads clearly.'])}`};

SYLLABUS.sattvika = {term:'Sattvika bhava', hi:'सात्त्विक भाव', en:'the eight involuntary signs',
 def:`<p>The <b>sattvika bhavas</b> are eight signs that the body shows by itself when a feeling is true. A dancer reaches them by believing the moment, not by pulling a face.</p>`,
 list:'The eight, one by one', labels:['What you see','What brings it','In Kathak'], kinds:['how','use'],
 steps:{items:[
 ['stambha','Stambha','स्तम्भ','freezing still','The body stops, with no movement and a fixed gaze.','Joy, fear, grief, wonder, anger.'],
 ['sveda','Sveda','स्वेद','sweating','A hand wipes the brow, and the cloth is used as a fan.','Effort, shame, heat, fear, joy.'],
 ['romancha','Romancha','रोमाञ्च','hair standing on end','A shiver runs up the arms, and the hand touches the skin.','Touch, cold, fear, joy, anger.'],
 ['svarabheda','Svarabheda','स्वरभेद','the voice breaking','The voice shakes or will not come.','Fear, anger, old age, joy.'],
 ['vepathu','Vepathu','वेपथु','trembling','The fingers, lips or knees shake.','Cold, fear, joy, anger, old age.'],
 ['vaivarnya','Vaivarnya','वैवर्ण्य','changing colour','The face goes pale or flushes.','Cold, anger, fear, illness, exhaustion.'],
 ['ashru','Ashru','अश्रु','tears','The eyes fill, and a tear is wiped or let fall.','Joy, indignation, grief, smoke, cold.'],
 ['pralaya','Pralaya','प्रलय','fainting','The body gives way and falls or is held.','Exhaustion, a blow, sleep, confusion.']]},
 it:{stambha:{k:'Radha sees Krishna and forgets the pot on her head.'},sveda:{k:'Abhisarika hides from a passer-by.'},romancha:{k:'The first note of the flute.'},svarabheda:{k:'The singer breaks off in the middle of a line, and the lips move without sound.'},vepathu:{k:'Draupadi in the court.'},vaivarnya:{k:'Khandita sees the mark on his cheek.'},ashru:{k:'Yashoda finds her lost child.'},pralaya:{k:'Dasharatha as Rama leaves for the forest.'}},
 html:`<p class="note">The causes follow chapter 7 of the Natyashastra. The Kathak scenes are our examples.</p>
<h2>One sign, two stories</h2><p>Tears belong to a mother who has lost her child and to a mother who has found him. The sign is the same. What came before it tells the audience how to feel.</p>
[[tearful|Radha weeps while Krishna pleads. Painted about 1660 to 1670.]]
<h2>Try it, gently</h2><p>Sit quietly. Remember a time you were very cold. Do not act it. Wait and see what your shoulders and breath do by themselves. That is the start of vepathu. Stop whenever you like, and shake it off when you finish.</p>`};

const moods = [['Nirveda','निर्वेद','despondency','a sigh, a lowered head'],['Glani','ग्लानि','weakness','slow, limp steps'],['Shanka','शङ्का','suspicion','a glance over the shoulder'],['Asuya','असूया','envy','a sour look, a turned lip'],['Mada','मद','intoxication','swaying, half-closed eyes'],['Shrama','श्रम','tiredness','wiping the brow, sitting down'],['Alasya','आलस्य','laziness','a yawn, a slow stretch'],['Dainya','दैन्य','misery','bent shoulders, open hands'],['Chinta','चिन्ता','worry','chin on the hand'],['Moha','मोह','confusion','turning one way, then the other'],['Smriti','स्मृति','remembering','a far look and a small smile'],['Dhriti','धृति','contentment','an easy breath'],['Vrida','व्रीडा','shyness','eyes down, veil drawn'],['Chapalata','चपलता','restlessness','hands that cannot keep still'],['Harsha','हर्ष','joy','bright eyes, a light step'],['Avega','आवेग','agitation','sudden, hurried movement'],['Jadata','जडता','numbness','no answer, an empty gaze'],['Garva','गर्व','pride','a lifted chin, a slow look down'],['Vishada','विषाद','despair','sinking to the floor'],['Autsukya','औत्सुक्य','longing','leaning toward the door'],['Nidra','निद्रा','sleep','a nodding head'],['Apasmara','अपस्मार','a seizure','shaking, then stillness'],['Supta','सुप्त','dreaming','a murmur with closed eyes'],['Vibodha','विबोध','waking','rubbing the eyes, looking round'],['Amarsha','अमर्ष','indignation','a sharp turn of the head'],['Avahittha','अवहित्था','hiding a feeling','a smile that comes too quickly'],['Ugrata','उग्रता','fierceness','a raised hand, hard eyes'],['Mati','मति','certainty','a firm nod'],['Vyadhi','व्याधि','illness','a hand on the forehead'],['Unmada','उन्माद','madness','laughing and crying at once'],['Marana','मरण','death','a slow fall, no breath'],['Trasa','त्रास','fright','a sudden start'],['Vitarka','वितर्क','wondering','raised brows, a tilted head']];
// one scene for each mood, in the same order
const scenes = ["Radha sits among her untouched ornaments and no longer cares for them.",
 "A long night without sleep leaves the nayika too tired to lift her veil.",
 "Radha hears a step on the path to the Yamuna and stops.",
 "A gopi sees Krishna's flower garland on another girl.",
 "Balarama sways after drinking honey wine.",
 "Panihari, the water carrier, sets down her pot after the climb.",
 "She is told to rise and churn the butter, and she turns over instead.",
 "Sudama stands at the palace gate in his torn cloth.",
 "Yashoda looks at the empty doorway. Krishna is late.",
 "Kaliya's coils close around Krishna, and the cowherds do not know where to run.",
 "The first cloud of the rains reminds her of the day he left.",
 "Sudama goes home with empty hands and is at peace.",
 "Krishna lifts the edge of her veil, and she turns away.",
 "Little Krishna reaches for one butter pot, then the next.",
 "The flute is heard from the grove, and she runs.",
 "Rain breaks over Braj, and everyone hurries under Govardhan.",
 "The messenger speaks, and she does not seem to hear.",
 "Ravana walks into his court.",
 "Virahotkanthita understands that he will not come tonight.",
 "Vasakasajja goes to the door once more.",
 "The lamp burns low while she waits, and her head drops.",
 "A person falls, trembles and lies still. Show it with respect, and only when the story needs it.",
 "She smiles in her sleep, because Krishna is there in the dream.",
 "The morning song reaches her, and she remembers where she is.",
 "Draupadi lifts her head in the court that insulted her.",
 "Her friend asks why she is blushing. It is only the heat, she says.",
 "Durga faces Mahishasura.",
 "Arjuna has listened to Krishna, and he picks up his bow.",
 "Separation burns like a fever, and sandal paste does not cool it.",
 "A gopi speaks to the trees and asks them where Krishna has gone.",
 "Jatayu falls after fighting Ravana. On stage the death itself is usually only suggested.",
 "Lightning strikes, and Abhisarika catches hold of a tree.",
 "Who left these footprints beside Krishna's?"];
SYLLABUS['passing-moods'] = {term:'Vyabhichari bhava', hi:'व्यभिचारी भाव', en:'the 33 passing moods',
 def:`<p>The <b>vyabhichari bhavas</b>, also called <b>sanchari bhavas</b>, are 33 moods that rise and fall like waves on one lasting emotion. They give colour and change to a scene.</p>`,
 list:'The thirty-three, one by one', kinds:['how','kat'], labels:['One way to show it','A scene in Kathak'],
 steps:{items:moods.map(([t, h, m, w], i) => [t.toLowerCase(), t, h, m, w[0].toUpperCase() + w.slice(1) + '.', scenes[i]])},
 table:{title:'At a glance', head:['Bhava','Meaning','One way to show it'], rows:moods.map(([t, h, m, w], i) => [`<small>${i + 1}</small> ${t} <span lang="hi">${h}</span>`, m, w])},
 html:`<p class="note">The names and their order follow chapter 6 of the Natyashastra. The ways to show them and the scenes are our suggestions.</p>
<h2>Six moods in one minute</h2>
${steps(['Radha hears the flute: <b>harsha</b>, joy.','She starts to go: <b>autsukya</b>, longing.','What will people say? <b>Vrida</b>, shyness.','She waits and he does not come: <b>chinta</b>, worry.','Perhaps he is with someone else: <b>asuya</b>, envy.','She hides it from her friend: <b>avahittha</b>.'])}
<p>Six moods, and one sthayi bhava beneath them: <b>rati</b>, love.</p>
[[todi|Todi Ragini. A woman with a vina draws the deer to her. Longing, delight and calm in one picture.]]
<h2>How to learn them</h2>${list(['Learn five a week, with one small scene for each.','Put them in pairs: harsha and vishada, nidra and vibodha, garva and vrida.','Notice them in people around you.'])}
<h2>Try it</h2><p>Pick three at random. Link them into a story of eight beats each. The changes between moods are where the dancing is.</p>`};

SYLLABUS.styles = {term:'Dharmi, vritti, pravritti', hi:'धर्मी, वृत्ति, प्रवृत्ति', en:'the ways to stage a feeling',
 def:`<p><b>Dharmi</b> is the practice, natural or stylised. <b>Vritti</b> is the style, one of four. <b>Pravritti</b> is the manner of a region. Together they tell a performer how to present a bhava.</p>`,
 list:'The two dharmis and four vrittis', kinds:['how','kat'], groups:{loka:'Dharmi, the two practices', kaishiki:'Vritti, the four styles'},
 table:{title:'The four vrittis compared', head:['Vritti','Quality','Veda','Rasas'], rows:[['Kaishiki','Graceful','Sama','Shringara, hasya'],['Sattvati','Noble','Yajur','Vira, adbhuta'],['Arabhati','Fierce','Atharva','Raudra, bhayanaka, bibhatsa'],['Bharati','Verbal','Rig','Karuna, adbhuta']]}};
}
