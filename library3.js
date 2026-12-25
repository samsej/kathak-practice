// The learning library, part 3: chapters added from the parts of the Abhinaya Darpana and Natyashastra that the first two files leave out.
// Each entry carries everything one chapter needs: text, verses, the one-at-a-time section, reading, recap, quiz and videos.
{
const cards = rows => '<dl class="cards">' + rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('') + '</dl>';
const chapter = (section, after, c) => {
  const list = LIBRARY.find(s => s.id === section).chapters, {id, title, body, verses, steps, sanskrit, more, quiz} = c;
  list.splice(list.findIndex(x => x.id === after) + 1, 0, {id, title, body, quiz, videos:[]});
  if (verses) VERSES[id] = verses; if (sanskrit) SANSKRIT[id] = sanskrit; if (steps) STEPS[id] = {...steps, ...(sanskrit && {group:id})}; MORE[id] = more;
};
// The hands each verse names. Where a photo or painting truly shows the pose it is given in the item itself; the rest is left to the words.
const twice = m => [m, m];
STEPS.walks.pairs = {hamsi:twice('kapittha'), mayuri:twice('kapittha'), mrigi:twice('tripataka'), gajalila:twice('pataka'), turangini:['shikhara','pataka'], simhi:twice('shikhara'), bhujangi:twice('tripataka'), manduki:twice('shikhara'), vira:['shikhara','pataka'], manavi:[0,'katakamukha']};
for (const [id, k] of [['chakra','rounds9'], ['ekapada','rounds3']]) STEPS.turns.items.find(x => x[0] === id)[6] = k;

chapter('mudras', 'gods', {id:'deities', title:'Hands for gods and guardians', body:`
<p>Before the ten avatars, the <i>Abhinaya Darpana</i> gives a pair of hands for sixteen deities. The first nine are Brahma, Shiva, Vishnu and those close to them. The other seven, with Shiva, guard the eight directions and are called the <i>dikpalas</i>.</p>`,
 verses:[{title:'How the list begins', from:'Abhinaya Darpana 204', sa:['अथात्र ब्रह्मरुद्रादिदेवताभिनयक्रमात् ।','मूर्तिभेदेन ये हस्तास्तेषां लक्षणमुच्यते ॥'], en:'Now, for showing Brahma, Rudra and the other gods in turn, the hands that fit each form are described.'}],
 steps:{title:"Let's meet the sixteen", heads:['Which hands','Who this is'], pairs:{brahma:['chatura','hamsasya'],shiva:['mrigashirsha','tripataka'],vishnu:['tripataka','tripataka'],saraswati:['kapittha','suchi'],parvati:['ardhachandra','ardhachandra'],lakshmi:['kapittha','kapittha'],ganesha:['kapittha','kapittha'],kartikeya:['trishula','shikhara'],manmatha:['shikhara','katakamukha'],indra:['tripataka','tripataka'],agni:['kangula','tripataka'],yama:['suchi','suchi'],nirriti:['chatura','bhramara'],varuna:['shikhara','pataka'],vayu:['ardhapataka','arala'],kubera:['padmakosha','mushti']}, items:[
 ['brahma','Brahma','ब्रह्मा','The creator','Hold Chatura in the left hand and Hamsasya in the right.','He made the Natya Veda and gave it to Bharata.'],
 ['shiva','Shiva','शिव','Lord of the dance','Hold Mrigashirsha in the left hand and Tripataka in the right.','As Ishana he also guards the north-east.'],
 ['vishnu','Vishnu','विष्णु','The preserver','Hold Tripataka in both hands.','The ten avatars are his.'],
 ['saraswati','Saraswati','सरस्वती','Learning and music','Hold Suchi in the right hand and Kapittha in the left, level with the shoulder.','She plays the vina.'],
 ['parvati','Parvati','पार्वती','Shiva\'s consort','Hold Ardhachandra in both hands, one raised and one lowered. One says do not fear, and the other gives a blessing.','She taught lasya. The word order of the verse gives the left hand raised, but many teachers raise the right. Follow yours.'],
 ['lakshmi','Lakshmi','लक्ष्मी','Good fortune','Hold Kapittha in both hands beside the shoulders.','The hands hold her lotuses.'],
 ['ganesha','Ganesha','विनायक','Remover of obstacles','Hold Kapittha in both hands at the chest.','Many recitals open with him.'],
 ['kartikeya','Kartikeya','षण्मुख','The six-faced god','Hold Trishula in the left hand and Shikhara in the right, both raised.','The young commander of the gods, who rides a peacock.'],
 ['manmatha','Manmatha','मन्मथ','Love','Hold Shikhara in the left hand and Katakamukha in the right.','The left hand holds his bow and the right draws the string.'],
 ['indra','Indra','इन्द्र','King of the gods, east','Cross two Tripatakas at the wrists.','He carries the thunderbolt.'],
 ['agni','Agni','अग्नि','Fire, south-east','Hold Tripataka in the right hand and Kangula in the left.','Tripataka also shows a flame.'],
 ['yama','Yama','यम','Lord of death, south','Hook the left forefinger as in Pasha, and hold Suchi in the right hand.','The noose and the staff.'],
 ['nirriti','Nirriti','निरृति','South-west','Show Khatva and Shakata.','A fierce guardian. The two small pictures show the single hands inside those two gestures.'],
 ['varuna','Varuna','वरुण','Water, west','Hold Pataka in the right hand and Shikhara in the left.','Lord of the ocean.'],
 ['vayu','Vayu','वायु','Wind, north-west','Hold Arala in the right hand and Ardhapataka in the left.','Arala also shows a strong wind.'],
 ['kubera','Kubera','कुबेर','Wealth, north','Show a lotus in the left hand and a club in the right.','Treasurer of the gods.']]},
 sanskrit:{brahma:['ब्रह्मणश्चतुरो वामे हंसास्यो दक्षिणे करः ॥'],shiva:['शम्भोर्वामे मृगशीर्षस्त्रिपताकस्तु दक्षिणे ॥'],vishnu:['हस्ताभ्यां त्रिपताकस्तु विष्णुहस्तः स कीर्तितः ॥'],saraswati:['सूचीकृते दक्षिणे च वामे चांससमाकृतौ ।','कपित्थकेऽपि भारत्याः करः स्यादिति सम्मतः ॥'],parvati:['ऊर्ध्वाधः प्रसृतावर्धचन्द्राख्यौ वामदक्षिणौ ।','अभयो वरदश्चैव पार्वत्याः कर ईरितः ॥'],lakshmi:['अंसोपकण्ठे हस्ताभ्यां कपित्थस्तु श्रियः करः ॥'],ganesha:['उरोगताभ्यां हस्ताभ्यां कपित्थो विघ्नराट्करः ॥'],kartikeya:['वामे करे त्रिशूलं च शिखरो दक्षिणे करे ।','ऊर्ध्वं गते षण्मुखस्य हस्तः स्यादिति कीर्तितः ॥'],manmatha:['वामे करे तु शिखरो दक्षिणे कटकामुखः ।','मन्मथस्य करः प्रोक्तो नाट्यशास्त्रार्थकोविदैः ॥'],indra:['त्रिपताकः स्वस्तिकश्च शक्रहस्तः प्रकीर्तितः ॥'],agni:['त्रिपताको दक्षिणे तु वामे काङ्गुलहस्तकः ।','अग्निहस्तः स विज्ञेयो नाट्यशास्त्रविशारदैः ॥'],yama:['वामे पाशं दक्षिणे तु सूची यमकरः स्मृतः ॥'],nirriti:['खट्वा च शकटश्चैव कीर्तितो निरृतेः करः ॥'],varuna:['पताको दक्षिणे वामे शिखरो वारुणः करः ॥'],vayu:['अरालो दक्षिणे हस्ते वामे चार्धपताकिका ।','धृता चेद्वायुदेवस्य कर इत्यभिधीयते ॥'],kubera:['वामे पद्मं दक्षिणे तु गदा यक्षपतेः करः ॥']},
 more:{nayaka:['shivaparvati','Shiva and Parvati in the forest, painted in Kangra about 1810 to 1820.'], html:`
<h3>The eight directions</h3>
<table><thead><tr><th>Direction</th><th>Guardian</th></tr></thead><tbody><tr><td>East</td><td>Indra</td></tr><tr><td>South-east</td><td>Agni</td></tr><tr><td>South</td><td>Yama</td></tr><tr><td>South-west</td><td>Nirriti</td></tr><tr><td>West</td><td>Varuna</td></tr><tr><td>North-west</td><td>Vayu</td></tr><tr><td>North</td><td>Kubera</td></tr><tr><td>North-east</td><td>Ishana, a form of Shiva</td></tr></tbody></table>
<h3>In Kathak</h3><p>A vandana or a Shiv paran usually shows a god by what the god wears and does: the moon in the hair, the flute, the trunk. The pairs on this page are the formal hands of the book. Exams ask for them, and they mix well with the freer gestures.</p>`,
 recap:['Sixteen deities, each with a pair of hands.','Eight guardians watch the eight directions.','Lakshmi holds Kapittha at the shoulders, and Ganesha at the chest.','Kathak also shows gods through what they carry and do.']},
 quiz:[['Which hands show Vishnu?',['Two Tripatakas','Two Mushtis','Anjali'],0,'Both hands hold Tripataka.'],['Where does Ganesha hold his two Kapitthas?',['Above the head','At the chest','Behind the back'],1,'Lakshmi holds hers at the shoulders.'],['Who guards the east?',['Varuna','Kubera','Indra'],2,'Varuna guards the west and Kubera the north.']]});

chapter('mudras', 'deities', {id:'planets', title:'Hands for the nine planets', body:`
<p>The <i>navagraha</i> are the nine heavenly bodies of Indian astronomy: the sun, the moon, five planets, and Rahu and Ketu, the two points where the moon\'s path crosses the sun\'s. The <i>Abhinaya Darpana</i> gives a pair of hands for each.</p>`,
 steps:{title:"Let's understand each of the nine", heads:['Which hands','What it is'], pairs:{surya:['alapadma','kapittha'],chandra:['alapadma','pataka'],mangala:['suchi','mushti'],budha:['mushti','pataka'],guru:['shikhara','shikhara'],shukra:['mushti','mushti'],shani:['shikhara','trishula'],rahu:['sarpashirsha','suchi'],ketu:['suchi','pataka']}, items:[
 ['surya','Surya','सूर्य','Sun','Hold Alapadma and Kapittha beside the shoulders.','Its day is Ravivar, Sunday.'],
 ['chandra','Chandra','चन्द्र','Moon','Hold Alapadma in the left hand and Pataka in the right.','Somvar, Monday.'],
 ['mangala','Mangala','मङ्गल','Mars','Hold Suchi in the left hand and Mushti in the right.','Mangalvar, Tuesday.'],
 ['budha','Budha','बुध','Mercury','Hold Mushti sideways in the left hand and Pataka in the right.','Budhvar, Wednesday. Not the same as the Buddha.'],
 ['guru','Guru','गुरु','Jupiter','Hold Shikhara in both hands and show the sacred thread.','Guruvar, Thursday. He is Brihaspati, teacher of the gods.'],
 ['shukra','Shukra','शुक्र','Venus','Hold Mushti in both hands, the left high and the right low.','Shukravar, Friday. He is teacher of the asuras.'],
 ['shani','Shani','शनि','Saturn','Hold Shikhara in the left hand and Trishula in the right.','Shanivar, Saturday.'],
 ['rahu','Rahu','राहु','The rising point','Hold Sarpashirsha in the left hand and Suchi in the right.','In the story, the head that swallows the sun and moon in an eclipse.'],
 ['ketu','Ketu','केतु','The setting point','Hold Suchi in the left hand and Pataka in the right.','The body that belongs to Rahu\'s head.']]},
 sanskrit:{surya:['अंसोपकण्ठे हस्ताभ्यामलपद्मकपित्थकः ।','धृतो यदि करो ह्येष दिवाकरकरः स्मृतः ॥'],chandra:['अलपद्मो वामहस्ते दक्षिणे च पताकिका ।','निशाकरकरः प्रोक्तो भरतागमदर्शिभिः ॥'],mangala:['वामे करे तु सूची स्यान्मुष्टिहस्तस्तु दक्षिणे ।','धृतश्चेन्नाट्यशास्त्रज्ञैरङ्गारककरः स्मृतः ॥'],budha:['तिर्यग्वामे च मुष्टिः स्याद्दक्षिणे च पताकिका ।','बुधग्रहकरः प्रोक्तो भरतागमवेदिभिः ॥'],guru:['हस्ताभ्यां शिखरं धृत्वा यज्ञसूत्रस्य दर्शनम् ।','ऋषिब्राह्मणहस्तोऽयं गुरोश्चापि प्रकीर्तितः ॥'],shukra:['वामोच्चभागे मुष्टिः स्यादधस्ताद्दक्षिणे तथा ।','शुक्रग्रहकरः प्रोक्तो भरतागमवेदिभिः ॥'],shani:['वामे करे तु शिखरस्त्रिशूलो दक्षिणे करे ।','शनैश्चरकरः प्रोक्तो भरतागमकोविदैः ॥'],rahu:['सर्पशीर्षो वामकरे सूची स्याद्दक्षिणे करे ।','राहुग्रहकरः प्रोक्तो नाट्यविद्याधिपैर्जनैः ॥'],ketu:['वामे करे तु सूची स्याद्दक्षिणे तु पताकिका ।','केतुग्रहकरः प्रोक्तो भरतागमदर्शिभिः ॥']},
 more:{html:`
<h3>A way to remember them</h3><p>Seven of the nine are the days of the week, in order. Say the day, make the hands, and move on. Add Rahu and Ketu at the end.</p>
<h3>Try it</h3><p>Set a slow Rupak, seven beats, on the <a href="taal.html">practice page</a>. Show one planet on each beat, from Sunday to Saturday.</p>`,
 recap:['Nine bodies: sun, moon, five planets, Rahu and Ketu.','Seven of them name the days of the week.','Chandra: Alapadma and Pataka.','Rahu\'s left hand is the snake\'s head.']},
 quiz:[['How many bodies are in the navagraha?',['Seven','Nine','Twelve'],1,'Nava means nine.'],['Which planet is Shani?',['Saturn','Mars','Venus'],0,'His day is Saturday.'],['Which left hand shows Rahu?',['Alapadma','Mushti','Sarpashirsha'],2,'It is the snake\'s head.']]});

chapter('mudras', 'planets', {id:'family', title:'Hands for the family', body:`
<p>A story needs people. The <i>Abhinaya Darpana</i> has hands for eleven family relations, called <i>bandhava hastas</i>. In each, Shikhara usually stands for a man and Mrigashirsha for a woman.</p>`,
 steps:{title:"Let's understand each relation", heads:['Which hands','How to read it'], pairs:{couple:['shikhara','mrigashirsha'],mother:['ardhachandra','sandamsha'],father:['ardhachandra','shikhara'],saas:['hamsasya','sandamsha'],sasur:['hamsasya','shikhara'],devar:['shikhara','kartarimukha'],nanad:['shikhara','mrigashirsha'],brothers:['mayura','mayura'],son:['shikhara','sandamsha'],bahu:['shikhara','mrigashirsha'],sautan:['suchi','mrigashirsha']}, items:[
 ['couple','Dampati','दम्पति','Husband and wife','Hold Shikhara in the left hand and Mrigashirsha in the right.','The man and the woman, side by side.'],
 ['mother','Matri','मातृ','Mother','Hold Ardhachandra in the left hand and Sandamsha in the right. Circle the left hand at the belly, then show a woman\'s hand.','It is also used for a daughter.'],
 ['father','Pitri','पितृ','Father','Show the mother\'s hands, then hold Shikhara in the right.','It is also used for a son-in-law.'],
 ['saas','Shvashru','श्वश्रू','Mother-in-law','Place Hamsasya at the throat and hold Sandamsha in the right hand. Touch the belly with the left hand, then show a woman\'s hand.','Hamsasya at the throat points to the marriage thread.'],
 ['sasur','Shvashura','श्वशुर','Father-in-law','Show the mother-in-law\'s hands, then hold Shikhara in the right.','Shikhara changes her into him.'],
 ['devar','Bhartri bhratri','भर्तृभ्रातृ','Husband\'s brother','Hold Shikhara in the left hand and Kartarimukha in the right, at the side.','The husband first, and someone beside him.'],
 ['nanad','Nananda','ननान्दृ','Husband\'s sister','Show the husband\'s brother, then a woman\'s hand in the right.','The same relation, now a woman.'],
 ['brothers','Jyeshtha and kanishtha','ज्येष्ठकनिष्ठ','Elder and younger brother','Show Mayura in front and then at the side.','One hand shape, two places.'],
 ['son','Putra','पुत्र','Son','Place Sandamsha at the belly, move it round, then hold Shikhara in the left hand.','Born from the mother, and a boy.'],
 ['bahu','Snusha','स्नुषा','Daughter-in-law','Show the son, then a woman\'s hand in the right.','The son\'s wife.'],
 ['sautan','Sapatni','सपत्नी','Co-wife','Show Pasha, the noose, then a woman\'s hand with both hands.','Pasha also means a quarrel. The story is in the hands.']]},
 sanskrit:{couple:['वामे तु शिखरं धृत्वा दक्षिणे मृगशीर्षकः ।','धृतः स्त्रीपुंसयोर्हस्तः ख्यातो भरतकोविदैः ॥'],mother:['वामे हस्तेऽर्धचन्द्रश्च सन्दंशो दक्षिणे करे ।','आवर्तयित्वा जठरे वामहस्तं ततः परम् ।','स्त्रियाः करो धृतो मातृहस्त इत्युच्यते बुधैः ॥'],father:['एतस्मिन् मातृहस्ते तु शिखरे दक्षिणेन तु ।','धृते सति पितृहस्त इत्याख्यातो मनीषिभिः ॥'],saas:['विन्यस्य कण्ठे हंसास्यं सन्दंशं दक्षिणे करे ।','उदरे च परामृश्य वामहस्तं ततः परम् ।','स्त्रियाः करो धृतः श्वश्रूहस्तस्तस्यां नियुज्यते ॥'],sasur:['एतस्यान्ते तु हस्तस्य शिखरो दक्षिणे यदि ।','धृतश्च श्वशुरस्यायं हस्त इत्युच्यते बुधैः ॥'],devar:['वामे तु शिखरं धृत्वा पार्श्वयोः कर्तरीमुखः ।','धृतो दक्षिणहस्तेन भर्तृभ्रातृकरः स्मृतः ॥'],nanad:['अन्ते त्वेतस्य हस्तस्य स्त्रीहस्तो दक्षिणे करे ।','धृतो ननान्दृहस्तः स्यादिति नाट्यविदां मतम् ॥'],brothers:['मयूरहस्तः पुरतः पार्श्वभागे च दर्शितः ।','ज्येष्ठभ्रातुः कनिष्ठस्याप्ययं हस्त इति स्मृतः ॥'],son:['सन्दंशमुदरे न्यस्य भ्रामयित्वा ततः परम् ।','धृतो वामेन शिखरं पुत्रहस्तः प्रकीर्तितः ॥'],bahu:['एतदन्ते दक्षिणेन स्त्रीहस्तश्च धृतो यदि ।','स्नुषाहस्त इति ख्यातो भरतागमकोविदैः ॥'],sautan:['दर्शयित्वा पाशहस्तं कराभ्यां स्त्रीकरावुभौ ।','धृतौ सपत्नीहस्तः स्यादिति भावविदो विदुः ॥']},
 more:{nayaka:['hermitage','Rama, Sita and Lakshmana with a sage. A husband, a wife and a husband\'s brother in one picture.'], html:`
<h3>How the system works</h3><p>Most of these are small sentences, not single signs. First show where the person comes from: the belly for birth, the throat for marriage. Then show Shikhara for a man or Mrigashirsha for a woman.</p>
<h3>In Kathak</h3><p>In gat bhav you usually become the person instead of naming them. Yashoda is a way of standing. These hands are useful when a character speaks about someone who is not there, as in <i>my mother-in-law is awake</i>, a line that many thumris use.</p>
<p class="note">The same part of the book also gives hands for the four varnas, the old social classes. We have left them out because they describe caste and not dance. An exam syllabus may still list them, so ask your teacher.</p>`,
 recap:['Eleven relations.','Shikhara for a man, Mrigashirsha for a woman.','Belly for birth, throat for marriage.','In gat bhav you become the person.']},
 quiz:[['Which hand usually stands for a woman in this list?',['Mrigashirsha','Mushti','Suchi'],0,'Shikhara stands for a man.'],['Which two hands show a married couple?',['Two Patakas','Shikhara and Mrigashirsha','Two Suchis'],1,'The left hand holds Shikhara and the right Mrigashirsha.'],['Hamsasya at the throat points to what?',['Hunger','A song','Marriage'],2,'It recalls the marriage thread.']]});

chapter('anga', 'neck', {id:'brows', title:'Seven movements of the eyebrows', body:`
<p>The brows are small, but they change a face more than anything else. This list of <i>bhru</i> movements comes from chapter 8 of the <i>Natyashastra</i>, which names seven. Some modern books and websites teach a shorter list of six.</p>`,
 verses:[{title:'The seven names', from:'Natyashastra 8.119 and 8.120', sa:['उत्क्षेपः पातनश्चैव भ्रुकुटी चतुरं भ्रुवोः ।','कुञ्चितं रेचितं चैव सहजं चेति सप्तधा ॥'], en:'Raising, lowering, knitting, the charming, the bent, the one brow raised and the natural. The brows move in these seven ways.'}],
 steps:{face:true, title:"Let's understand each movement of the brows", items:[
 ['utkshepa','Utkshepa','उत्क्षेप','Raising','Lift both brows together, or one after the other.','Wonder, joy and anger with both. With one: anger, doubt, play, seeing and hearing.'],
 ['patana','Patana','पातन','Lowering','Bring the brows down in the same way.','Envy, disgust, laughter, smelling something.'],
 ['bhrukuti','Bhrukuti','भ्रुकुटी','Knitting','Lift the brows from their roots and draw them together.','Blazing anger.'],
 ['chatura','Chatura','चतुर','Charming','Let the brows open softly, with a tiny lift.','Love, grace, gentle happiness, a pleasant touch, waking.'],
 ['kunchita','Kunchita','कुञ्चित','Bent','Bend one brow, or both, softly.','A lover\'s pretended anger, delight and playful confusion.'],
 ['rechita','Rechita','रेचित','One brow raised','Raise one brow with grace.','Pure dance.'],
 ['sahaja','Sahaja','सहज','Natural','Leave the brows as they are.','Simple, uncomplicated feelings.']]},
 more:{nayaka:['face','Brows and eyes work together. Kathak dancer Tina Tambe.'], html:`
<h3>In Kathak</h3><p>Rechita is a Kathak dancer\'s friend. One brow, lifted on sam at the end of a tukra, can say <i>did you see that?</i> without a word. In a thumri, chatura belongs to shringara and bhrukuti to the khandita nayika.</p>
<h3>Practise with a mirror</h3><ol class="steps"><li>Raise both brows for four beats and lower them for four.</li><li>Hold one brow still with a finger and raise the other. Then change.</li><li>Let go of the finger. It may take weeks, and some people can lift only one side.</li><li>Finish with sahaja and let the forehead rest.</li></ol>`,
 recap:['Seven movements in the Natyashastra.','Both brows up can mean wonder, joy or anger.','Knitted brows mean fury.','Rechita, one brow raised, belongs to pure dance.']},
 quiz:[['Which movement shows blazing anger?',['Sahaja','Bhrukuti','Chatura'],1,'The brows are drawn together.'],['What does sahaja mean?',['Natural','Raised','Crooked'],0,'The brows stay as they are.'],['Which movement does the Natyashastra give to pure dance?',['Patana','Kunchita','Rechita'],2,'One brow is raised with grace.']]});

chapter('anga', 'brows', {id:'stances', title:'Ten stances and six ways of standing', body:`
<p>The <i>Abhinaya Darpana</i> lists ten <i>mandalas</i>, stances with a set place for the feet, knees and hands. It then gives six <i>sthanakas</i>, simple ways to stand or sit. Kathak is danced mostly upright, but its poses, parans and stories borrow many of these.</p>`,
 verses:[{title:'The ten mandalas', from:'Abhinaya Darpana 260 and 261', sa:['स्थानकं चायतालीढं प्रेङ्खणप्रेरितानि च ।','प्रत्यालीढं स्वस्तिकं च मोटितं समसूचिका ।','पार्श्वसूचीति च दश मण्डलानीरितानीह ॥'], en:'Sthanaka, Ayata, Alidha, Prenkhana, Prerita, Pratyalidha, Svastika, Motita, Samasuchi and Parshvasuchi. These are the ten mandalas.'},
 {title:'The six sthanakas', from:'Abhinaya Darpana 274 and 275', sa:['पादविन्यासभेदेन स्थानकं षड्विधं भवेत् ।','समपादं चैकपादं नागबन्धस्ततः परम् ।','ऐन्द्रं च गारुडं चैव ब्रह्मस्थानमिति क्रमात् ॥'], en:'By the placing of the feet, standing is of six kinds: Samapada, Ekapada, Nagabandha, Aindra, Garuda and Brahma.'}],
 steps:{pairs:{sthanaka:twice('ardhachandra'), prerita:['shikhara','pataka'], pratyalidha:['katakamukha','shikhara'], motita:twice('tripataka')}, title:"Let's understand each stance", heads:['How to stand','What it is for'], items:[
 ['sthanaka','Sthanaka','स्थानक','Standing','Stand with the feet level and Ardhachandra at both hips.','Mandala 1. A clear, neutral start.'],
 ['ayata','Ayata','आयत','Wide','Place the feet a hand-span apart and bend both knees outward.','Mandala 2. The deep position of many other dances. Kathak uses it now and then in parans.'],
 ['alidha','Alidha','आलीढ','The archer','Place the left foot three spans in front of the right. Hold Shikhara in the left hand and Katakamukha in the right.','Mandala 3. Rama or Arjuna drawing the bow. In this painting Rama holds the bow in his left hand and draws with his right.','ravanaarrow','4% 50%'],
 ['prenkhana','Prenkhana','प्रेङ्खण','Stretched','Stretch one foot to the side of the other heel and hold Kurma with the hands.','Mandala 4.'],
 ['prerita','Prerita','प्रेरित','Thrown out','Strike one foot down three spans to the side, with bent knees. Hold Shikhara at the chest and stretch out Pataka.','Mandala 5. A strong stance for a paran.'],
 ['pratyalidha','Pratyalidha','प्रत्यालीढ','The archer reversed','Do Alidha on the other side.','Mandala 6. The arrow has flown.'],
 ['svastika','Svastika','स्वस्तिक','Crossed','Cross one foot over the other, and one hand over the other.','Mandala 7. Krishna stands like this with his flute.'],
 ['motita','Motita','मोटित','Knee by knee','Stand on the toes and touch each knee to the ground in turn, with Tripataka in both hands.','Mandala 8.'],
 ['samasuchi','Samasuchi','समसूची','Even needle','Touch the ground with the toes and both knees.','Mandala 9.'],
 ['parshvasuchi','Parshvasuchi','पार्श्वसूची','Side needle','Stay on the toes and touch one knee to the ground at the side.','Mandala 10. A quick way down, and up again, at the end of a piece.'],
 ['samapada','Samapada','समपाद','Level feet','Stand on both feet, level.','Sthanaka 1. Offering flowers, and the image of a god.'],
 ['ekapada','Ekapada','एकपाद','One foot','Stand on one leg with the other foot resting at the knee.','Sthanaka 2. Stillness, or a sage in meditation.'],
 ['nagabandha','Nagabandha','नागबन्ध','Knot of snakes','Wind one leg round the other, and one arm round the other.','Sthanaka 3. Entwined snakes.'],
 ['aindra','Aindra','ऐन्द्र','Indra\'s','Bend one leg, raise the other knee and rest a hand on it.','Sthanaka 4. Indra, or a king.'],
 ['garuda','Garuda','गारुड','The eagle\'s','From Alidha, lower one knee to the ground.','Sthanaka 5. Garuda. The source text is unclear about the hands, so ask your teacher.'],
 ['brahma','Brahma','ब्राह्म','Brahma\'s','Sit with each foot placed on the other knee.','Sthanaka 6. Prayer and meditation.']]},
 sanskrit:{sthanaka:['कटिं स्पृष्ट्वार्धचन्द्राख्यपाणिभ्यां समपादतः ।','समरेखतया तिष्ठेत् तत् स्यात् स्थानकमण्डलम् ॥'],ayata:['वितस्त्यन्तरितौ पादौ कृत्वा तु चतुरस्रकौ ।','तिर्यक् कुञ्चितजानुभ्यां स्थितिरायतमण्डलम् ॥'],alidha:['दक्षिणाङ्घ्रेश्च पुरतः वितस्तित्रितयान्तरम् ।','विन्यसेद् वामपादं च शिखरं वामपाणिना ।','कटकामुखहस्तश्च दक्षिणेन धृतो यदि ।','आलीढमण्डलमिति विख्यातं भरतादिभिः ॥'],pratyalidha:['आलीढस्य विपर्यासात् प्रत्यालीढाख्यमण्डलम् ॥'],prenkhana:['प्रसृत्यैकपदं पार्श्वे पार्ष्णिदेशस्य पादतः ।','स्थित्वान्ते कूर्महस्तेन स्थितिः प्रेङ्खणमण्डलम् ॥'],prerita:['सन्ताड्यैकं पदं पार्श्वे वितस्तित्रितयान्तरम् ।','तिर्यक् कुञ्चितजानुभ्यां स्थित्वाथ शिखरं करम् ।','विधाय वक्षस्यन्येन प्रसृता च पताकिका ।','प्रदर्शयेदिदं तज्ज्ञाः प्रेरितं मण्डलं जगुः ॥'],svastika:['दक्षिणोत्तरतः कुर्यात् पादे पादं करे करम् ।','व्यत्यासेन तदा प्रोक्तं स्वस्तिकं नाम मण्डलम् ॥'],motita:['प्रपदाभ्यां भुवि स्थित्वा जानुयुग्मेन संस्पृशेत् ।','क्रमाद् भूतलमेकैकं त्रिपताककरद्वयम् ।','कृत्वा तन्मोटितं नाम मण्डलं कथितं बुधैः ॥'],samasuchi:['पादाग्राभ्यां च जानुभ्यां भूतलं संस्पृशेद्यदि ।','मण्डलं समसूचीति कथितं पूर्वसूरिभिः ॥'],parshvasuchi:['स्थित्वा पादाग्रयुग्मेण जानुनैकेन पार्श्वतः ।','संस्पृशेद् भूतलं पार्श्वसूचीमण्डलमीरितम् ॥'],samapada:['स्थितिः समाभ्यां पादाभ्यां समपादमिति स्मृतम् ।','पुष्पाञ्जलौ देवरूपे समपादं नियुज्यते ॥'],ekapada:['जान्वाश्रित्य पदैकेन स्थितिः स्यादेकपादकम् ।','एकपादं त्विदं स्थानं निश्चले तपसि स्थितम् ॥'],nagabandha:['पादं पादेन संवेष्ट्य तथा पाणिं च पाणिना ।','स्थितिः स्यान्नागबन्धाख्या नागबन्धे प्रयुज्यते ॥'],aindra:['पादमेकं समाकुञ्च्य स्थित्वान्यपदजानुनी ।','उत्तानिते करं न्यस्य स्थितिरैन्द्रमितीरितम् ।','वासवे राजभावे च स्थानमैन्द्रं नियुज्यते ॥'],brahma:['जानूपरि पदं न्यस्य पदस्योपरि जानु च ।','स्थितं यदि भवेद् ब्राह्मं जपादिषु नियुज्यते ॥']},
 more:{nayaka:['flute','Krishna with his flute. Bundi, Rajasthan.'], html:`
<h3>About the pictures</h3><p>The 3D hands are the ones each verse names. For the legs and the line of the body, follow the words, and let your teacher correct you.</p>
<h3>In Kathak</h3><p>Look for the archer in Rama or Arjuna pieces, the crossed feet of Krishna in a murali gat, and the drop to one knee on the last sam of a paran. Between them, Kathak returns to its own upright stance.</p>
<p>Warm up first, and do not hold a deep stance if your knees hurt.</p>`,
 recap:['Ten mandalas and six sthanakas.','Alidha is the archer.','Svastika, the crossed stance, suits Krishna with his flute.','Kathak itself stays mostly upright.']},
 quiz:[['Which stance shows an archer?',['Alidha','Samapada','Brahma'],0,'The left hand holds the bow and the right draws the string.'],['Which stance is used for a sage in meditation on one leg?',['Ayata','Ekapada','Prerita'],1,'Eka is one and pada is foot.'],['How is Kathak mostly danced?',['Sitting','In a deep bend','Upright'],2,'It borrows the deeper stances for poses and stories.']]});

chapter('anga', 'turns', {id:'steps', title:'Eight steps and five leaps', body:`
<p>A <i>chari</i> is a way of moving the feet, and an <i>utplavana</i> is a leap. The <i>Abhinaya Darpana</i> lists eight of the first and five of the second.</p>`,
 verses:[{title:'The eight steps', from:'Abhinaya Darpana 299 and 300', sa:['आदौ तु चलनं प्रोक्तं पश्चाच्चङ्क्रमणं तथा ।','सरणं वेगिनी चैव कुट्टनं च ततः परम् ॥','लुठितं लोलितं चैव ततो विषमसञ्चरः ।','चारिभेदा अमी अष्टौ प्रोक्ता भरतवेदिभिः ॥'], en:'Chalana first, then Chankramana, Sarana, Vegini and Kuttana, then Luthita, Lolita and Vishama Sanchara. Those who know Bharata name these eight.'},
 {title:'The five leaps', from:'Abhinaya Darpana 283', sa:['अलगं कर्तरी वाश्वोत्प्लवनं मोटितं तथा ।','कृपालगमिति ख्यातं पञ्चधोत्प्लवनं बुधैः ॥'], en:'Alaga, Kartari, Ashva, Motita and Kripalaga. The wise know leaping in these five forms.'}],
 steps:{pairs:{sarana:twice('pataka'), vegini:['alapadma','tripataka'], alaga:twice('shikhara'), ashva:twice('tripataka'), motita:twice('tripataka')}, title:"Let's understand each step and leap", heads:['How it is done','What it is like'], items:[
 ['chalana','Chalana','चलन','Moving','Move the foot forward from its place.','Step 1. The simplest step.'],
 ['chankramana','Chankramana','चङ्क्रमण','Walking about','Lift the feet out to the sides, one after the other, and go.','Step 2.'],
 ['sarana','Sarana','सरण','Gliding','Draw one heel along the ground to the other, sideways, like a leech. Hold Pataka in both hands.','Step 3. Kathak\'s sliding steps come close.'],
 ['vegini','Vegini','वेगिनी','Swift','Run on the heels or the toes, with Alapadma and Tripataka by turns.','Step 4. A rush across the stage.'],
 ['kuttana','Kuttana','कुट्टन','Striking','Strike the ground with the heel, the toes or the whole sole.','Step 5. The nearest of the eight to tatkar.'],
 ['luthita','Luthita','लुठित','Rolling','Strike the ground while the feet are crossed.','Step 6.'],
 ['lolita','Lolita','लोलित','Trembling','Strike, then move the foot slowly without touching the ground.','Step 7. A pause in the air after a beat.'],
 ['vishama','Vishama Sanchara','विषमसञ्चर','Uneven walk','Cross the right foot round the left, then the left round the right, and go on.','Step 8.'],
 ['alaga','Alaga','अलग','Free leap','Leap and bring both feet up toward the hips, with Shikhara in both hands.','Leap 1.'],
 ['kartari','Kartari','कर्तरी','Scissors leap','Leap on the toes and land with one foot crossed behind the other.','Leap 2.'],
 ['ashva','Ashva','अश्व','Horse leap','Leap forward with the front foot and bring the back foot after it, with Tripataka in both hands.','Leap 3. Rana Pratap\'s horse Chetak, a favourite in Kathak stories.'],
 ['motita','Motita','मोटित','Side to side','Leap to one side and then to the other, with Tripataka in both hands.','Leap 4.'],
 ['kripalaga','Kripalaga','कृपालग','Heel leap','Bring each heel up to the hip in turn.','Leap 5.']]},
 sanskrit:{chalana:['स्वस्थानात् स्वस्य पादस्य चलनाच्चलनं भवेत् ॥'],chankramana:['पादयोर्बाह्यपार्श्वाभ्यामुत्क्षिप्योत्क्षिप्य यत्नतः ।','गतिर्भवेच्चङ्क्रमणं वर्णितं नाट्यकोविदैः ॥'],sarana:['चलनं तु जलूकावदेकेनान्यस्य पार्ष्णिना ।','तिर्यगाकर्षयेद् भूमिं कराभ्यां तु पताकिके ।','धृत्वा च गमनं यत्तु सरणं तदुदीरितम् ॥'],vegini:['पार्ष्णिना वा पदाग्रेण द्रुतं गत्या तु चालनम् ।','कराभ्यां चालपद्मे च त्रिपताके यथाक्रमम् ।','धृत्वा नटेद् यदि भवेद् वेगवत्त्वेन वेगिनी ॥'],kuttana:['पार्ष्णिना वा पदाग्रेण समस्तेन तलेन वा ।','यत्ताडनं भूतलस्य कुट्टनं तदुदीरितम् ॥'],luthita:['स्वस्तिकस्थितिपादाग्रे कुट्टनाल्लुठितं भवेत् ॥'],lolita:['पूर्ववत् कुट्टनं कृत्वा मन्दं मन्दमतः परम् ।','अस्पृष्टभूमेः पादस्य चालनं लोलितं भवेत् ॥'],vishama:['वेष्टयित्वा दक्षिणेन वामं वामेन दक्षिणम् ।','क्रमेण पादं विन्यस्य भवेद् विषमसञ्चरः ॥'],alaga:['उत्प्लुत्य पार्श्वयुगलं कटिदेशे तु विन्यसेत् ।','बध्वा कराभ्यां शिखरौ अलगोत्प्लवनं भवेत् ॥'],kartari:['उत्प्लुत्य प्रपदैः सव्यपादस्यैकस्य पृष्ठतः ।','कर्तरी विन्यसेदेषा स्यादुत्प्लवनकर्तरी ॥'],ashva:['पुरः पादं समुत्प्लुत्य पश्चात्पादं नियोजयेत् ।','करौ तु त्रिपताख्यौ कृत्वाश्वोत्प्लवनं भवेत् ॥'],motita:['पर्यायपार्श्वोत्प्लवनं कर्तरीव तु मोटिता ।','त्रिपताके च करयोः कृत्वा शश्वत्प्रकाशनात् ॥'],kripalaga:['पार्ष्णिमेकैकपादस्य कटौ पर्यायतो न्यसेत् ।','अर्धचन्द्रकलामध्ये न्यस्तमन्यत् कृपालगम् ॥']},
 more:{nayaka:['white','Two dancers in step. In Kathak the footwork is the instrument.'], html:`
<h3>Where Kathak goes further</h3><p>The old list has one striking step, Kuttana, with three ways to strike: heel, toes and whole foot. Kathak built a whole art on it. Tatkar uses the flat foot. Heels and toes add lighter and sharper sounds, and a ladi weaves them together.</p>
<h3>Try it</h3><ol class="steps"><li>Strike with the flat foot, right and left, for four beats.</li><li>Strike with the heel only for four beats.</li><li>Strike with the toes only for four beats.</li><li>Mix them: flat, heel, flat, toes.</li></ol>
<p>Leap only on a floor with some give, and land softly with bent knees.</p>
<p class="note">The descriptions of the leaps are very short in the text. Teachers read them in different ways.</p>`,
 recap:['Eight charis and five utplavanas.','Kuttana, the strike, is nearest to tatkar.','Sarana glides and Vegini runs.','Ashva is the leap of the horse.']},
 quiz:[['Which step strikes the ground?',['Sarana','Kuttana','Chalana'],1,'With the heel, the toes or the whole sole.'],['What is an utplavana?',['A leap','A glance','A drum'],0,'The Abhinaya Darpana lists five.'],['Sarana moves like which creature?',['A horse','A peacock','A leech'],2,'One heel is drawn along the ground to the other.']]});

chapter('rasa', 'passing-moods', {id:'styles', title:'Natural or stylised: the ways to stage a feeling', body:`
<p>The <i>Natyashastra</i> asks one more question. You know the feeling. Now, in what manner will you show it? It offers two <i>dharmis</i>, or practices, and four <i>vrittis</i>, or styles.</p>`,
 steps:{title:"Let's understand the two practices and four styles", heads:['What it means','In Kathak'], items:[
 ['loka','Lokadharmi','लोकधर्मी','The way of the world','Show things as people really do them, simply and without decoration.','You call a friend with the same hand you would use at home. Much of thumri abhinaya feels like this.','butter'],
 ['natya','Natyadharmi','नाट्यधर्मी','The way of the stage','Use the stage\'s own language: gesture, dance, one actor in two parts, things that are not there.','An empty hand holds a veil. One dancer is both Radha and Krishna. All of gat bhav rests on this.','ghunghat'],
 ['kaishiki','Kaishiki','कैशिकी','The graceful style','Beautiful dress, song, dance and love. It comes from the Sama Veda.','Shringara and hasya. A thumri, or lasya.','savant'],
 ['sattvati','Sattvati','सात्त्वती','The noble style','Strength of spirit, generosity and joy, without grief. It comes from the Yajur Veda.','Vira and adbhuta. Krishna lifts Govardhan.','govardhan'],
 ['arabhati','Arabhati','आरभटी','The fierce style','Fighting, leaping, trickery and magic. It comes from the Atharva Veda.','Raudra, bhayanaka and bibhatsa. A battle paran.','ravanafight'],
 ['bharati','Bharati','भारती','The style of words','Speech leads. It comes from the Rig Veda.','Karuna and adbhuta. In a recital, it is closest to a kavit or a spoken story.','ramasita']]},
 more:{html:`
<h3>Four regions</h3><p>The book also names four regional manners, or <i>pravrittis</i>: how people of a region dress, speak and behave on stage.</p>
<table><thead><tr><th>Manner</th><th>Region</th><th>Styles it prefers</th></tr></thead><tbody><tr><td>Avanti</td><td>West and centre, such as Malwa and Saurashtra</td><td>Sattvati and Kaishiki</td></tr><tr><td>Dakshinatya</td><td>South</td><td>Kaishiki, with much song and dance</td></tr><tr><td>Panchali</td><td>North, such as Panchala and Shurasena</td><td>Sattvati and Arabhati</td></tr><tr><td>Odra Magadhi</td><td>East, such as Magadha and Vanga</td><td>Bharati and Kaishiki</td></tr></tbody></table>
<p>Braj, the land of Krishna, lies in old Shurasena. These are ideas about theatre from long before Kathak, so do not read them as a map of today\'s dances.</p>
<h3>Try it</h3><p>Drink a glass of water. First, with a real glass. Then with an empty hand, in time with eight beats, so that a person across the room can tell it is cold. You have crossed from lokadharmi to natyadharmi.</p>`,
 recap:['Lokadharmi is natural. Natyadharmi is stylised.','Four vrittis: graceful, noble, fierce, verbal.','Each vritti is traced to one Veda.','Gat bhav is natyadharmi through and through.']},
 quiz:[['An empty hand holds an imagined flute. Which practice is this?',['Lokadharmi','Natyadharmi'],1,'The stage has its own language.'],['Which style suits shringara?',['Kaishiki','Arabhati','Bharati'],0,'It is the graceful style.'],['Arabhati is full of what?',['Quiet talk','Fighting and leaping','Sleep'],1,'It suits fury, fear and disgust.']]});

chapter('taal', 'laya', {id:'ten-pranas', title:'The ten life breaths of taal', body:`
<p>Theory books say that a taal lives through ten things, its <i>dasha prana</i>. The list is old, and some of the ten are hardly used today. Kathak exams often ask for them, so here they are in Hindustani terms.</p>`,
 verses:[{title:'The ten names', from:'Traditional. Textbooks quote it from the Sangita Makaranda.', sa:['कालो मार्गः क्रियाङ्गानि ग्रहो जातिः कला लयः ।','यतिः प्रस्तारकश्चेति तालप्राणा दश स्मृताः ॥'], en:'Time, path, action, parts, start, family, division, tempo, shape and expansion. These are remembered as the ten breaths of taal.'}],
 steps:{title:"Let's understand each prana", heads:['What it means','In your practice'], items:[
 ['kaala','Kaal','काल','Time','The time that music and dance take, measured in even units.','The matra is your unit. Everything else is built from it.'],
 ['marga','Marg','मार्ग','Path','Old rules for how many beats each action of the hand should last.','Mostly history now. Think of a slow Teentaal and a fast one: the same road at a different scale.'],
 ['kriya','Kriya','क्रिया','Action','The hand movements that show the taal. Some sound, and some are silent.','A clap is <i>sashabda</i>, with sound. Khali and the finger counts are <i>nihshabda</i>, silent.'],
 ['anga','Ang','अङ्ग','Parts','The parts that make up a cycle.','The vibhags. Jhaptaal has four: 2, 3, 2 and 3.'],
 ['graha','Graha','ग्रह','Start','Where the music begins against the taal. <i>Sam</i> graha starts on sam. <i>Visham</i> graha starts elsewhere: <i>atit</i> after sam, <i>anagat</i> before it.','Many bandishes start before sam and arrive on it. Books do not all use atit and anagat in the same way, so check with your teacher.'],
 ['jati','Jati','जाति','Family','The number that groups the beat: tisra 3, chatasra 4, khanda 5, mishra 7 and sankirna 9.','Say <i>ta ki ta</i> for tisra and <i>ta ka dhi mi</i> for chatasra.'],
 ['kala','Kala','कला','Division','How finely each action is divided.','Close to what you do in dugun and chaugun, when one beat holds more steps.'],
 ['laya','Laya','लय','Tempo','Slow, medium and fast.','Vilambit, madhya and drut. See the chapter on laya.'],
 ['yati','Yati','यति','Shape','How a piece swells or shrinks as it goes.','Sama stays even. Srotogata grows like a river. Gopuchcha narrows like a cow\'s tail. Mridanga is widest in the middle, and Damaru is narrowest there.'],
 ['prastara','Prastar','प्रस्तार','Expansion','Working out every way a pattern can be arranged.','This is the thinking behind a ladi: one phrase, turned over and over.']]},
 more:{nayaka:['tabla','A taal is more than its beats.'], html:`
<h3>See the shape of a yati</h3>
<table><thead><tr><th>Yati</th><th>Three lines of bols</th></tr></thead><tbody><tr><td>Sama</td><td>takita takita<br>takita takita<br>takita takita</td></tr><tr><td>Srotogata</td><td>takita<br>takita takita<br>takita takita takita</td></tr><tr><td>Gopuchcha</td><td>takita takita takita<br>takita takita<br>takita</td></tr><tr><td>Mridanga</td><td>takita<br>takita takita takita<br>takita</td></tr><tr><td>Damaru</td><td>takita takita takita<br>takita<br>takita takita takita</td></tr></tbody></table>
<p class="note">Older books define yati by speed, slow to fast or fast to slow. Dancers usually explain it by length, as here.</p>
<h3>Try it</h3><p>Say the gopuchcha lines over Teentaal and finish with a tihai. You have the beginning of a composition.</p>`,
 recap:['Ten pranas, from time to expansion.','A clap is an action with sound, and khali is silent.','Five jatis: 3, 4, 5, 7 and 9.','Yati is the shape of a piece.']},
 quiz:[['Which kind of kriya is khali?',['Silent','With sound'],0,'It is nihshabda.'],['How many counts are in khanda jati?',['Three','Five','Nine'],1,'Tisra is 3 and sankirna is 9.'],['Which yati narrows like a cow\'s tail?',['Sama','Srotogata','Gopuchcha'],2,'Srotogata does the opposite and grows like a river.']]});

// Four more single hands from the same book, and more books, added to chapters that already exist.
MORE['single-hand'].html += `
<h3>Four more in the same book</h3><p>After the twenty-eight, the text adds these. Part of the passage about Kataka is lost.</p>` + cards([
 ['Vyaghra, tiger','Mrigashirsha with the thumb and little finger bent. A tiger, a frog, a monkey, a shell.'],['Ardhasuchi, half needle','Kapittha with the forefinger raised. A sprout, a young bird, a large insect.'],['Kataka, bracelet','Sandamsha with the middle and ring fingers brought in. Seeing, calling someone, moving.'],['Palli, village','Mayura with the middle finger laid on the back of the forefinger. A village.']]);
MORE.compare.html = MORE.compare.html.replace('<dt>Sangita Ratnakara</dt>', `<dt>Abhinavabharati</dt><dd>Abhinavagupta, about the year 1000. The great commentary on the Natyashastra, and the fullest account of rasa.</dd><dt>Dasharupaka</dt><dd>Dhananjaya, 10th century. Ten kinds of play, and the nayakas and nayikas that dancers still study.</dd><dt>Gita Govinda</dt><dd>Jayadeva, 12th century. A poem of Radha and Krishna. Many Kathak dancers perform its songs.</dd><dt>Sangita Ratnakara</dt>`);
const sec = id => LIBRARY.find(s => s.id === id);
sec('mudras').blurb = 'All 28 single-hand gestures on a hand you can turn, 23 for two hands, and hands for gods, planets and family.';
sec('anga').name = 'Head, eyes, stances and steps'; sec('anga').blurb = 'Head, eyes, neck and brows, then stances, turns, steps, leaps and walks.';
sec('taal').blurb = 'The words of rhythm and the ten pranas, with the practice page beside you.';
sec('rasa').blurb = 'The nine flavours of feeling, how a dancer creates them, and the styles of staging them.';
sec('taal').sources.push(['Ten pranas of taal, Gandharv Kendra','https://sites.google.com/view/gandharvshastra/TheoryofMusic/TaalShastra/10-pranas-of-taal']);
sec('rasa').sources.push(['Natyashastra chapter 22, styles','https://www.wisdomlib.org/hinduism/book/the-natyashastra/d/doc210151.html'], ['Natyashastra chapter 14, regions and practices','https://www.wisdomlib.org/hinduism/book/the-natyashastra/d/doc210080.html']);
}
