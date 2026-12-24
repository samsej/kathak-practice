// The learning library, part 2. Hand, head, eye and neck lists follow the Abhinaya Darpana.
{
const cards = rows => '<dl class="cards">' + rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('') + '</dl>';
LIBRARY.push(
{id:'abhinaya', name:'Abhinaya: the art of expression', hi:'अभिनय', blurb:'Pure dance, story and drama, and four ways to express.', chapters:[
 {id:'three-dimensions', title:'Nritta, nritya and natya', body:`
<p>Dance has three sides, and one recital can use all of them.</p>
<div class="two three"><div><h3>Nritta</h3><p>Pure dance. Rhythm, line and footwork, with no story. A tukra is nritta.</p></div><div><h3>Nritya</h3><p>Dance with meaning. Gesture and face join the rhythm. A thumri is nritya.</p></div><div><h3>Natya</h3><p>Drama. Characters, a plot and often speech. A dance drama on the Ramayana is natya.</p></div></div>
<p>Gat bhav sits close to natya, even with only one dancer, because that dancer plays every part.</p>`},
 {id:'dhyana', title:'The prayer that names all four', body:`
<p>Many classes begin with this verse from the <i>Abhinaya Darpana</i>. It praises Shiva and names the four kinds of abhinaya at the same time.</p>
<p>Say it slowly, then listen, then say it with your hands joined.</p>`},
 {id:'four-kinds', title:'The four kinds of abhinaya', body:`
<p><i>Abhinaya</i> means carrying toward. The dancer carries a meaning to the audience, and there are four ways to do it.</p>`+cards([
 ['Angika','With the body. Head, eyes, neck, hands, torso and feet.'],
 ['Vachika','With the voice. Words, song, recitation and tone. Padhant belongs here.'],
 ['Aharya','With what is worn and seen. Costume, make-up, jewellery, props and stage.'],
 ['Sattvika','With true inner feeling. Tears, trembling or a change of voice that seem to come by themselves.']])+`
<h3>Try it</h3><p>Show rain. First use only your hands. Then add your eyes. Then remember being caught in a real storm. The last step is where sattvika begins.</p>`}],
 sources:[['Sreenivasa Rao on abhinaya','https://sreenivasaraos.com/tag/abhinaya/'],['Kathak, Wikipedia','https://en.wikipedia.org/wiki/Kathak']]},

{id:'rasa', name:'Rasa and bhava', hi:'रस और भाव', blurb:'The nine flavours of feeling, and how a dancer creates them.', chapters:[
 {id:'what-is-rasa', title:'What rasa means', body:`
<p><i>Rasa</i> means juice, taste or flavour. <i>Bhava</i> means a state of feeling. The dancer shows bhava, and the audience tastes rasa.</p>
<p>The <i>Natyashastra</i> compares it to food. Many spices cook together, and what you enjoy at the end is one taste. In the same way, several things combine to make rasa.</p>
<ul class="steps"><li><b>Vibhava, the cause.</b> Radha hears a flute at night.</li><li><b>Anubhava, the visible result.</b> She turns her head, her eyes widen, she smiles.</li><li><b>Vyabhichari bhava, the passing moods.</b> Hope, shyness, then worry that he may not come.</li></ul>
<p>Under all of these lies one lasting emotion, the <i>sthayi bhava</i>. Here it is love, and the rasa is shringara.</p>`},
 {id:'nine-rasas', title:'The nine rasas', body:`
<p>Bharata\'s verse names eight. Shanta, or peace, appears in a passage found only in some manuscripts, and later writers made it the ninth. That gives the <i>navarasa</i>. Behind each face below is the colour the tradition gives that rasa.</p>
<p>Bharata gives colours for the first eight only. Shringara's is <i>shyama</i>, a dark shade that translators describe differently.</p>`},
 {id:'sattvika', title:'Eight signs the body cannot hide', body:`
<p>The <i>sattvika bhavas</i> are reactions that seem to happen by themselves. A dancer reaches them by feeling, not by pulling a face.</p>`+cards([
 ['Stambha','Freezing still'],['Sveda','Sweating'],['Romancha','Hair standing on end'],['Svarabheda','The voice breaking'],['Vepathu','Trembling'],['Vaivarnya','The face changing colour'],['Ashru','Tears'],['Pralaya','Fainting']])},
 {id:'passing-moods', title:'The 33 passing moods', body:`
<p>The <i>vyabhichari bhavas</i>, also called <i>sanchari</i>, come and go like waves on the lasting emotion. Pick three and move through them in one line of a song.</p>
<ul class="tags">`+'Nirveda, despondency|Glani, weakness|Shanka, suspicion|Asuya, envy|Mada, intoxication|Shrama, tiredness|Alasya, laziness|Dainya, misery|Chinta, worry|Moha, confusion|Smriti, remembering|Dhriti, contentment|Vrida, shyness|Chapalata, restlessness|Harsha, joy|Avega, agitation|Jadata, numbness|Garva, pride|Vishada, despair|Autsukya, longing|Nidra, sleep|Apasmara, a seizure|Supta, dreaming|Vibodha, waking|Amarsha, indignation|Avahittha, hiding a feeling|Ugrata, fierceness|Mati, certainty|Vyadhi, illness|Unmada, madness|Marana, death|Trasa, fright|Vitarka, wondering'.split('|').map(x => { const [a, b] = x.split(', '); return `<li><b>${a}</b> ${b}</li>`; }).join('')+`</ul>`}],
 sources:[['The rasa theory of Bharata, INFLIBNET','https://ebooks.inflibnet.ac.in/icp04/chapter/the-rasa-theory-of-bharata/'],['Rasa, Wikipedia','https://en.wikipedia.org/wiki/Rasa_(aesthetics)']]},

{id:'mudras', name:'Hand gestures', hi:'हस्त मुद्रा', blurb:'All 28 single-hand gestures on a hand you can turn, 23 for two hands, and the ten avatars.', chapters:[
 {id:'single-hand', title:'28 single-hand gestures', mudras:true, body:`
<p>These are the <i>asamyukta hastas</i> of the <i>Abhinaya Darpana</i>. Schools shape a few of them differently, so match yours to your teacher's.</p>`},
 {id:'two-hands', title:'23 two-hand gestures', body:`
<p>The <i>samyukta hastas</i> join two single-hand gestures. Learn the single ones first and these become easy to read.</p>`},
 {id:'using-hands', title:'One gesture, many meanings', body:`
<p>A gesture is like a letter of the alphabet. On its own it has a shape. In a sentence it has a meaning.</p>
<p>Pataka can be a cloud, a forest, a river, a blessing or the word stop. What changes is where you hold it, how it moves, and what your eyes do. The book calls such a list of uses <i>viniyoga</i>.</p>
<h3>In Kathak</h3><p>Kathak uses these gestures freely. Its hand movements, called <i>hastaks</i>, often flow from one shape to the next, and many everyday gestures are used as they are. Exams still ask for the formal names, and they help you talk about what your hands are doing.</p>`},
 {id:'gods', title:'Hands for the ten avatars', body:`
<p>The <i>Abhinaya Darpana</i> gives a pair of hands for each of the ten avatars of Vishnu. These are the <i>dashavatara hastas</i>, and a short dance through all ten is a favourite item for students.</p>`}],
 sources:[['The Mirror of Gesture, single hands, 1917 translation','https://www.wisdomlib.org/hinduism/book/the-mirror-of-gesture/d/doc143269.html'],['The Mirror of Gesture, combined hands','https://www.wisdomlib.org/hinduism/book/the-mirror-of-gesture/d/doc143271.html'],['List of mudras, Wikipedia','https://en.wikipedia.org/wiki/List_of_mudras_(dance)']]},

{id:'anga', name:'Head, eyes, turns and walks', hi:'अंग भेद', blurb:'9 head movements, 8 glances, 4 neck movements, 7 turns and 10 walks.', chapters:[
 {id:'head', title:'Nine movements of the head', body:'<p>These are the <i>shiro bheda</i>. Do each one slowly, then add a reason for it.</p>'},
 {id:'eyes', title:'Eight glances', body:'<p>These are the <i>drishti bheda</i>. Keep the head still so that only the eyes work.</p>'},
 {id:'neck', title:'Four movements of the neck', body:'<p>These are the <i>griva bheda</i>. The shoulders stay still.</p>'+`
<h3>A five-minute practice</h3><ol class="steps"><li>Set a slow Teentaal on the <a href="taal.html">practice page</a>.</li><li>Hold Sama for one cycle.</li><li>Do one neck movement for four beats each way.</li><li>Add a glance that follows it.</li><li>Finish on sam, looking straight ahead.</li></ol><p>Stop if your neck hurts, and never force a movement.</p>`},
 {id:'turns', title:'Seven turns', body:`
<p>A turn is a <i>bhramari</i>, a word that shares its root with <i>bhramara</i>, the circling bee. The <i>Abhinaya Darpana</i> names seven. Kathak grew its own family of turns, the chakkars, but the old list shows how long dancers have loved to spin.</p>`},
 {id:'walks', title:'Ten walks', body:`
<p>A <i>gati</i> is a way of walking. An audience knows who you are from the way you enter, before your face or hands say anything. The <i>Abhinaya Darpana</i> describes ten.</p>`}],
 sources:[['The Mirror of Gesture, heads','https://www.wisdomlib.org/hinduism/book/the-mirror-of-gesture/d/doc143262.html'],['The Mirror of Gesture, glances','https://www.wisdomlib.org/hinduism/book/the-mirror-of-gesture/d/doc143264.html'],['The Mirror of Gesture, neck','https://www.wisdomlib.org/hinduism/book/the-mirror-of-gesture/d/doc143267.html'],['Abhinaya Darpana, Sanskrit text','https://sanskritdocuments.org/doc_z_misc_major_works/abhinayadarpaNam.html']]},

{id:'nayika', name:'Heroes and heroines', hi:'नायक नायिका', blurb:'The characters behind thumri and gat bhav.', chapters:[
 {id:'ashtanayika', title:'The eight heroines', body:`
<p>The <i>ashtanayika</i> are eight moments in a love story. Each is one situation with one clear feeling, which makes them wonderful abhinaya exercises.</p>
<p>The <i>Natyashastra</i> describes these eight. Painters and poets returned to them for centuries.</p>`},
 {id:'nayika-types', title:'Other ways to describe a heroine', body:`
<p>Old texts also sort heroines by experience. <b>Mugdha</b> is young and shy. <b>Madhya</b> is caught between shyness and desire. <b>Pragalbha</b> is confident.</p>
<p>They describe her relationship too. <b>Svakiya</b> is a faithful wife, such as Sita. <b>Parakiya</b> loves someone outside her marriage, and poets place the gopis here. <b>Samanya</b> is a courtesan, tied to no one.</p>
<p>These categories come from another age and reflect its ideas about women. Dancers use them as ways into a character, not as rules about real people.</p>`},
 {id:'nayaka', title:'Four kinds of hero', body:'<p>Every nayaka is called <i>dhira</i>, or steady. What differs is his temperament. The <i>Natyashastra</i> names the four and says who they suit: gods are uddhata, kings lalita, generals and ministers udatta, and brahmins and merchants prashanta. The examples below come from later books on drama.</p>'+cards([
 ['Dhirodatta','Noble, patient and firm. Rama.'],['Dhiroddhata','Proud and hot-tempered. Ravana, Parashurama.'],['Dhiralalita','Light-hearted and fond of the arts. King Udayana.'],['Dhiraprashanta','Calm and gentle. Madhava in the play Malatimadhava.']])+`
<p>In love he may be <b>anukula</b>, faithful to one; <b>dakshina</b>, kind to several; <b>shatha</b>, a deceiver; or <b>dhrishta</b>, shameless about it.</p>`}],
 sources:[['Ashta Nayika, Wikipedia','https://en.wikipedia.org/wiki/Ashta_Nayika'],['Nayakas and nayikas, INFLIBNET','https://ebooks.inflibnet.ac.in/icp04/chapter/nayakas-and-nayikas-in-kavyas/']]}
);
}
