// The talas of Bharatanatyam and its path through the examinations. The pages load this file only when Bharatanatyam is chosen (Dance in bar.js);
// it then takes the place of taals.js. The library of this dance is in bharata2.js.
window.BHARATA = {};
{
// A tala is written with its angas: I laghu, O drutam, U anudrutam. The jati says how many counts a laghu has.
//   laghu: a clap, then the fingers from the little finger to the thumb, and on from the little finger again.   drutam: a clap and a wave, palm up.   anudrutam: a clap
// The chapu talas have claps alone, and are written as groups.
const JATI = {tisra:[3, 'Tisra'], chatusra:[4, 'Chatusra'], khanda:[5, 'Khanda'], misra:[7, 'Misra'], sankirna:[9, 'Sankirna']};
const COUNT = ['pinky', 'ring', 'middle', 'index', 'thumb'], HI = {Ta:'त', ta:'त', Ka:'क', ka:'क', Di:'धि', di:'धि', Mi:'मि', mi:'मि', Ki:'कि', ki:'कि', Ju:'जु', ju:'जु', Nu:'नु', nu:'नु'};
const SAY = {1:'Ta', 2:'Ta ka', 3:'Ta ki ta', 4:'Ta ka di mi', 5:'Ta ka ta ki ta', 7:'Ta ki ta ta ka di mi', 9:'Ta ka di mi ta ka ta ki ta'};
const ANGA = {I:'Laghu', O:'Drutam', U:'Anudrutam', c:'Clap'};
function build(t, jati = t.jati) {
  const len = JATI[jati]?.[0], parts = t.groups ? t.groups.map(n => ['c', n]) : [...t.angas].map(a => [a, a === 'I' ? len : a === 'O' ? 2 : 1]);
  // two drutams together are said as one group of four
  const said = t.say ? t.say.split(' | ') : parts.map(([a, n], i) => a !== 'O' ? SAY[n] : (() => { let k = 0; while (parts[i - 1 - k]?.[0] === 'O') k++; const pair = k % 2 || parts[i + 1]?.[0] === 'O'; return pair ? (k % 2 ? 'di mi' : 'Ta ka') : 'Ta ka'; })());
  const beats = parts.flatMap(([a, n], v) => said[v].split(' ').map((w, j) => {
    const g = a === 'c' ? t.moves?.[v] || (j ? 'rest' : 'clap') : !j ? 'clap' : a === 'O' ? 'wave' : COUNT[(j - 1) % 5], main = !j;
    return {key:w, bol:[w[0].toUpperCase() + w.slice(1), HI[w], g === 'clap' ? main && !v ? 'C' : 'c' : g === 'wave' ? 'w' : 't'], v, j, mark:v ? String(v + 1) : 'X', g:a === 'c' && j ? 'rest' : g};
  }));
  const vib = parts.map((p, v) => beats.filter(b => b.v === v).map(b => b.key)), half = beats.length;
  return {...t, jati, angaNames:parts.map(([a, n]) => t.groups ? 'Clap' : ANGA[a] + (a === 'I' ? ' ' + n : '')), sign:t.groups ? t.groups.join(' + ') : parts.map(([a, n]) => a === 'I' ? 'I' + n : a).join(' '), vib, marks:parts.map((_, v) => v ? String(v + 1) : 'X'), beats, n:beats.length,
    steps:Array.from({length:half}, (_, i) => i % 2 ? 'L' : 'R'), jatis:t.angas?.includes('I') && !t.fixed ? Object.fromEntries(Object.entries(JATI).map(([k, [n, name]]) => [k, name + ', ' + n])) : null};
}
const LIST = [
  {id:'bn-adi', name:'Adi tala', hi:'आदि ताल', angas:'IOO', jati:'chatusra', fixed:true, say:'Ta ka di mi | Ta ka | ju nu', bpm:70,
   note:'The tala you will dance most. It is Triputa with a laghu of four: 4 + 2 + 2. Count a clap and three fingers, then clap and wave twice.'},
  {id:'bn-rupaka', name:'Rupaka tala', hi:'रूपक ताल', angas:'OI', jati:'chatusra', bpm:70,
   note:'A drutam and then a laghu. With a laghu of four it has six counts. In music and dance it is often shown shorter, as three beats: clap, clap, wave. That form is in the list too. It is not the Hindustani Rupak, which has seven.'},
  {id:'bn-rupaka-3', name:'Rupaka in three beats', hi:'रूपक', groups:[1, 1, 1], moves:['clap', 'clap', 'wave'], say:'Ta | ki | ta', bpm:70,
   note:'The everyday way to keep Rupaka: clap, clap, wave. Each of these beats holds four small counts, twelve in all.'},
  {id:'bn-eka', name:'Eka tala', hi:'एक ताल', angas:'I', jati:'chatusra', bpm:70,
   note:'One laghu and nothing else. Chatusra Eka with its four counts is the first tala for adavus and for speaking the jatis. In Tisra jati it carries the first Alarippu. It is not the Hindustani Ektaal, which has twelve.'},
  {id:'bn-misra-chapu', name:'Misra Chapu', hi:'मिश्र चापु', groups:[3, 2, 2], say:'Ta ki ta | Ta ka | di mi', bpm:150,
   note:'Seven quick counts, 3 + 4, with claps on 1, 4 and 6. Many teachers clap the first group with the palm turned up, once or on counts 1 and 2. Follow yours.'},
  {id:'bn-khanda-chapu', name:'Khanda Chapu', hi:'खण्ड चापु', groups:[2, 1, 2], say:'Ta ka | Ta | ki ta', bpm:140,
   note:'Five quick counts, 2 + 3, with claps on 1, 3 and 4. Some teachers clap only on 1 and 3, or put a wave in. Follow yours.'},
  {id:'bn-dhruva', name:'Dhruva tala', hi:'ध्रुव ताल', angas:'IOII', jati:'chatusra', bpm:80, note:'The longest of the seven: laghu, drutam, laghu, laghu. In Chatusra jati 4 + 2 + 4 + 4 make 14 counts.'},
  {id:'bn-matya', name:'Matya tala', hi:'मठ्य ताल', angas:'IOI', jati:'chatusra', bpm:80, note:'The same forwards and backwards: laghu, drutam, laghu. In Chatusra jati it has 10 counts.'},
  {id:'bn-jhampa', name:'Jhampa tala', hi:'झम्प ताल', angas:'IUO', jati:'misra', bpm:80, note:'The only one of the seven with an anudrutam, a single clap. Its usual form is Misra jati: 7 + 1 + 2 make 10 counts. The Hindustani Jhaptaal also has ten, but divides them 2 + 3 + 2 + 3.'},
  {id:'bn-triputa', name:'Triputa tala', hi:'त्रिपुट ताल', angas:'IOO', jati:'tisra', bpm:80, note:'Laghu and two drutams. Its usual form is Tisra jati, 3 + 2 + 2, seven counts. In Chatusra jati it is called Adi tala.'},
  {id:'bn-ata', name:'Ata tala', hi:'अट ताल', angas:'IIOO', jati:'khanda', bpm:80, note:'Two laghus and two drutams. Its usual form is Khanda jati: 5 + 5 + 2 + 2 make 14 counts. Many great varnams of the concert stage are set to it.'}
];
window.TAALS = LIST.map(t => build(t));
BHARATA.jati = (t, k) => t.jatis?.[k] ? build(LIST.find(x => x.id === t.id), k) : t;
BHARATA.JATI = JATI;
for (const t of TAALS) t.kinds = t.jatis && Object.keys(t.jatis).map(k => BHARATA.jati(t, k));

// ---------- the path: the syllabus of the Akhil Bharatiya Gandharva Mahavidyalaya for Bharatanatyam, in our own words ----------
BHARATA.about = 'Seven examination levels, from Prarambhik to Visharad Purna.';
BHARATA.course = (lines, hands) => {
  const p = (name, text) => ({name, lines:lines(text)}), YOURS = 'Your teacher chooses the item and teaches it. Keep its words and its korvais in a notebook.';
  const LEVELS = [
{id:'bn-prarambhik', name:'Prarambhik', hi:'प्रारम्भिक', blurb:'The salutation, the first adavus in three speeds, and the first gestures.', image:'bhumi-pranam', papers:[p('To dance', `
namaskriya | Namaskriya, the salutation, and vyayama, the exercises | bn-adavu--namaskriya foundations--bhumi-pranam
adavus | Seven groups of adavus, four steps of each, in three speeds: Tatta, Natta, Metta, Tatta Kuditta Metta, Tirmanam, Kuditta Metta and Visharu | bn-adavu--first-adavus bn-adavu--adavu bn-adavu--nritta-hastas taal:bn-adi taal:bn-eka
`), p('To say', `
hastas | Asamyuta hastas of the Abhinaya Darpana, without their uses | mudras--asamyukta-hasta
pada | Pada bheda of the Natyashastra: Udghattita and Sama | bn-adavu--araimandi
shiro | Shiro bheda | anga--shiro-bheda
mandala | Mandala bheda: Araimandi and Muzhumandi, and the names of the Abhinaya Darpana | bn-adavu--araimandi anga--mandala-bheda
styles | The styles of classical dance and the places they come from | dances
self | Your guru and your school | bn-natya--guru-shishya
meaning | The meaning of the name Bharatanatyam | bn-natya--name
`)], ask:'bn-adavu bn-araimandi bn-muzhumandi bn-tala bn-laya bn-sollukattu', write:[
['What does the name Bharatanatyam tell?', ['Bha for bhava, ra for raga, ta for tala', 'Natyam is dance and drama', 'The dance comes from Tamil Nadu', 'Others connect the name with the sage Bharata'], 1],
['Introduce your guru and your school.', ['The full name of your guru, with respect', 'The school and its city', 'How long you have learned', 'The bani, if you know it'], 1],
['Describe Araimandi.', ['Half sitting', 'Heels together or close, feet turned out', 'Knees open to the sides', 'Back straight, shoulders down', 'The stance of almost every adavu'], 2]], taal:[['bn-adi', 'theka'], ['bn-eka', 'theka']]},

{id:'bn-praveshika-pratham', name:'Praveshika Pratham', hi:'प्रवेशिका प्रथम', blurb:'More adavus, the joined hands, and the five words that carry the rhythm.', image:'dance-bharatanatyam', papers:[p('To dance', `
adavus | Six more groups, at least three steps of each, in three speeds: Shikhara, Sarikkal, Tirmanam, Mandi, Peri and Tatti Metta | bn-adavu--more-adavus bn-adavu--first-adavus
`), p('To say', `
samyukta | Samyukta hastas | mudras--samyukta-hasta
viniyoga | Viniyoga with its shloka: Pataka, Tripataka, Anjali and Kapota | mudras--asamyukta-hasta--pataka mudras--asamyukta-hasta--tripataka mudras--samyukta-hasta--anjali mudras--samyukta-hasta--kapota
drishti | Drishti bheda | anga--drishti-bheda
griva | Griva bheda | anga--greeva-bheda
sthanaka | Sthanaka | anga--sthanaka-bheda
prachara | Hasta prachara of the Natyashastra | bn-katha--hasta-tulana
jati | Chatusra and Tisra jati, in three speeds | bn-tala--jati taal:bn-eka taal:bn-eka--tisra
words | Adavu, laya and trikala | bn-adavu--adavu bn-tala--words
nritta | Nritta, nritya and natya | dimensions
`)], ask:'bn-adavu bn-laya bn-trikala bn-jati bn-viniyoga bn-chatusra bn-tisra nritta nritya natya', write:[
['Say Chatusra and Tisra jati, and what they are for.', ['Chatusra: Ta ka di mi, four', 'Tisra: Ta ki ta, three', 'The same clap, with more or fewer syllables', 'Each is practised in three speeds'], 1],
['What is trikala?', ['The three speeds of one movement or phrase', 'Vilamba, madhya and druta', 'The second is twice as fast as the first, the third twice as fast as the second', 'The claps stay the same'], 2],
['Explain nritta, nritya and natya with one item each.', ['Nritta: pure dance, as in Alarippu or Jatiswaram', 'Nritya: dance with meaning, as in Shabdam or Padam', 'Natya: drama, with characters and a story'], 2]], taal:[['bn-eka', 'theka'], ['bn-rupaka', 'theka']]},

{id:'bn-praveshika-purna', name:'Praveshika Purna', hi:'प्रवेशिका पूर्ण', blurb:'The first items of the margam, the words of tala, and the qualities of dancer and audience.', image:'temple-audience', papers:[p('Theory', `
words | Definitions: Adavu, Korvai, Jati, Tirmanam | bn-adavu--korvai
styles | The classical styles: place, solo or group, features and music | dances
sthana | Mandala, Sthanaka, Chari, Bhramari and Utplavana | anga--mandala-bheda anga--sthanaka-bheda anga--chari-bheda anga--bhramari-bheda anga--utplavana-bheda
bharatanatyam | Bharatanatyam: the name, the place and the technique | bn-natya--name bn-adavu--araimandi
natyakrama | Natyakrama, Patra prana, Patra lakshana and Sabha lakshana | bn-natya--patra texts--abhinaya-darpana
tala | Tala, Matra, Laya, Avartana, Anga, Sam and Usi | bn-tala--words
talas | Adi, Rupaka and Eka tala with laghu, drutam and anudrutam | bn-tala--angas taal:bn-adi taal:bn-rupaka taal:bn-eka
`), p('To dance', `
alarippu | Alarippu | bn-margam--alarippu taal:bn-eka--tisra
pushpanjali | Pushpanjali or Kautuvam | bn-margam--pushpanjali
tirmanam | Speak a tirmanam in Adi or Rupaka tala | bn-adavu--korvai taal:bn-adi taal:bn-rupaka
`)], ask:'bn-korvai bn-jati bn-tirmanam bn-avartana bn-anga bn-laghu bn-drutam bn-anudrutam bn-sam bn-usi bn-matra', write:[
['Explain laghu, drutam and anudrutam.', ['Laghu: a clap and finger counts, as many as the jati says', 'Drutam: a clap and a wave, two counts', 'Anudrutam: one clap, one count', 'Signs: a line, a circle and a half circle'], 2],
['What is Alarippu?', ['The first item of the margam', 'Pure nritta, on spoken syllables', 'Eyes, neck and shoulders first, then the whole body', 'The body opens like a flower'], 1],
['What makes a good audience?', ['A wise and generous head of the assembly', 'People who understand the art', 'Attention and good manners', 'They sit in their proper places'], 3]], taal:[['bn-adi', 'theka'], ['bn-rupaka', 'theka'], ['bn-eka', 'theka']]},

{id:'bn-madhyama-pratham', name:'Madhyama Pratham', hi:'मध्यमा प्रथम', blurb:'History, banis and gurus, the four kinds of abhinaya, and a jatiswaram.', image:'guru-student', papers:[p('Theory', `
history | The history of Bharatanatyam and how the style grew | bn-natya--history
banis | The banis: Vazhuvoor, Kalakshetra, Pandanallur and Mysore | bn-natya--banis
people | The Thanjavur Quartet, Rukmini Devi Arundale, Balasaraswati and Kamala Laxman | bn-natya--quartet bn-natya--pioneers
abhinaya | Abhinaya: angika, vachika, aharya and sattvika | abhinaya--abhinaya-theory abhinaya--angika-abhinaya abhinaya--vachika-abhinaya abhinaya--aharya-abhinaya abhinaya--sattvika-abhinaya
tandava | Tandava and Lasya | foundations--tandava foundations--lasya foundations--tandava-vs-lasya
anga | Anga, Pratyanga and Upanga | bn-adavu--anga-pratyanga-upanga
`), p('To dance and say', `
alarippu | Alarippu in Misra Chapu, spoken with the tala | bn-margam--alarippu taal:bn-misra-chapu
jatiswaram | Jatiswaram | bn-margam--jatiswaram | ${YOURS}
shabdam | Shabdam, or a Keertanam on Ganesha | bn-margam--shabdam bn-margam--keertanam | ${YOURS}
jati | The five jatis in three speeds | bn-tala--jati taal:bn-eka taal:bn-adi
viniyoga | Ten asamyuta hastas with shloka and viniyoga | mudras--asamyukta-hasta
`)], ask:'bn-bani bn-sadir bn-nattuvangam bn-jatiswaram bn-shabdam bn-alarippu bn-khanda bn-misra bn-sankirna angika vachika aharya sattvika', write:[
['Who were the Thanjavur Quartet?', ['Four brothers: Chinnayya, Ponnayya, Sivanandam and Vadivelu', 'At the Thanjavur court in the early 19th century', 'They set the order of the margam', 'They composed jatiswarams, varnams and tillanas'], 2],
['What did Rukmini Devi do for Bharatanatyam?', ['Learned from the hereditary masters and danced in public from 1935', 'Founded Kalakshetra in 1936', 'Gave thought to costume, stage and music', 'Made dance dramas'], 2],
['Compare two banis.', ['Name the place or family of each', 'One or two gurus', 'What you see in the body and the hands', 'How the abhinaya differs'], 3]], taal:[['bn-misra-chapu', 'theka'], ['bn-adi', 'dugun']]},

{id:'bn-madhyama-purna', name:'Madhyama Purna', hi:'मध्यमा पूर्ण', blurb:'From dasi attam to today, folk dances, the stories of the gods, Tillana and Keertanam.', image:'banner-festival', papers:[p('Theory', `
revival | From dasi attam to Bharatanatyam: the years of revival | bn-natya--history bn-natya--pioneers
devadasi | The devadasi tradition | bn-natya--devadasi
folk | Folk dances: Santhal, Lambadi, Garba, Bhangra, Lavani, Kummi, Bihu, Korathi | bn-katha--folk bn-katha--loknritya
notation | Adi, Rupaka and Eka tala in notation, with their signs | bn-tala--notation bn-tala--angas taal:bn-adi taal:bn-rupaka taal:bn-eka
stories | Stories of Ganesha, Krishna, Shiva, Devi and Rama | bn-katha--gods bn-katha--dashavatar-katha
compare | Folk, classical and Bollywood dance compared | bn-katha--folk
`), p('To dance and say', `
tillana | Tillana | bn-margam--tillana | ${YOURS}
keertanam | Keertanam on Shiva, Murugan, Devi or Krishna | bn-margam--keertanam | ${YOURS}
viniyoga | Twenty samyuta hastas with shloka and viniyoga | mudras--samyukta-hasta
jati | Khanda, Misra and Sankirna jati in three speeds, with a tala | bn-tala--jati taal:bn-eka--khanda taal:bn-eka--misra taal:bn-eka--sankirna
korvai | The korvais of your Tillana, spoken with the tala | bn-adavu--korvai
`)], ask:'bn-tillana bn-keertanam bn-devadasi bn-sadir bn-jati bn-korvai bn-laghu bn-drutam bn-anudrutam bn-khanda bn-misra bn-sankirna', write:[
['How did sadir become Bharatanatyam?', ['Danced by devadasis in temples and courts', 'Attacked in the late 19th and early 20th century, and dedication was forbidden', 'E. Krishna Iyer and the Music Academy in Madras spoke for the art', 'Rukmini Devi and Balasaraswati carried it to the stage', 'The new name spread in the 1930s'], 3],
['Compare folk and classical dance.', ['Folk: learned by joining in, danced by a group, at a festival', 'Classical: learned from a guru, with a theory in books', 'Folk: the joy of taking part. Classical: rasa for an audience', 'Dress and music of the region, or of the style'], 2],
['What is a Tillana?', ['The bright last dance of the recital', 'Nritta in a quick speed, with poses like sculpture', 'Sung on syllables such as dhim ta tana', 'A short line of poetry with the name of the composer near the end'], 2]], taal:[['bn-adi', 'dugun'], ['bn-rupaka', 'dugun'], ['bn-khanda-chapu', 'theka']]},

{id:'bn-visharad-pratham', name:'Visharad Pratham', hi:'विशारद प्रथम', blurb:'The whole margam, rasa and nayika, and the full system of talas.', image:'angika-queen', papers:[p('Theory, paper 1', `
technique | Technique, repertoire, music, instruments and dress | bn-margam--margam bn-natya--music bn-natya--aharya bn-adavu--araimandi
nayika | Ashtanayika | nayika--ashtanayika
rasa | Rasa and the nine rasas | rasa--rasa
prana | The ten pranas of tala | bn-tala--dasha-prana
darpana | Abhinaya Darpana: author and contents | texts--abhinaya-darpana
origin | The origin of natya | foundations--origination foundations--first-performance
dharmi | Natyadharmi, lokadharmi, margi and desi | rasa--dharmi bn-tala--dasha-prana
vritti | The four vrittis | rasa--vritti
tandava | Tandava and Lasya | foundations--tandava foundations--lasya
ballet | Western ballet and modern dance | bn-katha--ballet bn-katha--aadhunik-nritya
`), p('Theory, paper 2', `
notation | Notation of an Alarippu and a Jatiswaram | bn-tala--notation
nayaka | Kinds of nayaka | nayika--nayaka-personality nayika--nayaka-in-relation
kinds | Kinds of nayika | nayika--nayika-classifications
talas | The Carnatic tala system: 7 talas, 35 and 175 | bn-tala--sapta-tala taal:bn-dhruva taal:bn-matya taal:bn-jhampa taal:bn-triputa taal:bn-ata
karana | Karana and Angahara | bn-katha--karana
compare | Carnatic and Hindustani rhythm: sollu, jati, hand, gati, tirmanam, graha | bn-tala--compare bn-tala--same-names
`), p('To dance and say', `
opening | Todaya Mangalam, Mallari or Pushpanjali | bn-margam--pushpanjali
jatiswaram | Jatiswaram in another tala than Rupaka | bn-margam--jatiswaram | ${YOURS}
varnam | The first half of a Varnam in Adi tala | bn-margam--varnam | ${YOURS}
padam | A Padam with vatsalya | bn-margam--padam | ${YOURS}
devata | Dashavatara and Devata hastas | mudras--dashavatara-hasta mudras--deva-hasta
nattuvangam | Nattuvangam on the tattu kazhi | bn-natya--music
`)], ask:'bn-varnam bn-padam bn-tattukazhi bn-graha bn-gati bn-karana bn-angahara bn-margam bn-mallari natyadharmi lokadharmi', write:[
['Describe the margam in order.', ['Pushpanjali or a prayer', 'Alarippu, Jatiswaram, Shabdam', 'Varnam in the middle, the longest item', 'Padam and Javali, Keertanam', 'Tillana and Mangalam'], 1],
['Explain how 35 and 175 talas are counted.', ['Seven talas', 'Five jatis for the laghu: 7 × 5 = 35', 'Five gatis inside each count: 35 × 5 = 175'], 2],
['Compare the Carnatic and the Hindustani way of keeping tala.', ['Laghu with finger counts and drutam with a wave, or tali and khali', 'Sollukattu and mridangam, or bols and tabla', 'Tirmanam and tihai', 'A tala is known by its angas, a taal by its theka'], 3]], taal:[['bn-dhruva', 'theka'], ['bn-ata', 'theka'], ['bn-jhampa', 'theka'], ['bn-adi', 'dugun']]},

{id:'bn-visharad-purna', name:'Visharad Purna', hi:'विशारद पूर्ण', blurb:'Styles compared, poets and composers, dance theatre, the stage and the whole Varnam.', image:'tandava-ananda', papers:[p('Theory, paper 1', `
styles | The classical styles compared | dances
theatre | Bhagavata Mela, Kudiyattam and Yakshagana | bn-katha--theatre
bhava | Sthayi, vyabhichari, vibhava and anubhava | rasa--bhava rasa--sthayibhava rasa--vyabhichari-bhava rasa--vibhava rasa--anubhava
composers | Thirteen poets and composers | bn-margam--composers
`), p('Theory, paper 2', `
notation | Notation of the items you have learned | bn-tala--notation
stage | The stage of the Natyashastra and the stage of today | texts--natyashastra bn-katha--manch-takneek
growth | The growth of dance from the Natyashastra to today | bn-natya--history
myth | Shiva and Nataraja, Krishna, Rama and Devi in dance | bn-katha--gods bn-katha--puranic-dance bn-katha--mahakavya
tandava | Seven tandavas and the meaning of Nataraja | foundations--tandava bn-katha--gods
scenes | Krishna Lila, Jatayu Moksha, Draupadi, Rama's exile, Dashavatara | bn-katha--dashavatar-katha bn-katha--mahakavya
`), p('To dance and say', `
varnam | The whole Varnam, with its rasa and its words | bn-margam--varnam | ${YOURS}
javali | A Javali, or a Padam of shringara | bn-margam--padam | ${YOURS}
bhakti | A Padam of bhakti: the nayika and the kind of devotion | bn-margam--padam | ${YOURS}
viniyoga | Viniyoga of head, neck and glance | anga--shiro-bheda anga--greeva-bheda anga--drishti-bheda
nattuvangam | Nattuvangam for every item you have learned | bn-natya--music
impromptu | One line of a song, shown at once in abhinaya and in nritta | dimensions--nritya
`)], ask:'bn-javali bn-varnam bn-sthayi bn-sanchari bn-mudra bn-graha bn-korvai bn-tirmanam', write:[
['Write on Kshetrayya.', ['17th century, from Muvva in the Telugu country', 'Padams in Telugu, sung slowly', 'His signature is Muvva Gopala', 'The nayika and her sakhi, in every shade of shringara'], 2],
['Explain the image of Nataraja.', ['The drum: creation', 'The fire: ending', 'The open palm: do not fear', 'The raised foot: grace', 'The dwarf under the foot: ignorance', 'The ring of flames: the moving world'], 2],
['Compare the stage of the Natyashastra with a stage of today.', ['Three shapes and three sizes of playhouse', 'The green room behind, the stage in front', 'Lamps and daylight, or electric light and sound', 'What stayed: the audience must see the face'], 3]], taal:[['bn-ata', 'dugun'], ['bn-misra-chapu', 'dugun']]}
  ];
  // another examination body uses the same names for its levels. What it asks for, as far as we have read it: shown folded away on the page of the level
  const PUNE = (blurb, l) => `<p>Gandharva Mahavidyalaya, <b>Pune</b>, holds examinations of its own. Its levels have the same names, but the contents differ. ${blurb} Ask your teacher which body your centre belongs to.</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`, OTHER = {
    'bn-madhyama-pratham':PUNE('Its syllabus of 2025 asks at this level for:', ['<b>To dance:</b> an <a href="#bn-margam--alarippu">Alarippu</a> in Tisra or Misra jati, and a whole <a href="#bn-margam--jatiswaram">Jatiswaram</a> in Rupaka tala', '<b>To say:</b> the korvais of the Jatiswaram and its swaras with the tala, and fourteen <a href="#mudras--asamyukta-hasta">asamyuta hastas</a> with shloka and viniyoga', '<b>To write:</b> the way <a href="#bn-natya--history">from the devadasis to today</a>, the other <a href="#dances">classical styles</a>, classical and <a href="#bn-katha--folk">folk dance</a> compared, one korvai and one Alarippu <a href="#bn-tala--notation">in notation</a>']),
    'bn-madhyama-purna':PUNE('Its syllabus of 2025 asks at this level for:', ['<b>To dance:</b> a <a href="#bn-margam--shabdam">Shabdam</a>, and a <a href="#bn-margam--tillana">Tillana</a> in Adi tala with korvais in the five jatis', '<b>To say:</b> the 23 <a href="#mudras--samyukta-hasta">samyuta hastas</a> with viniyoga, the <a href="#bn-tala--sapta-tala">seven talas</a> in all five jatis, and the words, korvais, raga and composer of your items', '<b>To write:</b> nritta and nritya, the Carnatic tala system and its <a href="#bn-tala--compare">comparison with the Hindustani</a>, the <a href="#bn-margam--margam">margam</a>, the lives of the <a href="#bn-natya--quartet">Quartet</a>, Rukmini Devi and Balasaraswati, <a href="#bn-natya--patra">natyakrama and patra prana</a> with their shlokas, and one korvai in notation'])};
  for (const l of LEVELS) l.other = OTHER[l.id];
  const TERMS = Object.fromEntries(`
bn-adavu | Adavu | The smallest unit of Bharatanatyam: a stance, a movement of the feet and a movement of the hands, fitted to spoken syllables.
bn-araimandi | Araimandi | The half-sitting stance with the feet turned out and the knees opened to the sides.
bn-muzhumandi | Muzhumandi | The full sitting stance on the toes, with the knees wide open.
bn-tala | Tala | The cycle of counts that holds music and dance together, shown with the hand.
bn-laya | Laya | The steady speed at which the counts follow each other.
bn-sollukattu | Sollukattu | The spoken rhythmic syllables to which adavus and jatis are danced.
bn-trikala | Trikala | The three speeds of one phrase, each twice as fast as the one before.
bn-jati | Jati | A group of rhythmic syllables. In tala it also means the number of counts in the laghu.
bn-viniyoga | Viniyoga | The list of uses that the books give for a gesture.
bn-chatusra | Chatusra | The group of four: Ta ka di mi.
bn-tisra | Tisra | The group of three: Ta ki ta.
bn-khanda | Khanda | The group of five: Ta ka ta ki ta.
bn-misra | Misra | The group of seven: Ta ki ta ta ka di mi.
bn-sankirna | Sankirna | The group of nine: Ta ka di mi ta ka ta ki ta.
nritta | Nritta | Pure dance: rhythm and form without a story.
nritya | Nritya | Dance that carries a meaning with the hands, the face and the body.
natya | Natya | Drama: characters and a story, played on the stage.
bn-korvai | Korvai | Several adavus joined into a longer passage of pure dance that fits the tala.
bn-tirmanam | Tirmanam | The ending of a jati or korvai, usually a phrase said three times that closes the rhythm.
bn-avartana | Avartana | One full cycle of a tala.
bn-anga | Anga of a tala | A part of the tala. Laghu, drutam and anudrutam are the three in daily use.
bn-laghu | Laghu | The anga of a clap followed by finger counts. Its length depends on the jati.
bn-drutam | Drutam | The anga of two counts: a clap and a wave.
bn-anudrutam | Anudrutam | The anga of one count: a single clap.
bn-sam | Sam | The first count of the cycle.
bn-usi | Usi | The place between two counts, off the beat.
bn-matra | Matra | One count of the tala.
bn-bani | Bani | A school of style, handed down from a guru or a family.
bn-sadir | Sadir | The older name of the dance that is now called Bharatanatyam.
bn-devadasi | Devadasi | A woman who was dedicated to a temple and served it with dance and music.
bn-nattuvangam | Nattuvangam | Leading the dance with small cymbals and spoken syllables.
bn-tattukazhi | Tattu kazhi | The wooden stick and block with which the teacher beats time in class.
bn-alarippu | Alarippu | The first item of the margam, pure dance in which the body opens little by little.
bn-jatiswaram | Jatiswaram | An item of pure dance set to sung swaras.
bn-shabdam | Shabdam | The item in which abhinaya comes in for the first time, on a simple song in praise of a god or king.
bn-varnam | Varnam | The central and longest item, in which nritta and abhinaya take turns.
bn-padam | Padam | A slow song of love or devotion, danced wholly in abhinaya.
bn-javali | Javali | A lighter and quicker love song.
bn-keertanam | Keertanam | A devotional song with pallavi, anupallavi and charanam.
bn-tillana | Tillana | The bright item of pure dance near the end of the recital.
bn-mallari | Mallari | Music of the nadaswaram for the temple procession, also danced as an opening.
bn-margam | Margam | The traditional order of a Bharatanatyam recital.
bn-graha | Graha | The point of the tala at which the music begins: on the first count, before it or after it.
bn-gati | Gati | The number of syllables inside one count, also called nadai.
bn-karana | Karana | In the Natyashastra, a unit in which hands and feet move together. There are 108.
bn-angahara | Angahara | A series of karanas joined together.
bn-sthayi | Sthayi bhava | The lasting feeling of a scene, from which the rasa grows.
bn-sanchari | Sanchari bhava | A passing feeling. In a Varnam it also means the free elaboration of a line with little stories.
bn-mudra | Mudra of a composer | The signature word that a composer puts into the last lines of a song.
angika | Angika | Abhinaya of the body.
vachika | Vachika | Abhinaya of the voice: words and song.
aharya | Aharya | Abhinaya of what is worn and set on the stage.
sattvika | Sattvika | Abhinaya of the inner state.
natyadharmi | Natyadharmi | The way of the stage, with its own signs.
lokadharmi | Lokadharmi | The way of daily life.
`.trim().split('\n').map(l => { const [id, name, say] = l.split('|').map(x => x.trim()); return [id, {name, say}]; }));
  const FORM = {'bn-madhyama-pratham':'The paper of April 2024 was held online for two hours: fill in the blank, choose, true or false, and one word.'};
  return {levels:LEVELS, terms:TERMS, how:{theka:'with its angas and signs', dugun:'in the second speed'}, form:l => FORM[l.id] || '', about:BHARATA.about, intro:'The seven levels of the Akhil Bharatiya Gandharva Mahavidyalaya for Bharatanatyam. Pick yours, open each line, and tick it when it is done.'};
};
}
