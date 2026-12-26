// The order of every library page, as a dance syllabus teaches it: the term, what it is, the verse, each item with how and what for, then a recap.
// SYLLABUS[chapter id] = {
//   term, hi, en: the name in Kathak words, in Devanagari, and in plain English
//   def:    the definition at the top (html)
//   list:   heading above the items            labels, kinds: the headings of an item's parts and their colours (how, use, kat, base)
//   it:     {item id: {k: "In Kathak", u: [uses], w: 'word=meaning|word=meaning', m: what the verse says, p: [[colour, heading, text], ...] in place of the rest}}
//   groups: {item id: heading that comes before it}     table: {title, head, rows}
//   html:   the sections of a chapter that is told and not listed. It takes the place of the older body and "more" texts.
//   steps:  items for a chapter that had none
// }
// The wording is our own. syllabus2.js and syllabus3.js hold the other sections; the last one puts it all in place.
window.SYLLABUS = {};
// building blocks for html
window.LAYOUT = {
  // [term, English, text]
  terms: rows => '<dl class="terms">' + rows.map(([t, en, d]) => `<div><dt>${t}${en ? ` <small>${en}</small>` : ''}</dt><dd>${d}</dd></div>`).join('') + '</dl>',
  // [name, who, what they are known for]
  people: rows => '<dl class="who2">' + rows.map(([n, w, d]) => `<div><dt>${n} <small>${w}</small></dt><dd>${d}</dd></div>`).join('') + '</dl>',
  table: (head, rows) => `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
  steps: rows => `<ol class="steps">${rows.map(r => `<li>${r}</li>`).join('')}</ol>`,
  list: rows => `<ul>${rows.map(r => `<li>${r}</li>`).join('')}</ul>`,
  // the sections of a chapter as slides, [{id, name, html}]: its table first, then one for each heading of the text
  parts: c => {
    const y = SYLLABUS[c.id], l = c.mudras ? MUDRAS.map(m => [m.id, m.name, m.hi, m.means]) : STEPS[c.id]?.items, out = [], t = y.table;
    if (l && (y.auto || !t)) out.push({name:'At a glance', html:LAYOUT.table(['Name', 'Meaning', ...(y.auto ? ['Used for'] : [])], l.map(x => [`${x[1]} <small lang="hi">${x[2]}</small>`, x[3], ...(y.auto ? [(y.it[x[0]].u || []).slice(0, 3).join(', ')] : [])]))});
    if (t) out.push({name:t.title, html:LAYOUT.table(t.head, t.rows)});
    const [lead, ...rest] = (y.html || (MORE[c.id] || {}).html || '').split(/<h[23]>/);
    rest.forEach(x => { const [name, html] = x.split(/<\/h[23]>/); out.push({name, html}); });
    if (lead.trim() && out[0]) out[0].html = l || t ? out[0].html + lead : lead + out[0].html;
    return LAYOUT.named(out, '');
  },
  // the lesson from reading1.js to reading3.js: one paragraph a line, "# " starts a heading, *word* is italic
  lesson: c => LAYOUT.named((READING[c.id] || '').trim().split(/^# /m).filter(x => x.trim()).map((x, i) => {
    const l = x.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*([^*]+)\*/g, '<i>$1</i>').split('\n'), name = READING[c.id].trim().startsWith('# ') || i ? l.shift() : 'To begin';
    return {name, html:l.filter(Boolean).map(p => `<p>${p}</p>`).join('')};
  }), 'read-'),
  named: (l, pre) => l.map(x => ({...x, id:pre + x.name.replace(/<.*?>/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')})),
  // a family tree: [name, note, [children]]. A name that starts with * is one to remember. ~ marks a pupil who is not a child.
  tree: (root, says) => { const f = ([n, note, kids = []]) => { const key = n[0] === '*', pupil = n.startsWith('~') || n.startsWith('*~'); n = n.replace(/^[*~]+/, '');
    return `<li class="${pupil ? 'pupil' : ''}"><span class="${key ? 'main' : ''}"><b>${n}</b>${note ? `<small>${note}</small>` : ''}</span>${kids.length ? `<ul>${kids.map(f).join('')}</ul>` : ''}</li>`; };
    return `<figure class="tree"><ul>${f(root)}</ul><figcaption>${says}</figcaption></figure>`; }
};
{
const {terms, people, table, steps, list, tree} = LAYOUT;

// ---------- Kathak and its gharanas ----------
SYLLABUS.history = {term:'Kathak', hi:'कथक', en:'its origin and history',
 def:`<p><b>Kathak</b> is the classical dance of North India. The name comes from <b>katha</b>, a story. A <b>kathakar</b> is the one who tells it.</p><p>It began, by tradition, with storytellers. It then took colour from devotion, from the courts and from the modern stage.</p>`,
 html:`<h2>Meaning of the word</h2>
<p>A saying that every student learns is <i>katha kahe so Kathak kahave</i>: the one who tells a story is called a Kathak. In the traditional account, travelling kathakars carried tales of the epics from village to village with words, song, gesture and dance.</p>
[[rasmandal|Krishna dances with the gopis in a circle, the raas. No scene is told more often in Kathak.]]
<h2>How Kathak developed</h2>
${steps(['<b>The storytellers.</b> Kathakars told the Ramayana, the Mahabharata and the Puranas. The story led, and the hands and feet made it visible.',
'<b>The Bhakti movement.</b> From about the 15th century, love of Krishna filled poetry and song. The stories of Radha and Krishna became the heart of abhinaya, and many gat bhav pieces still come from them.',
'<b>The courts.</b> Under the Mughals and the Rajput and Awadh rulers, dance was also a palace art. Footwork, chakkars and play with rhythm grew. Persian words such as <b>aamad</b>, entrance, and <b>salami</b>, greeting, entered the dance.',
'<b>Awadh in the 19th century.</b> Nawab <b>Wajid Ali Shah</b>, who ruled from 1847 to 1856, studied dance, wrote thumris and staged plays about Krishna called <i>rahas</i>.',
'<b>The tawaifs.</b> These highly trained singers and dancers kept thumri and fine abhinaya alive. Many histories leave them out.',
'<b>The hard years.</b> From the 1890s the anti-nautch campaign drove many performers out of work. Families of teachers and drummers kept the art going.',
'<b>The modern stage.</b> In the 1930s <b>Madame Menaka</b> took Kathak dance dramas to theatres in India and Europe. <b>Kathak Kendra</b> opened in Delhi in 1964, and classes were now open to everyone.'])}
[[wajid|Nawab Wajid Ali Shah of Awadh, patron, poet and dancer.]]
<h2>What each period gave to the dance</h2>
${table(['Period','What it added','What you still dance'],[['Storytellers','Katha, the art of narration','Gat bhav, kavitt'],['Bhakti','Krishna and Radha, devotion','Vandana, bhajan, thumri'],['Courts','Rhythm, polish and manners','Aamad, salami, thaat, tukra'],['Modern stage','Schools, group works, theatres','Class syllabus, dance drama']])}
<h2>What historians still discuss</h2>
<p>Many books say that Kathak is thousands of years old. The historian Margaret Walker found no dance called Kathak in writing before the 1930s. In her view, today's form was put together from several older arts. For an exam, give the traditional account, and add that scholars debate the dates.</p>
<h2>Try it</h2><p>Tell a one-minute story to someone at home. Tell it with words, then with words and hands, then with hands alone. You have just been a kathakar.</p>`};

SYLLABUS['what-makes-kathak'] = {term:'Kathak ki visheshtayen', hi:'कथक की विशेषताएँ', en:'the features that make it Kathak',
 def:`<p>Six features tell you at once that a dance is Kathak: <b>upright body</b>, <b>tatkar</b>, <b>chakkar</b>, <b>padhant</b>, <b>gat</b> and a live talk with the <b>tabla</b>.</p>`,
 html:`<h2>The main features</h2>
${terms([['Samapada','upright stance','The knees are straight and the weight is even on both feet. This is what makes fast footwork and spins possible.'],
['Tatkar','footwork','The whole foot strikes the floor flat. With a hundred ghungroo on each ankle, the feet become a drum.'],
['Chakkar','spins','Fast turns around one still line from heel to crown, often in sets of three.'],
['Padhant','recitation','The dancer speaks the bols of a piece and keeps taal by hand before dancing it.'],
['Jugalbandi','question and answer','The tabla plays a phrase and the feet play it back.'],
['Gat and palta','story and change','One dancer plays every character. A quick turn, the palta, changes Radha into Krishna.'],
['Hindustani sangeet','the music','The taals, ragas and instruments are those of North Indian music.']])}
[[white|Two dancers in matching steps. The rows of ghungroo make every beat audible.]]
<h2>Why the straight leg matters</h2><p>With the knees straight, the foot can strike and lift again very quickly, and the body can turn around one line. Bend the knees and both become harder.</p>
<h2>Dancer and audience</h2><p>Kathak dancers talk to the people in front of them. They explain a piece and recite it, and the audience answers with <i>wah</i> or <i>kya baat hai</i>. This habit comes from the <b>mehfil</b>, a small gathering where everyone sat close.</p>
<h2>Try it</h2><p>Stand tall with your weight on both feet. Say <b>ta thei thei tat, aa thei thei tat</b> and step it, right foot first in the first half and left foot first in the second. Listen for four clear sounds, all the same size.</p>`};

const films = rows => `<h2>The gharana and Indian cinema</h2>${rows}`;
SYLLABUS.lucknow = {term:'Lucknow gharana', hi:'लखनऊ घराना', en:'the school of grace and expression',
 def:`<p>The <b>Lucknow gharana</b> grew at the court of Awadh. It is known for <b>nazakat</b>, delicacy, and for <b>bhav</b>, the expression of feeling.</p><p>A <b>gharana</b>, from <i>ghar</i>, a house, is a school with its own style, handed from guru to student.</p>`,
 html:`<h2>Introduction</h2>
<p>Awadh in the 18th and 19th centuries was a land of poetry, music and fine manners. Its dancers performed for people who sat close and noticed a glance. So the dance became soft, detailed and full of feeling.</p>
[[rumi|Rumi Darwaza in Lucknow, built in 1784, when Awadh was a centre of the arts.]]
<h2>Historical development</h2>
${steps(['<b>Ishwari Prasad</b> of Handia, near Allahabad, is remembered as the first of the line. By tradition, Krishna asked him in a dream to restore the dance.',
'His son <b>Adguji</b> and grandson <b>Prakashji</b> carried it on. Prakashji came to Lucknow and danced at the court of Nawab Asaf-ud-Daula.',
'Prakashji\'s sons <b>Durga Prasad</b> and <b>Thakur Prasad</b> served the court of Awadh. Thakur Prasad is named as the guru of <b>Nawab Wajid Ali Shah</b>.',
'Durga Prasad\'s sons <b>Bindadin Maharaj</b> and <b>Kalka Prasad</b> gave the style its lasting form in the second half of the 19th century. Bindadin was the poet of bhav, and Kalka Prasad the master of laya.',
'Kalka Prasad\'s three sons, <b>Achchan</b>, <b>Lachhu</b> and <b>Shambhu Maharaj</b>, took it to courts, films and schools.',
'Achchan Maharaj\'s son <b>Birju Maharaj</b> made it known all over the world.'])}
<h2>The lineage</h2>
${tree(['Ishwari Prasad','of Handia, founder',[['Adguji','his brothers were Khadguji and Tularamji',[['Prakashji','his brothers were Dayalji and Harilalji',[['Thakur Prasad','guru of Wajid Ali Shah'],['Durga Prasad','court of Awadh',[['*Bindadin Maharaj','thumri and bhav'],['*Kalka Prasad','laya and taal',[['*Achchan Maharaj','grace and command',[['*Birju Maharaj','1938 to 2022',[['Jaikishan, Deepak and Mamta Maharaj','today']]]]],['*Lachhu Maharaj','lasya, cinema'],['*Shambhu Maharaj','abhinaya',[['Krishna Mohan and Ram Mohan','']]]]]]]]]]]]],'The Lucknow family from father to son. The filled boxes are the names to remember first.')}
<h2>What makes the style distinctive?</h2>
${terms([['Nazakat','delicacy','Soft wrists, curved lines and movements that suggest and never push.'],
['Bhav and abhinaya','expression','Feeling comes first. One line of a song is shown in many ways.'],
['Thumri','lyrical song','Bindadin Maharaj composed a great many thumris and bhajans. Dancers still perform them, often seated.'],
['Bol banana','shaping the words','The art of giving the same words a new meaning each time.'],
['Thaat','the opening pose','Small, breathing movements of the brow, neck and wrist, called <b>kasak</b> and <b>masak</b>.'],
['Gat nikas','the stylised walk','A favourite field of this gharana. The veil and the flute are shown with great care.'],
['Tatkar','footwork','Clear and musical before it is loud. The bols are often short and polished, with a light use of <i>natwari</i> tukras.']])}
[[lucknow|A dancer in the Lucknow style. The wrists stay soft and the glance does the work.]]
<h2>Important artists</h2>
${people([['Bindadin Maharaj','19th century','Thumris, bhajans and the method of abhinaya.'],['Kalka Prasad','19th century','Bindadin\'s brother, famous for his command of rhythm.'],['Achchan Maharaj','son of Kalka Prasad','Complete mastery and grace. He also taught at the court of Raigarh.'],['Lachhu Maharaj','son of Kalka Prasad','Lasya, and dance direction for Hindi films.'],['Shambhu Maharaj','son of Kalka Prasad','Abhinaya. He could hold a hall while seated, with a single line of thumri.'],['Birju Maharaj','son of Achchan Maharaj','Dancer, singer, drummer, poet and choreographer. Padma Vibhushan, 1986. He founded the school Kalashram.'],['Saswati Sen','pupil of Birju Maharaj','Performer and teacher of his style.']])}
[[birju|Pandit Birju Maharaj, the best-known dancer of the Lucknow gharana.]]
${films(table(['Film','Year','Link with the gharana'],[['Mughal-e-Azam','1960','Dances arranged by Lachhu Maharaj'],['Pakeezah','1972','Dances arranged by Lachhu Maharaj'],['Shatranj Ke Khilari','1977','Satyajit Ray\'s film of old Lucknow, with dance by Birju Maharaj'],['Devdas','2002','<i>Kaahe Chhed</i>, by Birju Maharaj'],['Bajirao Mastani','2015','<i>Mohe Rang Do Laal</i>, by Birju Maharaj']]))}
<h2>What to look and listen for</h2>
${list(['A thaat in which very little moves and a great deal is said.','A thumri line that changes meaning each time it is sung.','Wrists that finish every movement.','Footwork you can follow by ear without strain.'])}
<h2>Try it</h2><p>Take one line, such as <i>come here</i>. Show it to a friend, to a small child and to someone who has kept you waiting. Use the same hand each time and let only your face change.</p>`};

SYLLABUS.jaipur = {term:'Jaipur gharana', hi:'जयपुर घराना', en:'the school of power and rhythm',
 def:`<p>The <b>Jaipur gharana</b> grew in the courts and temples of Rajasthan. It is known for <b>tayyari</b>, strong and ready technique, and for <b>layakari</b>, difficult play with rhythm.</p>`,
 html:`<h2>Introduction</h2>
<p>Rajput rulers admired courage and skill, and many of them were devoted to Shiva and Krishna. Their dancers answered with force, long parans and prayers set to drum bols. The gharana is a network of families from places such as Churu, Sikar and Bikaner, and not one single line.</p>
[[hawa|Hawa Mahal in Jaipur, the city that gives the gharana its name.]]
<h2>Historical development</h2>
${steps(['<b>Bhanuji</b>, a devotee of Shiva, is remembered as the first. By tradition a saint taught him the <b>tandava</b>.',
'He taught his son <b>Maluji</b>, who taught his sons <b>Laluji</b> and <b>Kanhuji</b>. Kanhuji went to Vrindavan and learned <b>lasya</b>. So the family held both.',
'Kanhuji\'s sons <b>Gidhaji</b> and <b>Shehjaji</b> were known for tandava and lasya.',
'Gidhaji\'s son <b>Dulhaji</b> brought the style to Jaipur. His sons <b>Hariprasad</b> and <b>Hanuman Prasad</b> danced at the Gunijankhana, the maharaja\'s department of artists.',
'In the 20th century the brothers <b>Jailal</b> and <b>Sunder Prasad</b> taught in Raigarh, Calcutta, Bombay and Delhi, and the style reached new audiences.'])}
<h2>The lineage</h2>
${tree(['Bhanuji','learned tandava from a saint',[['Maluji','',[['Laluji','tandava'],['Kanhuji','tandava and lasya',[['Shehjaji',''],['Gidhaji','',[['Dulhaji','came to Jaipur',[['*Hariprasad','leaps and turns'],['*Hanuman Prasad','lasya',[['Mohanlal and Chiranjilal',''],['*Narayan Prasad','dancer and poet',[['Charan Girdhar and Tej Prakash','']]]]]]]]]]]]]]],'One main family of the Jaipur gharana. Books spell and order some names differently.')}
${tree(['Chunnilal','a related family',[['*Jailal','dancer, tabla and pakhawaj',[['Ram Gopal','taught in Calcutta'],['Jai Kumari','his daughter, also a dancer']]],['*Sunder Prasad','taught in Bombay and Delhi',[['~Durga Lal and Devi Lal','his pupils'],['~Roshan Kumari','his pupil']]]]],'The family of Jailal and Sunder Prasad. Dotted boxes are pupils, not children.')}
<h2>What makes the style distinctive?</h2>
${terms([['Tatkar','footwork','Strong, fast and complex. It can be a long section of its own.'],
['Layakari','play with rhythm','Phrases of five or seven laid over four, and tihais that hide where sam will fall.'],
['Paran','pakhawaj piece','Deep, heavy bols such as <i>dha kita taka dhumakita</i>, danced with force.'],
['Chakkar','spins','Long chains on one spot, ended by a sudden stop.'],
['Kavitt and stuti','poem and prayer','Praise of Shiva, Ganesha, Durga or Krishna fitted to drum syllables.'],
['Uncommon taals','other cycles','Dancers perform in cycles such as Dhamaar, 14 beats, and not only in Teentaal.'],
['Tandava ang','the vigorous side','Wide lines and firm stops, with lasya learned as well.']])}
[[gangani|Rajendra Kumar Gangani, a leading dancer of the Jaipur gharana, in Paris in 2007.]]
<h2>Important artists</h2>
${people([['Jailal','20th century','Dancer and drummer, famous for laya. He taught at Raigarh and in Calcutta.'],['Sunder Prasad','died 1970','Jailal\'s brother. He opened a school in Bombay in the 1930s and taught in Delhi from 1958.'],['Narayan Prasad','20th century','Dancer, singer and composer of kavitts.'],['Kundan Lal Gangani','1926 to 1984','Teacher at Kathak Kendra, Delhi.'],['Durga Lal','1948 to 1990','Great speed that stayed clear, and chakkars that hardly left one spot.'],['Rajendra Gangani','born 1959','Son of Kundan Lal Gangani, performer and teacher.'],['Roshan Kumari','pupil of Sunder Prasad','Powerful footwork. She danced in <i>Jalsaghar</i>.']])}
${films('<p>In Satyajit Ray\'s <i>Jalsaghar</i>, 1958, <b>Roshan Kumari</b> dances a full Kathak recital in the last grand evening of a ruined landlord. Many teachers still show the scene to students for its pure footwork.</p>')}
<h2>What to look and listen for</h2>
${list(['The moment the pakhawaj enters and the dancer\'s weight drops into the floor.','A tihai that seems to land in the wrong place and then arrives exactly on sam.','A stop so clean that the skirt keeps moving after the dancer does not.','Every bol of the feet, clear at top speed.'])}
<h2>Try it</h2><p>Clap Teentaal on the <a href="taal.html">practice page</a>. Say a phrase of five beats three times, starting on beat 3. Did your last syllable land on sam?</p>`};

SYLLABUS.banaras = {term:'Banaras gharana', hi:'बनारस घराना', en:'the school of natwari bols',
 def:`<p>The <b>Banaras gharana</b>, also called the <b>Janki Prasad gharana</b>, is known for dancing to <b>natwari bols</b>, the dance's own syllables, in place of tabla or pakhawaj bols.</p>`,
 html:`<h2>Introduction</h2>
<p>Its founder, <b>Janki Prasad</b>, came from the Bikaner region of Rajasthan and settled in Banaras, today's Varanasi. For him the dance should speak its own language. The result is a clean, devotional and unhurried style.</p>
[[ghat|A Kathak dancer on the ghats of the Ganga at Varanasi.]]
<h2>Historical development</h2>
${steps(['The family traces itself to <b>Sanwaldas</b>, a dancer at the court of Bikaner in the 17th century.',
'<b>Janki Prasad</b> settled in Banaras and built his compositions from natwari bols. He had no children, and taught his brother <b>Chunnilal</b> and the younger men of the family.',
'<b>Dulharam</b> and <b>Ganeshilal</b> carried the style on. Their sons danced at courts in Indore, Patiala, Kashmir and Nepal.',
'<b>Gopal Das</b> settled in Lahore, so the gharana also grew in Punjab. His pupil <b>Ashiq Hussain</b> trained <b>Hazarilal</b>.',
'After 1947 Hazarilal, and later <b>Sunayana Hazarilal</b>, taught the style in Mumbai. <b>Krishna Kumar</b>, son of Gopal Das, continued the family line.'])}
<h2>The lineage</h2>
${tree(['*Janki Prasad','founder, from Bikaner',[['*Dulharam','of his family',[['Biharilal','court of Indore'],['Puranlal',''],['Hiralal','']]],['*Ganeshilal','Dulharam\'s brother',[['*Hanuman Prasad','1872 to 1952'],['Shivlal','tabla'],['*Gopal Das','settled in Lahore',[['*Krishna Kumar','died 1992'],['~Ashiq Hussain','1908 to 1960',[['*~Hazarilal','',[['*~Sunayana Hazarilal','today']]]]]]]]]]],'The Janki Prasad line. Books disagree on how Dulharam and Ganeshilal were related to him: brothers in some, nephews\' sons in others. Dotted boxes are pupils.')}
<h2>What makes the style distinctive?</h2>
${terms([['Natwari bols','dance syllables','<b>Ta, thei, tat, aa, tigdha, digdig</b>. They take their name from Natwar, Krishna the dancer.'],
['Both sides','right and left','Chakkars are taken to the left as well as to the right, and there are fewer of them.'],
['Use of the floor','the space','The dancer covers more of the stage than usual.'],
['Heel and flat foot','clean tatkar','Each bol is heard. Exactness matters more than speed.'],
['Bhakti','devotion','The mood is prayerful, as suits the city.'],
['Madhya laya','medium tempo','A calm speed that lets the design of a piece be seen.']])}
<p class="note">This gharana is less well documented than the others, and writers describe it in different ways. A teacher of the line is the best guide.</p>
<h2>Important artists</h2>
${people([['Janki Prasad','founder','Compositions in natwari bols.'],['Hanuman Prasad','1872 to 1952','Court dancer in Kashmir, Patiala, Bikaner and Nepal, famous for abhinaya.'],['Gopal Das','died 1932','Took the style to Lahore.'],['Krishna Kumar','died 1992','Son of Gopal Das. Padma Shri, 1992.'],['Sunayana Hazarilal','trained from 1957','The leading dancer of the line today.']])}
<h2>A second Banaras family</h2>
<p>The city has another famous family, with a bolder style. <b>Sukhdev Maharaj</b> taught his daughters when many people thought that respectable girls should not dance.</p>
${people([['Sitara Devi','1920 to 2014','Tireless energy and forceful parans. Tagore is said to have called her <i>Nritya Samragni</i>, empress of dance.'],['Gopi Krishna','died 1994','Her nephew, a dancer of great speed and stamina.']])}
${films(table(['Film','Year','Link'],[['Jhanak Jhanak Payal Baaje','1955','Gopi Krishna dances the nayaka, a Kathak student'],['Mother India','1957','Sitara Devi dances in the Holi scene']]))}
<h2>What to look and listen for</h2>
${list(['Pieces recited in dance bols and hardly any drum bols.','The same phrase shown to the right and then to the left.','Slow, even chakkars.','A quiet, devotional opening.'])}
<h2>Try it</h2><p>Do four slow turns to the right, then four to the left. The second side feels strange. That is why it is worth your time.</p>`};

SYLLABUS.raigarh = {term:'Raigarh gharana', hi:'रायगढ़ घराना', en:'the school born at one court',
 def:`<p>The <b>Raigarh gharana</b> is the youngest. It was created at the court of <b>Raja Chakradhar Singh</b> by joining the grace of Lucknow with the power of Jaipur. Its mark is a store of compositions named after <b>nature</b>.</p>`,
 html:`<h2>Introduction</h2>
<p>Raigarh was a small princely state in what is now Chhattisgarh. Its raja played tabla and pakhawaj, danced, and wrote books. He called the best gurus of two gharanas to teach gifted local children under one roof.</p>
[[girivilas|Girivilas Palace at Sarangarh, near Raigarh. Small courts like these supported dancers and musicians.]]
<h2>Historical development</h2>
${steps(['<b>Raja Chakradhar Singh</b>, born in 1905, came to the throne in 1924.',
'He invited <b>Jailal</b> and Jagannath Prasad of the Jaipur gharana, and <b>Achchan</b>, <b>Lachhu</b> and <b>Shambhu Maharaj</b> of the Lucknow gharana.',
'Children from nearby villages were trained, housed and fed. Four of them became famous: <b>Kartik Ram</b>, <b>Kalyan Das</b>, <b>Firtu Das</b> and <b>Barman Lal</b>.',
'They danced at the all-India music conferences of the 1930s. At the conference of 1939 the raja received the title <b>Sangeet Samrat</b>.',
'He died in 1947. His dancers became teachers in Khairagarh, Bhopal and Bilaspur and kept the style alive.'])}
<h2>The lineage</h2>
${tree(['*Raja Chakradhar Singh','1905 to 1947, patron and composer',[['~Gurus from Jaipur','Jailal, Jagannath Prasad'],['~Gurus from Lucknow','Achchan, Lachhu, Shambhu Maharaj'],['*~Dancers of the court','trained by all of them',[['*Kartik Ram','',[['*Ramlal Bareth','born 1936, his son']]],['*Kalyan Das',''],['Firtu Das',''],['Barman Lal','']]]]],'Raigarh is a line of teachers and pupils. Only Kartik Ram and Ramlal Bareth are father and son.')}
<h2>What makes the style distinctive?</h2>
${terms([['Sangam','a meeting','Lucknow gives the bhav and Jaipur gives the layakari.'],
['Pieces named for nature','sound pictures','The bols imitate clouds, lightning, birds and animals.'],
['Dal Badal Paran','massed clouds','Heavy, rolling bols that gather like a storm.'],
['Kadak Bijli Paran','cracking lightning','Sharp bols such as <i>kadak</i> flash between softer ones.'],
['Gaj Vilas Paran','the elephant at play','A slow, swaying weight.'],
['Matsya Rangavali','the fish','A piece that Kalyan Das is remembered for.'],
['Written theory','the granths','<b>Nartan Sarvasvam</b> on dance, <b>Taal Toynidhi</b> on taal, <b>Raag Ratna Manjusha</b> on raga and <b>Muraj Parna Pushpakar</b> on drum pieces.']])}
<h2>Important artists</h2>
${people([['Raja Chakradhar Singh','1905 to 1947','Patron, percussionist, composer and author.'],['Kartik Ram','court dancer','Performer, teacher and writer on the gharana.'],['Kalyan Das','court dancer','Known for the Matsya Rangavali piece.'],['Ramlal Bareth','born 1936','Son of Kartik Ram, pupil of Jailal. Sangeet Natak Akademi Award 1995, Padma Shri 2024.']])}
<h2>Is it a separate gharana?</h2><p>Some writers count only three gharanas and call Raigarh a meeting place. Others point to its own compositions, books and pupils. In an exam, name it as the fourth and give both views.</p>
<h2>What to look and listen for</h2>
${list(['The name of the piece, and how the bols paint it.','Soft and heavy syllables side by side.','A Jaipur paran that melts into a Lucknow gat.'])}
<p>Every year, around Ganesh Chaturthi, the <b>Chakradhar Samaroh</b> brings dancers and musicians to Raigarh.</p>
<h2>Try it</h2><p>Make your own nature piece. Choose rain. Find a soft syllable for the first drops and a heavy one for the storm, and fit them into eight beats.</p>`};

// ---------- Performance ----------
SYLLABUS.order = {term:'Prastuti kram', hi:'प्रस्तुति क्रम', en:'the order of a Kathak recital',
 def:`<p>A solo recital moves from <b>vilambit</b>, slow, through <b>madhya</b>, medium, to <b>drut</b>, fast. Each piece has its place and its purpose.</p><p>Gurus and gharanas vary the order. This is the common one.</p>`,
 list:'The pieces, in order', labels:['What the dancer does','What it is for'],
 steps:{items:[
 ['vandana','Vandana','वन्दना','prayer','Joined palms, flowers for the deity, and a shloka or stuti in praise of Ganesha, Saraswati, Shiva or the guru.','It asks for a blessing and quiets the mind.'],
 ['thaat','Thaat','ठाट','the standing pose','Stand in a graceful pose in vilambit laya. Only the brows, eyes, neck and wrists move, and each cycle ends with a small gesture on sam.','It sets the mood and shows control. The stillness is the point.'],
 ['aamad','Aamad','आमद','entrance','Dance the first bols, often <i>ta thei tat</i>. The word is Persian for arrival.','It announces that the pure dance has begun.'],
 ['salami','Salami or rangmanch pranam','सलामी','greeting','A short tukra that ends in a salaam, or in joined palms.','It greets the audience and the musicians.'],
 ['tukra','Tukra, tora, paran','टुकड़ा, तोड़ा, परन','compositions','Recite each piece as padhant, then dance it. They grow longer and quicker, with tihai and chakkardar.','They show rhythm, clarity and power.'],
 ['gat','Gat nikas and gat bhav','गत निकास, गत भाव','walk and story','First a stylised walk with one image, such as a veil. Then a whole story without words.','It brings character and narrative on stage.'],
 ['abhinaya','Thumri or bhajan','ठुमरी, भजन','abhinaya','Show the meaning of a song, one line in many ways, often in a slower tempo.','It wakes rasa in the audience.'],
 ['ladi','Tatkar and ladi','तत्कार, लड़ी','footwork','Dance variations of footwork in drut laya, often in question and answer with the tabla, and close with a tihai.','It brings the recital to its peak.']]},
 html:`<h2>Which laya goes with which piece</h2>
${table(['Laya','Pieces'],[['Vilambit, slow','Thaat, aamad, uthaan'],['Madhya, medium','Tukra, tora, paran, gat'],['Drut, fast','Ladi, fast tukras, chakkars, jugalbandi']])}
[[vandana|A dancer with a harmonium player. The musicians sit at the side of the stage, in view of the dancer.]]
<h2>Watch for these moments</h2>
${list(['<b>The first sam.</b> In thaat the dancer may do almost nothing for fifteen beats, then place one glance exactly on sam.','<b>The change of mood</b> when pure dance ends and a song begins.','<b>The last tihai.</b> You will feel it coming. Try to clap with the final step.'])}
<h2>Try it</h2><p>Watch any recital in the videos and write down each change you notice. Then compare it with the list above.</p>`};

SYLLABUS['nritta-pieces'] = {term:'Nritta ang', hi:'नृत्त अंग', en:'the pure dance pieces',
 def:`<p><b>Nritta</b> is pure dance: rhythm and line without a story. Its pieces are made of <b>bols</b>, spoken syllables, and almost all of them finish on <b>sam</b>.</p>`,
 list:'The pieces of nritta', labels:['What it is made of','What it is for'],
 steps:{items:[
 ['tatkar','Tatkar','तत्कार','footwork','The bols <b>ta thei thei tat, aa thei thei tat</b>, struck with the flat foot.','The base of everything. It trains rhythm, strength and clear sound.'],
 ['thaat','Thaat','ठाट','the opening pose','A held stance in slow laya, with tiny movements of the brow, neck and wrist.','It prepares the dancer and the audience.'],
 ['uthaan','Uthaan','उठान','the rise','A strong opening piece that climbs and ends on sam.','It opens the pure dance with energy.'],
 ['aamad','Aamad','आमद','entrance','An older piece that begins with <i>ta thei tat</i> or similar bols.','It brings the dancer into the taal.'],
 ['tukra','Tukra','टुकड़ा','a small piece','Dance bols such as <i>tigdha digdig thei</i>, often one or two cycles long, with a tihai.','A short, bright display that lands on sam.'],
 ['tora','Tora','तोड़ा','a longer piece','Like a tukra, but longer and more elaborate. Many teachers use the two words for the same thing.','It develops an idea before the tihai.'],
 ['paran','Paran','परन','a pakhawaj piece','Deep drum bols such as <i>dha kita taka dhumakita</i>.','Power. It suits tandava and stories of Shiva.'],
 ['tihai','Tihai','तिहाई','three times','One phrase danced three times, so that its last step lands on sam. With a pause between it is <b>damdar</b>. Without one it is <b>bedam</b>.','It closes a piece and tells everyone that sam is near.'],
 ['chakkardar','Chakkardar','चक्करदार','the whole piece, three times','A complete composition, tihai included, danced three times. Its last phrase is heard nine times.','The grandest way to reach sam.'],
 ['ladi','Ladi','लड़ी','a chain','One pattern of footwork, such as <i>takita takita dhin</i>, turned over and over in new orders.','It shows invention and stamina, usually at the end.']]},
 html:`<h2>Tukra and paran compared</h2>
${table(['','Tukra or tora','Paran'],[['Bols','Of the dance: ta, thei, tat','Of the pakhawaj: dha, kita, dhumakita'],['Weight','Light and quick','Heavy and wide'],['Drum','Tabla','Pakhawaj'],['Mood','Bright, playful','Forceful, often devotional']])}
[[rounds9|A chakkar in the middle of a pure dance piece.]]
<h2>How a tihai is worked out</h2>
<p>Take a phrase of 5 beats and dance it three times in Teentaal. That is 15 steps. Start on beat 3. The first round covers beats 3 to 7, the second 8 to 12, and the third 13 to 16 and then beat 1. The last step lands on sam.</p>
<h2>Try it: build a ladi</h2>
${steps(['Choose one line, such as <i>takita takita dhin</i>.','Dance it as it is for a few cycles.','Change the order: <i>dhin takita takita</i>, then <i>takita dhin takita</i>.','Leave gaps, so that silence becomes part of the pattern.','Close with a tihai.'])}`};

SYLLABUS['story-pieces'] = {term:'Nritya ang', hi:'नृत्य अंग', en:'the story pieces',
 def:`<p><b>Nritya</b> is dance with meaning. Here the face, eyes and hands join the rhythm to show a person, a feeling or a tale.</p>`,
 list:'The pieces of nritya', labels:['How it is danced','What it is for'],
 steps:{items:[
 ['gat-nikas','Gat nikas','गत निकास','the stylised walk','Take one image, such as the flute, the veil or a water pot, and come forward with it in time with the theka.','It shows one character or mood at a glance.','ghunghat'],
 ['gat-bhav','Gat bhav','गत भाव','a story without words','One dancer plays every part. A quick turn, the <b>palta</b>, changes one person into another.','It tells a whole tale, such as Krishna stealing butter.','butter'],
 ['kavitt','Kavitt','कवित्त','a poem in taal','Speak a poem set to the beats, then dance each line as a picture.','It joins words, rhythm and image.'],
 ['thumri','Thumri','ठुमरी','a lyrical song','Take one line, often about Radha and Krishna, and show it again and again in new ways.','It explores a single feeling in depth.'],
 ['bhajan','Bhajan','भजन','a devotional song','Show the praise and longing in the words, simply and sincerely.','It brings bhakti, devotion.'],
 ['tarana','Tarana','तराना','a song of syllables','Dance to quick syllables such as <i>tanana dere na</i>. There is no story.','Joy and speed. It stands close to nritta.']]},
 html:`<h2>The small movements</h2>
${terms([['Kasak','a gentle pull','A soft play of the wrist.'],['Masak','the breath','A slight movement of the shoulders and chest with the breath.'],['Kataksh','the sidelong glance','One quick look from the corner of the eye.'],['Ghunghat','the veil','The hand draws an unseen veil over the face, or lifts it.'],['Palta','the turn','The half turn that changes one character into another.']])}
<h2>Gats you will meet</h2>
${table(['Gat','What it shows'],[['Murali ki gat','Krishna with his flute'],['Ghunghat ki gat','A woman and her veil'],['Panghat ki gat','Girls fetching water, with Krishna waiting to tease them'],['Mor ki gat','The peacock'],['Makhan chori','Krishna steals the butter'],['Kaliya daman','Krishna dances on the serpent\'s hoods'],['Govardhan leela','Krishna lifts the mountain']])}
<h2>Try it</h2><p>Choose two people, such as a mother and a small child. Decide how each one stands, how high each one looks and how fast each one moves. Turn, and change. If your friend can name them both, your palta works.</p>`};

SYLLABUS.padhant = {term:'Padhant', hi:'पढ़न्त', en:'reciting the bols',
 def:`<p><b>Padhant</b> is the recitation of a piece aloud, with <b>tali</b> and <b>khali</b> shown by the hands, before it is danced.</p><p>Its purpose is to let the audience hear the pattern, to tell the tabla player what is coming, and to fix the rhythm in the dancer.</p>`,
 html:`<h2>How to do it</h2>
${steps(['<b>Keep the taal.</b> Clap and wave on the <a href="taal.html">taal practice page</a> until your hands move without thought.','<b>Speak the theka</b> over the hands.','<b>Speak the piece slowly</b>, one clear syllable at a time.','<b>Meet on sam.</b> Your voice and your clap must arrive together.','<b>Raise the speed</b> only when every bol is clear.'])}
[[anurekha|Dancer Anurekha Ghosh with Michel Guay on sitar, in Paris.]]
<h2>What a good padhant has</h2>
${terms([['Spashtata','clarity','Every syllable is heard, even in drut laya.'],['Laya','steady tempo','The hands never hurry with the voice.'],['Vazan','weight','A tukra is spoken lightly and a paran from the chest.'],['Sam','arrival','The voice rises toward the tihai and stops exactly on sam.']])}
<h2>Bols that need care</h2>
${table(['Bol','How to say it'],[['tirakita','Four even sounds. Do not swallow the second.'],['tigdha digdig','Keep the g clear. Slow before fast.'],['kran','One quick rolled sound, on the beat.'],['dhumakita','Start low and round.'],['thei','Short and open, with the breath behind it.']])}
<h2>Try it</h2><p>Record yourself. Play it back and clap the taal over it. If your claps still fit at the end, your padhant is steady.</p>`};

SYLLABUS['music-dress'] = {term:'Sangeet, ghungroo aur vesh-bhusha', hi:'संगीत, घुँघरू और वेशभूषा', en:'music, bells and costume',
 def:`<p>A Kathak dancer works with a <b>tabla</b> or <b>pakhawaj</b> for the taal, a <b>lehra</b> to mark the cycle, <b>ghungroo</b> on the ankles, and a costume from one of two traditions.</p>`,
 html:`<h2>The instruments and what each one does</h2>
${terms([['Tabla','pair of drums','Keeps the theka and answers the feet.'],['Pakhawaj','two-headed drum','Deep, round bols for parans and tandava.'],['Sarangi','bowed strings','Plays the lehra, and can sound very close to a human voice.'],['Harmonium','reed keyboard','Plays the lehra and supports the singer.'],['Sitar','plucked strings','Adds melody to thaat and abhinaya.'],['Lehra','the repeating tune','One tune, one cycle long, round and round. It always tells you how far away sam is.']])}
<div class="pair">[[sarangi|A sarangi.]][[pakhawaj|A pakhawaj, the drum of the parans.]]</div>
<h2>Ghungroo</h2>
<p>Ghungroo are small metal bells tied on a cord and wound around each ankle. They turn the feet into an instrument. A skilled dancer can make them all ring or let just one be heard.</p>
[[bells|Ghungroo tied above the ankle, over a pad that protects the skin.]]
${list(['Beginners start with 25 or 50 on each foot. Advanced dancers wear 100 or more.','Touch them to your forehead before you tie them. They are treated with respect.','Wind them firmly and evenly. They should not slip, and your foot should not tingle.','Keep them dry. The cord can rot and the metal can dull.'])}
<h2>Vesh-bhusha, the costume</h2>
${table(['','Hindu tradition','Court tradition'],[['Main dress','Lehenga and choli, or a sari','Angarkha or anarkali, a long flared coat'],['With it','Odhni','Churidar, sometimes a waistcoat and cap'],['It suggests','Braj, Radha and the gopis','The mehfil and the salaam'],['In a chakkar','The skirt opens like a flower','The coat flares and shows the line of the legs']])}
[[duo|Two sides of Kathak costume: a long fitted coat, and a full skirt with an odhni.]]
<h2>Try it</h2><p>Listen to the lehra on the <a href="taal.html">practice page</a> with your eyes closed. Raise a finger each time you think sam has come.</p>`};

// ---------- Taal ----------
SYLLABUS.words = {term:'Taal ke ang', hi:'ताल के अंग', en:'the parts of a taal',
 def:`<p>A <b>taal</b> is a cycle of beats that repeats for the whole piece. Its parts are <b>matra</b>, <b>vibhag</b>, <b>sam</b>, <b>tali</b>, <b>khali</b> and <b>avartan</b>.</p>`,
 list:'The terms, one by one', labels:['What it means','In Teentaal, and in your hands'],
 steps:{items:[
 ['matra','Matra','मात्रा','one beat','The smallest unit used to count a taal.','Teentaal has 16 matras.'],
 ['vibhag','Vibhag','विभाग','a division','A group of matras inside the cycle.','Teentaal has 4 vibhags of 4 matras. Each begins with a tali or a khali.'],
 ['sam','Sam','सम','the first beat','The first matra, and the most important. Compositions end here. It is written <b>X</b>.','A clap on beat 1. The end of one round is the start of the next.'],
 ['tali','Tali','ताली','a clap','A vibhag that begins with a sounded clap. It is written with its number, 2, 3 and so on.','Claps on beats 1, 5 and 13.'],
 ['khali','Khali','खाली','the empty beat','A vibhag that begins without a clap, and the tabla drops its bass. It is written <b>0</b>.','Beat 9. The right palm turns up and its thumb counts that hand\'s own fingers, from the little finger.'],
 ['avartan','Avartan','आवर्तन','one full cycle','From one sam to the next.','16 matras, and then round again.'],
 ['theka','Theka','ठेका','the drum pattern','The fixed bols of the tabla that identify the taal.','Dha dhin dhin dha, four lines long.'],
 ['laya','Laya','लय','tempo','The even speed at which the matras follow each other.','Vilambit, madhya or drut.']]},
 html:`<p><a class="go" href="taal.html">Practise with the hands</a></p>
<h2>Compare six taals</h2>
${table(['Taal','Matras','Vibhags','Tali','Khali'],[['Teentaal','16','4 + 4 + 4 + 4','1, 5, 13','9'],['Ektaal','12','2 + 2 + 2 + 2 + 2 + 2','1, 5, 9, 11','3, 7'],['Jhaptaal','10','2 + 3 + 2 + 3','1, 3, 8','6'],['Keherwa','8','4 + 4','1','5'],['Rupak','7','3 + 2 + 2','4, 6','1'],['Dadra','6','3 + 3','1','4']])}
<h2>Why khali matters</h2><p>If every vibhag began with a clap, you could not tell where you were. When the bass goes quiet and the palm turns up, you know that half the cycle is over. In Rupak, khali falls on the very first beat, which makes it unusual.</p>
[[tabla|The tabla keeps the taal. Your hands can keep it too.]]
<h2>Try it</h2><p>Walk around the room in Teentaal, one step for each matra. Turn sharply on sam. After a few rounds you will feel the turn coming.</p>`};

SYLLABUS.theka = {term:'Theka aur bol', hi:'ठेका और बोल', en:'the drum pattern and its syllables',
 def:`<p>A <b>theka</b> is the fixed pattern of tabla strokes that identifies a taal. Each stroke has a spoken name, a <b>bol</b>.</p>`,
 html:`<h2>How a bol is made</h2>
<p>The tabla is two drums. The small one, the <b>dayan</b>, is played with the right hand and gives clear notes. The large one, the <b>bayan</b>, gives the bass.</p>
${table(['Bol','Which drum'],[['Na, ta','Dayan, a clear stroke at the rim'],['Tin','Dayan, a softer ringing stroke'],['Ge','Bayan, the open bass'],['Ke','Bayan, a flat closed stroke'],['<b>Dha</b>','Na and ge together'],['<b>Dhin</b>','Tin and ge together']])}
[[tabla2|The tabla pair. The smaller drum gives clear, high strokes and the larger gives the bass.]]
<h2>The theka of Teentaal</h2>
${table(['Vibhag','Sign','Bols'],[['1 to 4','X','Dha dhin dhin dha'],['5 to 8','2','Dha dhin dhin dha'],['9 to 12','0','Dha tin tin ta'],['13 to 16','3','Ta dhin dhin dha']])}
<p>In the khali line the bass falls silent: <b>tin tin ta</b>. It comes back on <b>dhin</b>, and you know that sam is near.</p>
<h2>Two languages</h2>
${terms([['Tabla bols','of the drum','Dha, dhin, tirakita. The tabla speaks them.'],['Nritya bols','of the dance','Ta, thei, tat, aa. The feet speak them.'],['Pakhawaj bols','of the paran','Dha, kita, dhumakita. Heavier and rounder.']])}
<h2>Try it</h2><p>Play Teentaal on the <a href="taal.html">practice page</a> and say the theka with it. Turn the sound down for one cycle, keep saying it, and turn it up again. Were you still together?</p>`};

SYLLABUS.laya = {term:'Laya aur layakari', hi:'लय और लयकारी', en:'tempo, and playing with it',
 def:`<p><b>Laya</b> is the even speed of the taal. <b>Layakari</b> is fitting more, or fewer, steps into the same beat while the taal stays steady.</p>`,
 html:`<h2>The three layas</h2>
${table(['Laya','Speed','Used for'],[['Vilambit','Slow','Thaat, aamad'],['Madhya','Medium, about twice vilambit','Tukra, tora, gat'],['Drut','Fast, about twice madhya','Ladi, chakkars']])}
<h2>The layakaris</h2>
<p>The matra is a steady heartbeat. A layakari says how many bols you fit into it. Each row below lasts the same <b>four matras</b>.</p>
<div class="bars">${[['Matra', 4], ['Aadhi', 2], ['Pauni', 3], ['Barabar', 4], ['Kuwadi', 5], ['Aadi', 6], ['Biadi', 7], ['Dugun', 8]].map(([name, n]) => `<div${name === 'Matra' ? ' class="beat"' : ''}><span>${name}</span>${'<i></i>'.repeat(n)}</div>`).join('')}</div>
<p>From slow to fast: <b>aadhi ½, pauni ¾, barabar 1, kuwadi 1¼, aadi 1½, biadi 1¾, dugun 2</b>. After that come tigun 3 and chaugun 4.</p>
${table(['Laya','Fraction','Means','In 16 matras of Teentaal'],[['Aadhi','½','1 bol in 2 matras','8 bols'],['Pauni','¾','3 bols in 4 matras','12 bols'],['Barabar, or thah','1','1 bol in 1 matra','16 bols'],['Kuwadi','1¼ = 5/4','5 bols in 4 matras','20 bols'],['Aadi','1½ = 3/2','3 bols in 2 matras','24 bols'],['Biadi','1¾ = 7/4','7 bols in 4 matras','28 bols'],['Dugun','2','2 bols in 1 matra','32 bols'],['Tigun','3','3 bols in 1 matra','48 bols'],['Chaugun','4','4 bols in 1 matra','64 bols']])}
<p class="note">Kuwadi is also written kuadi or kuaad. Some gharanas use kuwadi and biadi for other speeds, so always write the fraction beside the name.</p>
<h2>How each one feels</h2>
${terms([['Aadhi','½','Slow and graceful, like thaat. Every bol has two matras to unfold.'],['Pauni','¾','A little slower than barabar. It is tricky, because a bol does not land on every matra.'],['Barabar','1','The normal speed. Bol and matra walk together.'],['Kuwadi','1¼','A little faster than barabar. It pushes and rolls.'],['Aadi','1½','A swing of three against two. It is very common in todas and tatkar.'],['Biadi','1¾','Fast and complex. It is nearly dugun, but never settles into it.']])}
<h2>Where bol and matra meet</h2>
<p>In <b>aadi</b> a bol lands exactly on a matra every <b>2 matras</b>. In <b>pauni, kuwadi and biadi</b> it does so only every <b>4 matras</b>. In between you must trust your inner count.</p>
<p>Aadi in Teentaal, first two matras. The sign S holds the bol before it:</p>
${table(['Matra 1','Matra 2'],[['Dha S Dhin','S Dhin S']])}
<h2>In the exam</h2>
<p>They often ask for the definition with an example in a given taal. Write four things:</p>
${steps(['The name and its fraction.','How many bols come in how many matras.','The number of bols in one avartan: matras × fraction.','One line on how it feels.'])}
<p><b>Example:</b> Aadi laya is 1½, or 3/2. Three bols are said in two matras. In Teentaal, 16 × 3/2 = 24 bols come in one avartan. It has a swinging feel and is common in todas.</p>
<p>Bols in one avartan:</p>
${table(['Laya','Teentaal','Ektaal','Jhaptaal'],[['Matras','16','12','10'],['Aadhi','8','6','5'],['Pauni','12','9','7½'],['Kuwadi','20','15','12½'],['Aadi','24','18','15'],['Biadi','28','21','17½']])}
<p class="note">A half means that a bol is still sounding when sam comes. In two avartans of Jhaptaal the numbers are whole again.</p>
<p>The theka of Teentaal is written out in all five on <a href="#padhati--layakari-teentaal">Teentaal in Five Layakaris</a>.</p>
[[rounds3|In drut laya a dancer may turn again and again without losing the beat.]]
<h2>How to practise it</h2>
${steps(['Day 1 and 2: tatkar at 60 beats a minute, barabar only.','Day 3 and 4: one cycle barabar, one cycle dugun.','Day 5: add chaugun.','Day 6: tigun alone, slowly. Three is harder than four.','Day 7: all four in a row, back to barabar, and end on sam.','After that: aadi. Clap slowly and fit three even syllables, ta ki ta, into every two claps.'])}
<h2>Try it</h2><p>Turn on Tatkar on the <a href="taal.html">practice page</a> and change the footwork speed to hear all four.</p>`};

SYLLABUS['ten-pranas'] = {term:'Taal ke dash pran', hi:'ताल के दश प्राण', en:'the ten life breaths of taal',
 def:`<p>Theory books say that a taal lives through ten things, its <b>dash pran</b>: kaal, marg, kriya, ang, graha, jati, kala, laya, yati and prastar.</p><p>The list is old, and some of the ten are hardly used today. Exams still ask for them, so here they are in Hindustani terms.</p>`,
 list:'The ten, one by one', labels:['What it means','In your practice']};
}
