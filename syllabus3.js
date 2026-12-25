// The syllabus order for hands, the body, and nayakas and nayikas. The format is explained at the top of syllabus1.js.
{
const {terms, people, table, steps, list} = LAYOUT;
const k = o => Object.fromEntries(Object.entries(o).map(([id, t]) => [id, {k:t}]));

// ---------- Hands ----------
SYLLABUS['single-hand'] = {term:'Asamyukta hasta', hi:'असंयुक्त हस्त', en:'the 28 single-hand gestures',
 def:`<p><b>Asamyukta hastas</b> are gestures made with <b>one hand</b>. The <i>Abhinaya Darpana</i> names 28. Each has a fixed shape, and a list of uses called its <b>viniyoga</b>.</p><p>Schools shape a few of them differently, so match yours to your guru's.</p>`,
 list:'The 28 hastas, one by one', labels:['How to make it','What it is used for (viniyoga)'],
 it:k({pataka:'A blessing, the rain clouds of a Malhar piece, or Yashoda telling Krishna to stop.',tripataka:'Krishna\'s crown, or the flame of the lamp in a vandana.',ardhapataka:'The river bank in a panghat ki gat.',kartarimukha:'Lightning in a storm, or two lovers parted in a thumri.',mayura:'Placing the tilak on the forehead, or a peacock.',ardhachandra:'The hand at the waist, or the half moon in Shiva\'s hair.',arala:'Shiva or Mirabai drinks the poison.',shukatunda:'Rama lets the arrow go.',mushti:'Holding a sword, or Krishna wrestling at Mathura.',shikhara:'Rama\'s bow, or a firm yes in the story.',kapittha:'Holding the edge of the veil in ghunghat.',katakamukha:'Picking flowers and threading a garland for Krishna. Many dancers also hold it at the chest between movements.',suchi:'Pointing, counting one, or scolding little Krishna.',chandrakala:'The crescent moon of Shiva.',padmakosha:'The ball that falls into the river in the Kaliya story.',sarpashirsha:'The hood of the serpent Kaliya.',mrigashirsha:'Both hands together hold Krishna\'s flute.',simhamukha:'Durga\'s lion.',kangula:'The little bells on the waist of the child Krishna.',alapadma:'A lotus in bloom, or beauty itself. A favourite flourish at the end of a tukra.',chatura:'Talking about the eyes, or a little sadness.',bhramara:'The bee that will not leave the nayika alone.',hamsasya:'Putting on kajal, holding a pearl, or explaining a point.',hamsapaksha:'Building the bridge to Lanka.',sandamsha:'Offering a flower in the vandana.',mukula:'Feeding little Krishna.',tamrachuda:'The rooster that ends the night too soon.',trishula:'Shiva\'s trident, or the bel leaf offered to him.'}),
 html:`<h2>Families of hastas</h2><p>The verse is cleverly ordered. Learn the family and you will not mix up the members.</p>
${table(['Start from','Change','You have'],[['Pataka','Bend the ring finger','Tripataka'],['Tripataka','Bend the little finger too','Ardhapataka'],['Mushti','Raise the thumb','Shikhara'],['Shikhara','Bend the forefinger over the thumb','Kapittha'],['Mushti','Stretch the forefinger','Suchi'],['Suchi','Open the thumb','Chandrakala']])}
<h2>How to practise</h2>
${steps(['Learn four a day. Seven days cover all twenty-eight.','Say the verse as you make each hasta. It remembers the order for you.','Make every shape with both hands.','Keep the wrist and fingers firm but not stiff.','Choose one viniyoga for each and show it to someone. Can they guess it?'])}
<h2>Four more in the same book</h2><p>After the twenty-eight, the text adds these. Part of the passage about Kataka is lost.</p>
${terms([['Vyaghra','tiger','Mrigashirsha with the thumb and little finger bent. A tiger, a frog, a monkey, a shell.'],['Ardhasuchi','half needle','Kapittha with the forefinger raised. A sprout, a young bird, a large insect.'],['Kataka','bracelet','Sandamsha with the middle and ring fingers brought in. Seeing, calling someone, moving.'],['Palli','village','Mayura with the middle finger laid on the back of the forefinger. A village.']])}`};

SYLLABUS['two-hands'] = {term:'Samyukta hasta', hi:'संयुक्त हस्त', en:'the 23 two-hand gestures',
 def:`<p><b>Samyukta hastas</b> are gestures made with <b>both hands joined</b> or working together. The <i>Abhinaya Darpana</i> names 23. Most are built from two single hastas, so learn those first.</p>`,
 list:'The 23 hastas, one by one', labels:['How to make it','What it is used for (viniyoga)'],
 it:k({anjali:'Every vandana, and the namaskar at the end.',kapota:'Speaking humbly to the guru.',karkata:'The lazy stretch of someone just awake.',svastika:'The crossed wrists of many poses.',dola:'The relaxed arms before a dance begins.',pushpaputa:'Offering flowers at the start of a recital.',utsanga:'A shy nayika, or Radha remembering an embrace.',shivalinga:'A Shiv vandana.',katakavardhana:'The wedding of Rama and Sita.',kartarisvastika:'The trees of Vrindavan.',shakata:'The cart demon that baby Krishna kicks over.',shankha:'Krishna blows his conch before the battle.',chakra:'Vishnu\'s discus.',samputa:'Vasakasajja opens her jewel box.',pasha:'The quarrel of Kalahantarita, or the noose of Yama.',kilaka:'Radha and her sakhi share a secret.',matsya:'The first avatar.',kurma:'The second avatar.',varaha:'The third avatar.',garuda:'Vishnu arrives on his eagle.',nagabandha:'The coils of Kaliya.',khatva:'Vasakasajja prepares the bed.',bherunda:'A pair of birds in the garden, which makes Virahotkanthita sigh.'}),
 html:`<h2>How to read the pictures</h2><p>The small pictures show which single hastas each gesture is made from. They stand apart, so follow the words to see how the hands join.</p>
<h2>Pairs that help the memory</h2>${list(['<b>Pasha and kilaka.</b> Hooked forefingers show a quarrel. Hooked little fingers show affection.','<b>Shankha, chakra and garuda</b> belong to Vishnu.','<b>Matsya, kurma and varaha</b> are the first three avatars.','<b>Chakra, samputa and kurma</b> grow out of one another as the fingers bend.'])}`};

SYLLABUS['using-hands'] = {term:'Hasta viniyoga', hi:'हस्त विनियोग', en:'how a gesture gets its meaning',
 def:`<p><b>Viniyoga</b> means use. One hasta can say many things. Its meaning comes from its <b>place</b>, its <b>movement</b> and the <b>eyes</b> that go with it.</p>`,
 html:`<h2>One hasta, eight meanings: Pataka</h2>
${table(['Meaning','How the hand moves','What the eyes do'],[['Stop','Palm forward, a sharp halt','Steady'],['A blessing','The same palm, higher and softer','Lowered to the person'],['A river','Palm down, rippling along at the waist','Follow the water'],['A cloud','Both hands high, drifting','Look up'],['Wind','The hand sweeps past the face','The head turns after it'],['A door','Two hands side by side, then opening','Look through'],['I, myself','The palm turns to your own chest','Meet the listener'],['Silence','The hand lowers slowly, as if pressing sound down','Half closed']])}
[[lucknow3|Hands near the face, soft wrists, a tilt of the head. The shape is only the beginning.]]
<h2>Three questions for every gesture</h2>${list(['<b>Where is it?</b> High, middle or low.','<b>How does it move?</b> Sharp, slow, round or trembling.','<b>Who is looking, and with what bhava?</b>'])}
<h2>Hastak in Kathak</h2><p>The flowing arm and hand movements of Kathak are called <b>hastaks</b>. They pass from one shape to the next, and many everyday gestures are used as they are. To call a friend in a gat bhav, simply call them. Exams still ask for the formal names, and the names help you to say what your hands are doing.</p>
<h2>Try it</h2><p>Take <b>Mrigashirsha</b>. Show a flute, then the ash on Shiva's forehead, then call someone. Keep the shape and change only the place, the movement and the eyes.</p>`};

SYLLABUS.gods = {term:'Dashavatara hasta', hi:'दशावतार हस्त', en:'hands for the ten avatars of Vishnu',
 def:`<p><b>Dashavatara hastas</b> show the ten forms that <b>Vishnu</b> took to protect the world. The <i>Abhinaya Darpana</i> gives a pair of hands for each.</p><p>A short dance through all ten is a favourite item for students.</p>`,
 list:'The ten avatars, one by one', labels:['Which hastas','The story it tells'],
 html:`<div class="gal">[[varaha|Varaha, the boar]][[narasimha|Narasimha, the man-lion]][[govardhan|Krishna lifts Mount Govardhan]][[flute|Krishna with his flute]]</div>
<p class="note">These ten follow the Abhinaya Darpana, which has Balarama as the eighth and Krishna as the ninth. Other lists name the Buddha as one of the ten.</p>
<h2>In Kathak</h2><p>A Dashavatar piece or kavitt gives each avatar one picture inside a cycle, with a quick <b>palta</b> between them. Make the picture in one beat, hold it so that people can read it, then let it go.</p>`};
SYLLABUS.deities = {term:'Devata hasta', hi:'देवता हस्त', en:'hands for gods and guardians',
 def:`<p><b>Devata hastas</b> name a god with a pair of hands. The <i>Abhinaya Darpana</i> gives sixteen: nine great deities, and seven guardians of the directions, the <b>dikpalas</b>, with Shiva as the eighth.</p>`,
 list:'The sixteen, one by one', labels:['Which hastas','Who this is'], groups:{brahma:'The great deities', indra:'The dikpalas, guardians of the directions'},
 html:`<h2>The eight directions</h2>${table(['Direction','Dikpala'],[['East, <i>purva</i>','Indra'],['South-east, <i>agneya</i>','Agni'],['South, <i>dakshina</i>','Yama'],['South-west, <i>nairritya</i>','Nirriti'],['West, <i>pashchima</i>','Varuna'],['North-west, <i>vayavya</i>','Vayu'],['North, <i>uttara</i>','Kubera'],['North-east, <i>ishanya</i>','Ishana, a form of Shiva']])}
[[shivaparvati|Shiva and Parvati in the forest, painted in Kangra about 1810 to 1820.]]
<h2>In Kathak</h2><p>A vandana or a Shiv paran usually shows a god by what the god wears and does.</p>
${terms([['Shiva','','The crescent moon in the hair, the Ganga flowing down, the trident, the drum.'],['Ganesha','','One hand traces the trunk, and the ears fan.'],['Saraswati','','The hands rest on a vina.'],['Lakshmi','','A lotus at each shoulder.'],['Durga','','The bow drawn, and the lion\'s walk.']])}`};
SYLLABUS.planets = {term:'Navagraha hasta', hi:'नवग्रह हस्त', en:'hands for the nine planets',
 def:`<p>The <b>navagraha</b> are the nine heavenly bodies of Indian astronomy: the sun, the moon, five planets, and <b>Rahu</b> and <b>Ketu</b>, the points where the moon's path crosses the sun's. The <i>Abhinaya Darpana</i> gives a pair of hands for each.</p>`,
 list:'The nine, one by one', labels:['Which hastas','What it is'],
 html:`<h2>A way to remember them</h2><p>Seven of the nine are the days of the week, in order. Say the day, make the hands, and move on. Add Rahu and Ketu at the end.</p>
<h2>Try it</h2><p>Set a slow Rupak, seven beats, on the <a href="taal.html">practice page</a>. Show one planet on each beat, from Ravivar to Shanivar.</p>`};
SYLLABUS.family = {term:'Bandhava hasta', hi:'बान्धव हस्त', en:'hands for family relations',
 def:`<p><b>Bandhava hastas</b> name eleven family relations. <b>Shikhara</b> usually stands for a man and <b>Mrigashirsha</b> for a woman. First show where the person comes from, the belly for birth or the throat for marriage, then who it is.</p>`,
 list:'The eleven, one by one', labels:['Which hastas','How to read it'],
 html:`<h2>In Kathak</h2><p>In gat bhav you usually become the person instead of naming them. Yashoda is a way of standing. These hands help when a character speaks about someone who is not there, as in <i>my mother-in-law is awake</i>, an idea that many thumris use.</p>
[[hermitage|Rama, Sita and Lakshmana with a sage. A husband, a wife and a husband's brother in one picture.]]
<p class="note">The same part of the book also gives hands for the four varnas, the old social classes. We have left them out because they describe caste and not dance. An exam syllabus may still list them, so ask your teacher.</p>`};

// ---------- Head, eyes, neck, brows, stances, steps ----------
const b = (u, k, w) => ({u, k, w});
SYLLABUS.head = {term:'Shiro bheda', hi:'शिरो भेद', en:'the nine movements of the head',
 def:`<p><b>Shiro bheda</b> means the kinds of head movement: <b>shiras</b>, head, and <b>bheda</b>, kind. The <i>Abhinaya Darpana</i> names nine.</p><p>The head tells the audience yes or no, near or far, pride or shyness, before the hands say anything.</p>`,
 list:'The nine shiro bhedas, one by one', labels:['How to do it','What it is for (viniyoga)'], auto:true,
 it:{
 sama:b(['The start of a dance','Prayer','Pride','Pretended anger in love','Stillness'],'The first moment of thaat, and the last moment on sam.','निश्चलम्=motionless|नति=bending down|उन्नति=raising up|वर्जितम्=free of'),
 udvahita:b(['A flag','The moon and the sky','A mountain','Anything that flies or stands high'],'Looking up at the clouds in a rain piece, or the chin lifted on sam.','ऊर्ध्वभाग=the upper side|उन्नत=raised|आननम्=face'),
 adhomukha:b(['Shyness','Sorrow','Bowing','Worry','Something lying below','Bathing in a river'],'A shy nayika, or the bow at the end of a vandana.','अधस्तात्=downward|नमितम्=bent|वक्त्रम्=face'),
 alolita:b(['Sleepiness','Illness','Being possessed','Dizziness','Helpless laughter'],'Someone drunk with love or sleep in a gat bhav.','मण्डलाकारम्=in the shape of a circle|उद्भ्रान्तम्=whirled round|शिरः=head'),
 dhuta:b(['Saying "it is not so"','Looking to both sides','Wonder','Sadness','Cold','Fear','Refusing'],'Radha refuses to go with Krishna, or looks to see if anyone is watching.','वामदक्षिण=left and right|भागेषु=to the sides|चलितम्=moved'),
 kampita:b(['Anger','Saying "wait"','Asking','Counting','Calling','Scolding'],'Yashoda scolds Krishna, or a dancer counts the beats of a lehra.','ऊर्ध्व=up|अधोभाग=down|चलितम्=moved'),
 paravritta:b(['Anger','Shyness','Hiding the face','Disrespect','Showing the hair'],'Khandita will not look at her beloved, or the face goes behind the veil.','पराङ्मुखीकृतम्=turned to face away|शीर्षम्=head'),
 utkshipta:b(['"Take this"','"Come here"','Supporting someone','Agreeing'],'A sakhi calls Radha to one side.','पार्श्व=to the side|ऊर्ध्वभाग=upward|चलितम्=moved'),
 parivahita:b(['Being in love','Longing','Singing praise','Contentment','Thinking'],'Enjoying the sound of the flute, or a line of thumri.','पार्श्वयोः=to both sides|चामरम्=a royal fly whisk|इव=like')},
 html:`<h2>The head in a chakkar</h2><p>In chakkars the head turns last and arrives first. Keep your eyes on one spot, turn the body, and let the head follow at the last moment.</p>
[[solo10|A level head and a direct gaze. This is sama.]]
<h2>Common mistakes</h2>${list(['Moving the shoulders with the head.','Holding the breath.','Moving the head without letting the eyes know why.'])}
<h2>Try it</h2><p>Set a slow Teentaal. Give each shiro bheda four beats, and return to sama for four beats in between. Then add a reason for each one.</p>`};

SYLLABUS.eyes = {term:'Drishti bheda', hi:'दृष्टि भेद', en:'the eight glances',
 def:`<p><b>Drishti bheda</b> means the kinds of glance: <b>drishti</b>, sight, and <b>bheda</b>, kind. The <i>Abhinaya Darpana</i> names eight.</p><p>The eyes lead the mind of the audience. Keep the head still, so that only the eyes work.</p>`,
 list:'The eight drishti bhedas, one by one', labels:['How to do it','What it is for (viniyoga)'], auto:true,
 it:{
 sama:b(['The start of a dance','A balance','Guessing another\'s thoughts','Wonder','The image of a deity'],'The calm gaze at the beginning of thaat.','वीक्षणम्=looking|सुरनारीवत्=like a woman of heaven|सानन्दम्=with joy'),
 alokita:b(['A potter\'s wheel turning','Showing everything there is','Asking for something'],'Looking round a crowded river bank.','आशु=quick|भ्रमणम्=circling|स्फुट=wide open|वीक्षणम्=look'),
 sachi:b(['A hint','Touching the moustache','Aiming an arrow','Remembering','A secret signal'],'<b>Kataksh</b>, the quick sidelong glance, is its close cousin.','स्वस्थाने=in its own place|तिर्यगाकारम्=slanting|अपाङ्ग=corner of the eye|वलनम्=turning'),
 pralokita:b(['Things on both sides','Pointing','Moving','A slow mind'],'Searching for Krishna behind the trees.','चलनम्=moving|पार्श्वभागयोः=to the two sides'),
 nimilita:b(['A snake','Being under another\'s power','Prayer','Meditation','Greeting','Looking at something tiny'],'A vandana, or a nayika lost in a memory.','दृष्टेः=of the eye|अर्धविकासेन=by half opening|मीलिता=closed'),
 ullokita:b(['The tip of a flag','A temple tower','The moon','A past life','Height'],'Virahotkanthita looks at the moon.','ऊर्ध्वभागे=upward|विलोकनम्=looking'),
 anuvritta:b(['An angry look','A warm invitation'],'Khandita looks him up and down. The rest of the face decides what it means.','ऊर्ध्वाधः=up and down|वीक्षणम्=looking|वेगात्=with speed'),
 avalokita:b(['A shadow','Thinking','Walking','Tired from study','Looking at oneself'],'Radha sees her own reflection in the water.','अधस्तात्=downward|दर्शनम्=seeing')},
 html:`<h2>A small exercise</h2>
${steps(['Hold a finger at arm\'s length and look at it for four beats: <b>sama</b>.','Move only your eyes to the right corner and back: <b>sachi</b>.','Look side to side, one beat each: <b>pralokita</b>.','Look up for two beats and down for two: <b>ullokita</b> and <b>avalokita</b>.','Close your eyes and rest for eight beats.'])}
<p>Two minutes is plenty. Stop if your eyes ache.</p>
[[solo9|Kohl makes the eyes readable from the back row.]]
<h2>Kataksh</h2><p>The trick of a good kataksh is in the lid. Lower it a little, look, and look away before the other person is sure of what they saw.</p>`};

SYLLABUS.neck = {term:'Griva bheda', hi:'ग्रीवा भेद', en:'the four movements of the neck',
 def:`<p><b>Griva bheda</b> means the kinds of neck movement: <b>griva</b>, neck, and <b>bheda</b>, kind. The <i>Abhinaya Darpana</i> names four.</p><p>The neck keeps a pose alive. The shoulders stay still.</p>`,
 list:'The four griva bhedas, one by one', labels:['How to do it','What it is for (viniyoga)'], auto:true,
 it:{
 sundari:b(['The start of affection','Effort','Saying "well done"','Spreading','Happy agreement'],'The tiny slide in thaat, in time with the lehra.','तिर्यक्=sideways|चञ्चलिता=moved lightly|ग्रीवा=neck'),
 tirashchina:b(['Sword practice','The movement of a snake'],'Kaliya the serpent, or the swing of a sword in a battle paran.','पार्श्वयोः=on both sides|ऊर्ध्वभागे=upward|सर्पयानवत्=as a snake glides'),
 parivartita:b(['Dances of love','A kiss on both cheeks'],'Shringara in a thumri.','सव्यापसव्य=left and right|चलिता=moved|अर्धचन्द्रवत्=like a half moon'),
 prakampita:b(['"You and I"','Folk dances','A swing'],'The peacock in mor ki gat.','पुरः=forward|पश्चात्=back|प्रचलनात्=from moving|कपोतीकण्ठकम्पवत्=like the trembling of a dove\'s throat')},
 html:`<h2>Learning the slide of sundari</h2>
${steps(['Stand with your back against a wall, shoulders touching it.','Put your palms together above your head.','Try to touch your ear to your arm without tilting the head.','At first it moves a finger\'s width. That is enough.'])}
[[lucknow|Small movements of the neck and wrists make a pose breathe.]]
<h2>A five-minute practice</h2>
${steps(['Set a slow Teentaal on the <a href="taal.html">practice page</a>.','Hold sama for one cycle.','Do one griva bheda for four beats each way.','Add a drishti that follows it.','Finish on sam, looking straight ahead.'])}<p>Stop if your neck hurts, and never force a movement.</p>`};

SYLLABUS.brows = {term:'Bhru bheda', hi:'भ्रू भेद', en:'the seven movements of the eyebrows',
 def:`<p><b>Bhru bheda</b> means the kinds of brow movement. The <i>Natyashastra</i>, chapter 8, names seven. Some modern books teach a shorter list of six.</p><p>The brows are small, but they change a face more than anything else.</p>`,
 list:'The seven bhru bhedas, one by one', labels:['How to do it','What it is for'], auto:true,
 it:{utkshepa:b(['Wonder','Joy','Anger','Doubt','Play','Seeing and hearing'],'Yashoda sees the universe in Krishna\'s mouth.'),patana:b(['Envy','Disgust','Laughter','Smelling something'],'A gopi meets her rival.'),bhrukuti:b(['Blazing anger'],'Khandita, or Durga before the battle.'),chatura:b(['Love','Grace','Gentle happiness','A pleasant touch','Waking'],'Shringara in a thumri.'),kunchita:b(['A lover\'s pretended anger','Delight','Playful confusion'],'Radha pretends to be cross.'),rechita:b(['Pure dance'],'One brow lifted on sam at the end of a tukra.'),sahaja:b(['Simple, uncomplicated feelings'],'The resting face of nritta.')},
 html:`<h2>How to practise, with a mirror</h2>
${steps(['Raise both brows for four beats and lower them for four.','Hold one brow still with a finger and raise the other. Then change.','Let go of the finger. It may take weeks, and some people can lift only one side.','Finish with <b>sahaja</b> and let the forehead rest.'])}
[[face|Brows and eyes work together. Kathak dancer Tina Tambe.]]`};

SYLLABUS.stances = {term:'Mandala aur sthanaka', hi:'मण्डल और स्थानक', en:'ten stances and six ways of standing',
 def:`<p>A <b>mandala</b> is a stance with a set place for the feet, knees and hands. The <i>Abhinaya Darpana</i> gives ten. A <b>sthanaka</b> is a simple way to stand or sit. It gives six.</p><p>Kathak is danced mostly upright, in <b>samapada</b>, but its poses, parans and stories borrow many of these.</p>`,
 list:'The stances, one by one', labels:['How to stand','What it is for'], groups:{sthanaka:'The ten mandalas', samapada:'The six sthanakas'},
 it:k({sthanaka:'The ready position before a piece.',ayata:'Now and then in parans and battle scenes.',alidha:'Rama strings the bow.',svastika:'Krishna in murali ki gat.',parshvasuchi:'The drop to one knee on the last sam of a paran.',samapada:'The home stance of Kathak.',ekapada:'Shiva or a sage in tapasya.'}),
 html:`<p class="note">The small pictures show the hands that each verse names. For the legs and the line of the body, follow the words, and let your teacher correct you.</p>
[[flute|Krishna with his flute, one foot crossed over the other. Bundi, Rajasthan.]]
<p>Warm up first, and do not hold a deep stance if your knees hurt.</p>`};

SYLLABUS.turns = {term:'Bhramari', hi:'भ्रमरी', en:'the seven turns',
 def:`<p>A <b>bhramari</b> is a turn of the whole body. The word shares its root with <i>bhramara</i>, the circling bee. The <i>Abhinaya Darpana</i> names seven. Kathak's own turn is the <b>chakkar</b>.</p>`,
 list:'The seven bhramaris, one by one', labels:['How to do it','What it is like'],
 html:`<h2>The Kathak chakkar</h2>
<p>The common chakkar turns on the left heel, with the right foot marking the beats around it. Teachers count it in different ways, with <b>five steps</b>, <b>three</b> or <b>one</b> to each turn. Fewer steps make a faster spin.</p>
<div class="pair">[[rounds1|Arms wide at the start of a turn.]][[greenspin|Two dancers turning together.]]</div>
<h2>How to turn without feeling dizzy</h2>
${steps(['Choose a spot at eye level straight ahead.','Begin to turn the body and keep your eyes on the spot.','At the last moment, whip the head round and find the spot again.','Keep the weight on one line, from the heel to the crown.','Finish by looking at your spot and breathing out.'])}
<p>Do sets of three, then stop and stand still. Increase slowly. Practise on a clear floor, and stop if you feel sick.</p>`};

SYLLABUS.steps = {term:'Chari aur utplavana', hi:'चारी और उत्प्लवन', en:'eight steps and five leaps',
 def:`<p>A <b>chari</b> is a way of moving the feet. An <b>utplavana</b> is a leap. The <i>Abhinaya Darpana</i> lists eight of the first and five of the second.</p>`,
 list:'The steps and leaps, one by one', labels:['How to do it','What it is like'], groups:{chalana:'The eight charis', alaga:'The five utplavanas'},
 html:`<h2>From kuttana to tatkar</h2><p>The old list has one striking step, <b>kuttana</b>, with three ways to strike: heel, toes and whole foot. Kathak built a whole art on it. <b>Tatkar</b> uses the flat foot. Heels and toes add lighter and sharper sounds, and a <b>ladi</b> weaves them together.</p>
[[white|Two dancers in step. In Kathak the footwork is the instrument.]]
<h2>Try it</h2>${steps(['Strike with the flat foot, right and left, for four beats.','Strike with the heel only for four beats.','Strike with the toes only for four beats.','Mix them: flat, heel, flat, toes.'])}
<p>Leap only on a floor with some give, and land softly with bent knees.</p>
<p class="note">The descriptions of the leaps are very short in the text. Teachers read them in different ways.</p>`};

SYLLABUS.walks = {term:'Gati', hi:'गति', en:'the ten walks',
 def:`<p>A <b>gati</b> is a way of walking that shows a character. The <i>Abhinaya Darpana</i> describes ten.</p><p>The audience knows who you are from the way you enter, before your face or hands say anything. In Kathak this becomes <b>gat nikas</b>.</p>`,
 list:'The ten gatis, one by one', labels:['How to do it','Who walks like this'],
 table:{title:'What makes a walk', head:['Quality','Compare'], rows:[['Weight','Gajalila is heavy. Mrigi hardly touches the floor.'],['Speed','Hamsi is slow. Turangini is quick.'],['Height','Mayuri is on its toes. Bhujangi stays low.'],['Eyes','Vira looks far. Mrigi looks everywhere.']]},
 html:`[[purple|A gat begins with a stance. Even before the first step you can see a character.]]
<h2>Try it</h2><p>Set Teentaal to a medium speed. Walk one cycle as <b>hamsi</b>, turn, one cycle as <b>mrigi</b>, turn, one cycle as <b>vira</b>. Arrive on sam each time.</p>`};

// ---------- Nayaks and nayikas ----------
SANSKRIT.ashtanayika = {
 vasaka:['उचिते वासके या तु रतिसंभोगलालसा ।','मण्डनं कुरुते हृष्टा सा वै वासकसज्जिका ॥'], viraha:['अनेककार्यव्यासङ्गाद्यस्या नागच्छति प्रियः ।','तदनागतदुःखार्ता विरहोत्कण्ठिता तु सा ॥'],
 svadhina:['सुरतातिरसैर्बद्धो यस्याः पार्श्वे तु नायकः ।','सान्द्रामोदगुणप्राप्ता भवेत् स्वाधीनभर्तृका ॥'], kalaha:['ईर्ष्याकलहनिष्क्रान्तो यस्या नागच्छति प्रियः ।','सामर्षवशसम्प्राप्ता कलहान्तरिता भवेत् ॥'],
 khandita:['व्यासङ्गादुचिते यस्या वासके नागतः प्रियः ।','तदनागमदुःखार्ता खण्डिता सा प्रकीर्तिता ॥'], vipra:['यस्या दूतीं प्रियः प्रेष्य दत्त्वा संकेतमेव वा ।','नागतः कारणेनेह विप्रलब्धा तु सा भवेत् ॥'],
 proshita:['नानाकार्याणि सन्धाय यस्या वै प्रोषितः प्रियः ।','सा रूढालककेशान्ता भवेत् प्रोषितभर्तृका ॥'], abhisar:['हित्वा लज्जां तु या श्लिष्टा मदेन मदनेन च ।','अभिसारयते कान्तं सा भवेदभिसारिका ॥']};
STEPS.ashtanayika.group = 'ashtanayika';
const nay = (now, does, how, out, m) => ({m, p:[['base','Her situation',now],['how','What she does, and how to show it',`${does} ${how}`],['use','Purpose: what the audience should feel',out]]});
SYLLABUS.ashtanayika = {term:'Ashtanayika', hi:'अष्टनायिका', en:'the eight nayikas',
 def:`<p>The <b>ashtanayika</b>, <i>ashta</i>, eight, and <i>nayika</i>, heroine, are eight states of a woman in love. They come from the <i>Natyashastra</i>.</p><p>Each is <b>one situation with one clear feeling</b>. The names tell you where he is and what she knows. Dancers learn them because they train abhinaya better than anything else.</p>`,
 list:'The eight nayikas, one by one', labels:['Her situation','What she does, and how to show it','Purpose: what the audience should feel'], key:['base','how','use'],
 it:{
 vasaka:nay('He is coming tonight. She has dressed with care, made the bed and lit the lamp.','She prepares and she listens.','Look in a mirror, thread a garland, straighten the bedspread, turn at every footstep. Bright eyes, light hands.','<b>Happy expectation.</b> We smile with her and hope that he comes. Shringara with <i>harsha</i>, joy, and <i>autsukya</i>, eagerness.','When it is her night, she adorns herself gladly, eager to be with him. She is Vasakasajja.'),
 viraha:nay('He is late. Many tasks have kept him, and he has done nothing wrong.','She aches for him and time drags.','Look at the moon and turn from it, push away the cool sandal paste, sigh, lie down and get up again. Slow movements.','<b>Longing.</b> We feel how long one night can be. Vipralambha shringara with <i>chinta</i>, worry.','Her beloved does not come, held back by many tasks. She who suffers from his absence is Virahotkanthita.'),
 svadhina:nay('He stays by her side and is happy to do as she asks.','She enjoys being loved, and gives small commands.','Hold out a foot for him to paint with alta. Point to where the flower should go. A proud, playful smile and an easy body.','<b>Delight and confidence.</b> We enjoy her happiness. Sambhoga shringara with <i>garva</i>, pride.','Her nayaka, bound by love, stays at her side. She who is filled with deep joy is Svadhinabhartrika.'),
 kalaha:nay('They quarrelled out of jealousy, and he left. Now she wishes that she had not sent him away.','She is angry first, and sorry after.','Turn away with a sharp hand. Then turn back to say one more thing, and find that he is gone. Reach out, stop, and sink down.','<b>Regret.</b> We want to tell her to call him back. <i>Amarsha</i>, indignation, melts into <i>vishada</i>, despair.','He leaves because of a jealous quarrel and does not return. She who is held by anger is Kalahantarita.'),
 khandita:nay('He promised her the night, and did not come because of someone else. He arrives in the morning.','She sees the signs and confronts him.','Notice one small thing first: his tired eyes, a stain of colour. Then let the anger come. Bhrukuti brows, paravritta head, a finger that points to the door.','<b>Hurt pride.</b> We stand on her side. <i>Asuya</i>, jealousy, and <i>krodha</i>, anger.','It is her night, and he does not come because of another attachment. She who suffers from this is Khandita.'),
 vipra:nay('They agreed on a meeting place. She went, and he never came.','She waits, understands, and gives up.','Look down the path, listen, count the time. Take off the jewels one at a time. The last one is thrown.','<b>Disappointment.</b> We feel the insult of an empty place. <i>Nirveda</i>, despondency, and <i>vishada</i>, despair.','He sent a messenger, or named a meeting place, and still did not come. She is Vipralabdha.'),
 proshita:nay('He has travelled far away for work or war.','She counts the days and neglects herself.','The hair is loose and there are no jewels. Make a mark on the wall for each day, look down the road, speak to a cloud or a bird as a messenger.','<b>Patient sorrow.</b> We feel distance and faithfulness. Vipralambha shringara that comes near to karuna.','Her beloved is away on many tasks. She whose hair hangs loose and untended is Proshitabhartrika.'),
 abhisar:nay('She will not wait. She goes out alone at night to meet him.','She crosses the dark in spite of rain, snakes and gossip.','Tie back the anklets so that they are silent. Pull the veil close. Jump at the lightning, look behind you, and keep going.','<b>Courage and suspense.</b> We hold our breath with her. Shringara with <i>trasa</i>, fright, and <i>avega</i>, urgency.','She sets shyness aside, moved by love, and goes to meet her beloved. She is Abhisarika.')},
 table:{title:'Quick comparison', head:['Nayika','Where is he?','Her main feeling'], rows:[['Vasakasajja','On his way','Happy expectation'],['Virahotkanthita','Late, but faithful','Longing'],['Svadhinabhartrika','At her side','Delight, pride'],['Kalahantarita','Sent away by her','Regret'],['Khandita','Back from another woman','Anger, hurt'],['Vipralabdha','Never came','Disappointment'],['Proshitabhartrika','In a far country','Patient sorrow'],['Abhisarika','She goes to him','Courage']]},
 html:`<h2>How to dance a nayika</h2>
${steps(['Decide <b>where he is</b>: near, late, gone, or at the door.','Decide <b>what she knows</b>, and what she only fears.','Choose <b>one object</b>: a lamp, a garland, an anklet.','Let the object change as her feeling changes.'])}
<h2>One woman, one story</h2><p>The names describe moments, not different women. Read in order they can tell one tale. She dresses and waits. He is late. Anger comes, then a quarrel, then regret. Another night she goes to find him herself.</p>
[[abhisar2|Abhisarika goes out through the dark to meet her beloved, while lightning flashes. Painted by the family of Nainsukh, late 18th century.]]`};

SYLLABUS['nayika-types'] = {term:'Nayika bheda', hi:'नायिका भेद', en:'the kinds of nayika',
 def:`<p><b>Nayika bheda</b> sorts nayikas in several ways: by <b>experience</b>, by <b>relationship</b> and by <b>nature</b>. The eight states of the ashtanayika can come to any of them.</p>`,
 list:'The kinds, one by one', labels:['Who she is','How to show her'], kinds:['base','how'], groups:{mugdha:'By experience', svakiya:'By relationship', uttama:'By nature'},
 steps:{items:[
 ['mugdha','Mugdha','मुग्धा','new to love','Young, shy and unsure of her own feelings.','Eyes down, a half-hidden smile, fingers that play with the veil.'],
 ['madhya','Madhya','मध्या','between shyness and desire','She wants to speak and holds back.','Step forward, step back. Look away, then look to see if he noticed.'],
 ['pragalbha','Pragalbha','प्रगल्भा','confident','She knows love and says what she means.','A direct gaze, an easy body, a teasing hand.'],
 ['svakiya','Svakiya','स्वकीया','his own wife','Faithful and steady. Sita is the example.','Calm, gentle dignity, small movements.'],
 ['parakiya','Parakiya','परकीया','bound to another','She loves in secret. Poets place the gopis of Braj here.','Quick glances, listening for footsteps, a hurried meeting.'],
 ['samanya','Samanya','सामान्या','tied to no one','A courtesan, skilled in the arts.','Polished, graceful, always aware of being watched.'],
 ['uttama','Uttama','उत्तमा','the noblest','She stays kind even when he is at fault.','A soft face, and forgiveness that comes quickly.'],
 ['madhyama','Madhyama','मध्यमा','the middling','She gives back what she gets: warm to warmth, cool to coolness.','The face answers his, a moment later.'],
 ['adhama','Adhama','अधमा','the harsh','She is angry without cause.','Sudden turns, sharp hands, a hard mouth.']]},
 table:{title:'The same moment, three nayikas', head:['Nayika','He takes her hand'], rows:[['Mugdha','She looks at the floor and does not pull away.'],['Madhya','She pulls back, then looks to see if he noticed.'],['Pragalbha','She takes his other hand.']]},
 html:`<p class="note">These categories come from another age and reflect its ideas about women. Dancers use them as ways into a character, not as rules about real people.</p>
<h2>Two more terms</h2>${terms([['Jyeshtha','the elder','The wife he loves more, where a man has two.'],['Kanishtha','the younger','The one he loves less.'],['Sakhi','the friend','She carries messages, teases, scolds and comforts. In a solo you play her too, and she says aloud what the nayika cannot.']])}
[[vasaka|Vasakasajja prepares a bed of flowers and waits. A painting in the National Museum, New Delhi.]]
<h2>Try it</h2><p>Take one line of a thumri, such as <i>why did you come so late</i>. Say it as uttama, as madhyama and as adhama.</p>`};

SYLLABUS.nayaka = {term:'Nayaka bheda', hi:'नायक भेद', en:'the kinds of nayaka',
 def:`<p>The <b>nayaka</b> is the hero. By <b>nature</b> there are four, and each is <b>dhira</b>, steady. By the way he <b>treats the nayika</b> there are four more.</p>`,
 list:'The kinds, one by one', labels:['Who he is','How to show him'], kinds:['base','how'], groups:{dhirodatta:'By nature', anukula:'In love'},
 steps:{items:[
 ['dhirodatta','Dhirodatta','धीरोदात्त','noble and firm','Patient, truthful and brave. <b>Rama</b> is the model.','Even steps, a level gaze, hands that finish each movement.','ramasita'],
 ['dhiroddhata','Dhiroddhata','धीरोद्धत','proud and fierce','Hot-tempered and boastful. <b>Ravana</b> and <b>Parashurama</b>.','Heavy steps, chest high, sudden stops.','ravanafight'],
 ['dhiralalita','Dhiralalita','धीरललित','light-hearted','Fond of music, art and love. King <b>Udayana</b>.','Light feet, a flower in the hand, attention that wanders.'],
 ['dhiraprashanta','Dhiraprashanta','धीरप्रशान्त','calm and gentle','Quiet and thoughtful. <b>Madhava</b> in the play <i>Malatimadhava</i>.','Quiet feet, soft eyes, nothing wasted.'],
 ['anukula','Anukula','अनुकूल','faithful','He loves one woman only. Rama with Sita.','Full attention, a steady warm look.'],
 ['dakshina','Dakshina','दक्षिण','kind to all','He loves several, and is gentle and fair to each. Krishna with the gopis.','A smile for each in turn, and nobody left out.'],
 ['shatha','Shatha','शठ','the deceiver','He speaks sweetly and hides the truth.','Soft words, eyes that slide away.'],
 ['dhrishta','Dhrishta','धृष्ट','the shameless','He is caught and does not care.','He arrives late, laughs, and shows no regret.']]},
 table:{title:'The nayika and her nayaka', head:['She is','Because he is'], rows:[['Svadhinabhartrika','Anukula'],['Khandita','Shatha or dhrishta']]},
 html:`<h2>Two more sets of terms</h2>${terms([['Pati','the husband','He is married to the nayika.'],['Upapati','the secret lover','He is not.'],['Vaishika','a visitor of courtesans','A man of pleasure.'],['Pratinayaka','the opponent','The one who stands against the nayaka, as Ravana does against Rama.']])}
<h2>And Krishna?</h2><p>Krishna will not sit in one box. He is playful with the gopis, noble when he guides Arjuna, fierce with Kamsa and tender with Radha. In Kathak he is the nayaka you will dance most, so learn them all.</p>
[[flute|Krishna plays the flute. Bundi, Rajasthan.]]
<p class="note">The <i>Natyashastra</i> names the four natures and says whom they suit: gods are uddhata, kings lalita, generals and ministers udatta, and brahmins and merchants prashanta. The examples come from later books on drama.</p>
<h2>Try it</h2><p>Walk one cycle of Teentaal as each of the four natures. Can a friend tell which is which?</p>`};

// ---------- Put it in place ----------
// [section, name, Devanagari, in English]
for (const [k, name, hi, en] of [
 ['kathak','Kathak aur Gharana','कथक और घराना','The history of Kathak and its four schools'],
 ['performance','Kathak Prastuti','कथक प्रस्तुति','What a recital is made of'],
 ['taal','Taal aur Laya','ताल और लय','Rhythm and tempo'],
 ['foundations','Natya Utpatti','नाट्य उत्पत्ति','How dance and drama began'],
 ['texts','Natya Granth','नाट्य ग्रंथ','The Natyashastra and the Abhinaya Darpana'],
 ['abhinaya','Abhinaya','अभिनय','The art of expression'],
 ['rasa','Rasa aur Bhava','रस और भाव','Feeling, and how it reaches the audience'],
 ['mudras','Hasta Mudra','हस्त मुद्रा','The hand gestures and their uses'],
 ['anga','Anga Bheda','अंग भेद','Head, eyes, neck, stances and steps'],
 ['nayika','Nayak aur Nayika','नायक और नायिका','The characters of a love story']]) Object.assign(LIBRARY.find(s => s.id === k), {name, hi, en});
// everyday words that people may search for
LIBRARY.find(s => s.id === 'nayika').also = 'heroes and heroines';
SYLLABUS.ashtanayika.also = 'eight heroines'; SYLLABUS['nayika-types'].also = 'heroines'; SYLLABUS.nayaka.also = 'heroes';
for (const s of LIBRARY) for (const c of s.chapters) {
  const y = SYLLABUS[c.id]; if (!y) continue;
  c.term = y.term; c.en = y.en; c.title = `${y.term}: ${y.en}`;
  if (y.steps) STEPS[c.id] = {...y.steps, title:y.list};
}
}
