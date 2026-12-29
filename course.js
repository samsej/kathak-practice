// The examination syllabus of the Akhil Bharatiya Gandharva Mahavidyalaya, level by level, as in the photographs the owner sent
// (docs: REQUESTS.md, attachments 74 to 78). index.html draws the pages #syllabus, #syllabus--<level> and #syllabus--<level>--practice.
//
// One line of the syllabus: id | the words of the syllabus | links, with a space between them | what is still missing
//   links:  section--chapter, section--chapter--item, or taal:<id>, taal:<id>--<padhant>
//   id:     must never change, because a student's ticks are kept under <level>.<id>
//   the last part appears as a note. When the teacher's notation arrives and is on the taal page, add its link and take the note away
// exam: ask (names from TERMS below), write ([question, what a good answer holds, grade 1 to 3]), taal ([taal id, how]) with how: theka, dugun, or a laya of topics1.js
window.COURSE = (() => {
  const COMING = 'The compositions are coming from the teacher.';
  const lines = t => t.trim().split('\n').map(l => { const [id, text, to = '', wait = ''] = l.split('|').map(x => x.trim()); return {id, text, to:to.split(' ').filter(Boolean), wait:wait === 'coming' ? COMING : wait}; });
  const hands = (set, names) => names.split(' ').map(n => `mudras--${set}-hasta--${n}`).join(' ');

  const LEVELS = [
{id:'prarambhik', name:'Prarambhik', hi:'प्रारम्भिक', blurb:'The first steps: Teentaal, a few words about Kathak and yourself, and the first terms.', image:'guru-student', papers:[{name:'Theory', lines:lines(`
teental | Introduction of Teental | taal:teentaal padhati--taal-likhit more--theka
kathak | Introduction of Kathak, 5 sentences | vichar--parichay more--what-makes-kathak dances--kathak
self | Self introduction, information about the institute, the dance form and the teacher | vichar--parichay
laya | Definitions: Laya, Vilambit, Madhya and Drut laya | taal--laya more--words--laya
matra | Definitions: Matra, Sama, Taali, Khaali, Vibhag | more--words
tihaai | Definition: Tihaai | more--nritta-pieces--tihai
`)}], ask:'laya vilambit madhya drut matra sam tali khali vibhag tihai', write:[
['Introduce yourself.', ['Your name, age and class', 'Your institute and its city', 'How long you have learned Kathak', 'The full name of your guru'], 1],
['Write five sentences on Kathak.', ['A classical dance of North India', 'The name comes from katha, a story', 'Ghungroo and tatkar', 'Chakkars and abhinaya', 'The gharanas Lucknow, Jaipur and Banaras'], 2],
['Describe Teentaal.', ['16 matras in 4 vibhags of 4', 'Claps on 1, 5 and 13', 'Khali on 9', 'The theka: Dha Dhin Dhin Dha, Dha Dhin Dhin Dha, Dha Tin Tin Ta, Ta Dhin Dhin Dha'], 3]], taal:[['teentaal', 'theka']]},

{id:'praveshika-pratham', name:'Praveshika Pratham', hi:'प्रवेशिका प्रथम', blurb:'Writing taal, Dadra and Keherwa, the first ten hastas and the gurus of today.', image:'tabla-hands', papers:[{name:'Theory', lines:lines(`
laya | Definitions: Laya (Barabar, Madhya, Dugun) | taal--laya more--layakari
matra | Definitions: Matra, Sama, Taali, Khaali | more--words
gatnikas | Definitions: Gatnikas, Gatpalta, Baant, Toda | padhati--gat-palta-baant
tatkar | Definition: Tatkar | more--nritta-pieces--tatkar
lipi | Introduction to the notation system | padhati--taal-lipi
dadra | Notation and information of Dadra and Keharava | padhati--taal-likhit taal:dadra taal:kaharwa
gurus | Five Kathak gurus of the present generation | jivani--gurus-today
hastas | Asanyukta hastas (Abhinay Darpan): Pataka, Tripataka, Ardhapataka, Kartarimukha, Mayur, Ardhachandra, Aral, Shuktunda, Mushthi, Shikhar | ${hands('asamyukta', 'pataka tripataka ardhapataka kartarimukha mayura ardhachandra arala shukatunda mushti shikhara')}
`)}], ask:'laya barabar dugun matra sam tali khali gatnikas gatpalta baant tatkar toda asamyukta', write:[
['Which signs does the notation system use?', ['X for sam, 0 for khali, numbers for the other claps', 'An upright line between vibhags', 'An arc under the bols of one matra', 'A dash or avagraha for a held bol'], 2],
['Give the information of Dadra and Keherwa.', ['Dadra: 6 matras, 2 vibhags of 3, clap on 1, khali on 4', 'Keherwa: 8 matras, 2 vibhags of 4, clap on 1, khali on 5', 'The theka of each'], 3],
['Name five Kathak gurus of the present generation.', ['Five full names', 'The gharana or city of each', 'Your own guru may be one of them'], 2],
['Name the first ten asamyukta hastas.', ['Pataka, Tripataka, Ardhapataka, Kartarimukha, Mayura', 'Ardhachandra, Arala, Shukatunda, Mushti, Shikhara', 'Show each one as you say it'], 1]],
taal:[['dadra', 'theka'], ['kaharwa', 'theka'], ['dadra', 'dugun'], ['kaharwa', 'dugun'], ['teentaal', 'dugun']]},

{id:'praveshika-purna', name:'Praveshika Purna', hi:'प्रवेशिका पूर्ण', blurb:'The history of Kathak, folk and classical dances, eighteen more hastas, and Jhaptaal.', image:'kathak-spin', papers:[{name:'Theory', lines:lines(`
history | Brief history of Kathak, 10 to 15 sentences | more--history
pieces | Definitions: Aamad, Toda, Tukda, Tatkar, Paran, Chakkardar, Tihaai | more--nritta-pieces padhati--gat-palta-baant--toda
kavitta | Definitions: Kavitta, Gatbhav | more--story-pieces
ang | Definitions: Aang, Upang, Pratyang | padhati--anga-pratyanga-upanga
mudra | Definition: Hastamudra | mudras--asamyukta-hasta abhinaya--angika-abhinaya
lok | Describe Loknritya and name five types from five different states | vichar--loknritya
classical | Name seven classical dance forms with their territories | dances
hastas | Asanyukta hastas with uses: Kapittha, Katakamukh, Suchi, Chandrakala, Padmakosh, Sarpashirsha, Mrugashirsha, Sinhamukh, Kangul, Alapadma, Chatur, Bhramara, Hansasya, Hanspaksha, Sandansh, Mukul, Tamrachuda, Trishul | ${hands('asamyukta', 'kapittha katakamukha suchi chandrakala padmakosha sarpashirsha mrigashirsha simhamukha kangula alapadma chatura bhramara hamsasya hamsapaksha sandamsha mukula tamrachuda trishula')}
artist | Biography of a popular Kathak artist, 10 sentences | jivani--birju-maharaj jivani--sitara-devi
tabla | Names of five Tabla artists of the present generation who accompany Kathak | jivani--tabla-today
`)}, {name:'Lipibadha, in notation', lines:lines(`
teental | Teental: Tihaai, simple Aamad (Ta thaiyya thaiyya tat), Paranjudi Aamad, Toda, Paran, Kavitta | taal:teentaal padhati--taal-lipi | coming
jhaptaal | Jhaptaal: Barabar and Dugun of the Theka, Tihaai, Toda, Aamad, Paran | padhati--taal-likhit taal:jhaptaal taal:jhaptaal--jhaptaal-chalan-01 | The theka is here in both layas, and one chalan with its tihaai. The other compositions are coming from the teacher.
dadra | Dadra and Kehrava with the notation signs | padhati--taal-likhit taal:dadra taal:kaharwa
`)}], ask:'aamad toda tukda tatkar paran chakkardar kavitta tihai anga upanga pratyanga gatbhav hastamudra loknritya', write:[
['Write a brief history of Kathak.', ['Kathakars who told stories in temples and villages', 'The raas and bhakti in Braj', 'The Mughal and Rajput courts', 'Wajid Ali Shah, and the gharanas', 'The 20th century: schools, films, the stage'], 3],
['What is Loknritya? Name five from five states.', ['Dance of the people, at festivals and harvests', 'Lavani, Maharashtra', 'Garba, Gujarat', 'Ghoomar, Rajasthan', 'Bhangra, Punjab', 'Bihu, Assam'], 2],
['Name seven classical dances with their territories.', ['Kathak, North India', 'Bharatanatyam, Tamil Nadu', 'Kathakali and Mohiniyattam, Kerala', 'Kuchipudi, Andhra Pradesh', 'Odissi, Odisha', 'Manipuri, Manipur', 'Sattriya, Assam, is the eighth'], 1],
['Write the life of a popular Kathak artist in ten sentences.', ['Full name, birth and family', 'Gurus and gharana', 'Main work and style', 'Pupils and honours', 'Why you like this artist'], 3]],
taal:[['jhaptaal', 'theka'], ['jhaptaal', 'dugun'], ['teentaal', 'dugun'], ['dadra', 'theka'], ['kaharwa', 'theka']]},

{id:'madhyama-pratham', name:'Madhyama Pratham', hi:'मध्यमा प्रथम', blurb:'Nritta, nritya, natya, tandava and lasya, the first joined hands, and the masters of Lucknow and Jaipur.', image:'tandava-ananda', papers:[{name:'Theory', lines:lines(`
terms | All definitions from Prarambhik to Praveshika Purna | more--words more--nritta-pieces more--story-pieces padhati--gat-palta-baant
bheda | Nartan Bhedas: Nritta, Nritya, Natya | dimensions--nritta dimensions--nritya dimensions--natya
lasya | Definitions of Lasya and Tandava | foundations--tandava foundations--lasya foundations--tandava-vs-lasya
greeva | Four Greeva bheda | anga--greeva-bheda
shiro | Nine Shirobheda | anga--shiro-bheda
lok | Definitions of Loknritya and Aadhunik Nritya | vichar--loknritya vichar--aadhunik-nritya
lives | Biographies: Pt. Kalika Prasad, Pt. Bindadin Maharaj, Pt. Hari Prasad, Pt. Hanuman Prasad | jivani--kalika-prasad jivani--bindadin-maharaj jivani--hari-hanuman-prasad
gharana | Distinctive features of the Lucknow and Jaipur gharana | kathak--lucknow kathak--jaipur
hastas | Sanyukta hastas, details and uses: Anjali, Kapot, Karkat, Swastik, Dola, Pushpaput, Utsang, Shivling, Katakavardhan, Kartari Swastik, Shakat, Shankh | ${hands('samyukta', 'anjali kapota karkata svastika dola pushpaputa utsanga shivalinga katakavardhana kartarisvastika shakata shankha')}
gatbhav | A systematic narration of the incidents and situations in a Gatbhava | katha--gatbhav-katha
poets | Sage poets: Saint Surdas, Saint Meerabai | jivani--surdas jivani--meerabai
`)}, {name:'Notation', lines:lines(`
compositions | Notations of compositions from Teental, Jhaptaal and Ektaal | padhati--taal-likhit taal:teentaal taal:jhaptaal taal:ektaal taal:ektaal--ektaal-aamad taal:ektaal--ektaal-paranjudi-aamad taal:ektaal--ektaal-sada-toda taal:ektaal--ektaal-chakradaar-toda taal:ektaal--ektaal-sada-paran taal:ektaal--ektaal-chakradaar-paran taal:ektaal--ektaal-kavitta taal:ektaal--ektaal-ladi taal:ektaal--ektaal-gintii-tihaai taal:ektaal--ektaal-thaat | All ten Ektaal pieces are here with recordings and notation. The notation is a draft read from the recordings, for the teacher to check. Teental and Jhaptaal are coming from the teacher.
`)}], ask:'nritta nritya natya tandava lasya greeva shiro loknritya aadhunik samyukta gatbhav aamad paran kavitta chakkardar', write:[
['Explain nritta, nritya and natya with examples from Kathak.', ['Nritta: pure dance, tatkar, tukda', 'Nritya: dance with meaning, thumri, gat bhav', 'Natya: drama, a dance drama', 'Compare all three in one table'], 1],
['Give the distinctive features of the Lucknow and Jaipur gharana.', ['Lucknow: nazakat, bhava, thumri, soft line', 'Jaipur: strong tatkar, layakari, parans, bhajans, chakkars', 'Patrons and places', 'Main artists of each'], 2],
['Narrate a gat bhav in order.', ['Name of the story and its source', 'Place, persons, paltas', 'The events one after another', 'The turning point', 'The rasa of the whole'], 3],
['Write about Surdas or Meerabai.', ['Time, place and guru', 'Main work and language', 'The bhava of the poems', 'One poem that is danced in Kathak'], 2]],
taal:[['ektaal', 'theka'], ['ektaal', 'dugun'], ['jhaptaal', 'dugun'], ['teentaal', 'dugun']]},

{id:'madhyama-purna', name:'Madhyama Purna', hi:'मध्यमा पूर्ण', blurb:'Temple and court, the four abhinayas, glances and eyebrows, and Teentaal in five layakaris.', image:'close-face', papers:[{name:'Theory', lines:lines(`
mandir | Mandir tradition and Darbar tradition of Kathak | vichar--mandir-darbar
banaras | Distinctive features of the Banaras gharana | kathak--banaras
gharana | History and hierarchy of the Lucknow and Jaipur gharana | kathak--lucknow kathak--jaipur
eyes | Eyebrow movements and Drushtibheda with uses | anga--bhru-bheda anga--drishti-bheda
lasya | Definitions and types of Lasya and Tandava | foundations--tandava foundations--lasya
abhinaya | Clear definition of abhinaya | abhinaya--abhinaya-theory
four | Aangika, Vachika, Satvika and Aharya abhinaya | abhinaya--angika-abhinaya abhinaya--vachika-abhinaya abhinaya--sattvika-abhinaya abhinaya--aharya-abhinaya
hastas | Sanyukta hastas: Chakra, Samputa, Paash, Kilak, Matsya, Kurma, Varaha, Garuda, Naagbandha, Khatwa, Bherund | ${hands('samyukta', 'chakra samputa pasha kilaka matsya kurma varaha garuda nagabandha khatva bherunda')}
lives | Biographies: Pt. Acchan Maharaj, Pt. Shambhu Maharaj, Pt. Lachhu Maharaj, Pt. Narayan Prasad, Pt. Jailal | jivani--achchan-maharaj jivani--shambhu-maharaj jivani--lachhu-maharaj jivani--narayan-prasad jivani--jailal
benefits | Physical, psychological and intellectual benefits of Kathak | vichar--kathak-labh
`)}, {name:'Notation', lines:lines(`
layakari | Write Teental in Aadhi (½), Pauni (¾), Kuadi (1¼), Aadi (1½) and Biadi (1¾) | padhati--layakari-teentaal
compositions | Notations from Teental, Rupak and Ektaal | padhati--taal-likhit taal:teentaal taal:rupak taal:ektaal taal:ektaal--ektaal-aamad taal:ektaal--ektaal-paranjudi-aamad taal:ektaal--ektaal-sada-toda taal:ektaal--ektaal-chakradaar-toda taal:ektaal--ektaal-sada-paran taal:ektaal--ektaal-chakradaar-paran taal:ektaal--ektaal-kavitta taal:ektaal--ektaal-ladi taal:ektaal--ektaal-gintii-tihaai taal:ektaal--ektaal-thaat | All ten Ektaal pieces are here with recordings and notation. The notation is a draft read from the recordings, for the teacher to check. Teental and Rupak are coming from the teacher.
`)}], ask:'abhinaya angika vachika sattvika aharya tandava lasya drishti bhru layakari aadhi pauni kuadi aadi biadi', write:[
['Compare the mandir and the darbar tradition of Kathak.', ['Purpose, audience and place', 'Pieces: vandana and bhajan, aamad and thumri', 'Music and dress', 'How both live on in a recital today'], 3],
['Explain the four kinds of abhinaya with examples.', ['Angika: body and hands', 'Vachika: word and song', 'Aharya: dress and ornament', 'Sattvika: feeling that shows of itself'], 1],
['Give the features of the Banaras gharana.', ['Founder Janki Prasad', 'Dance bols of its own, use of the heel', 'Chakkars to both sides', 'Main artists'], 2],
['What are the benefits of Kathak?', ['Physical: strength, balance, posture', 'Psychological: confidence, calm, patience', 'Intellectual: memory, counting, attention'], 2]],
taal:[['teentaal', 'aadhi'], ['teentaal', 'pauni'], ['teentaal', 'kuadi'], ['teentaal', 'aadi'], ['teentaal', 'biadi'], ['rupak', 'theka'], ['rupak', 'dugun'], ['ektaal', 'dugun']]},

{id:'visharad-pratham', name:'Visharad Pratham', hi:'विशारद प्रथम', blurb:'Natya, rasa and nayaka, the terms of the masters, and the rare taals of 13, 14 and 15.', image:'first-performance', papers:[{name:'Paper I', lines:lines(`
natya | Natyashastra: evolution, purpose and presentation of Natya | texts--natyashastra foundations--origination foundations--first-performance
navarasa | Definitions of Navarasa | rasa--rasa
nayaka | Nayak-bheda: Dhirodaatta, Dhiralalita, Dhirodhatta, Dhir-Prashanta | nayika--nayaka-personality
nayika | Four nayikas: Abhisarika, Khandita, Vipralabdha, Proshitapatika | nayika--ashtanayika--abhisar nayika--ashtanayika--khandita nayika--ashtanayika--vipra nayika--ashtanayika--proshita
avatars | Stories and hastamudras of Dashavtar: Kurma, Varaha, Matsya, Narsinha | katha--dashavatar-katha mudras--dashavatara-hasta
taal10 | Ten elements of Taal | taal
three | Bharatnatyam, Manipuri and Kathakali: costumes and accompanying instruments | vichar--veshbhusha-vadya dances--bharatanatyam dances--manipuri dances--kathakali
guru | Significance of the Guru-Shishya tradition | vichar--guru-shishya
shishya | Qualities of a Shishya and duties towards the Guru | vichar--guru-shishya
`)}, {name:'Paper I, notation', lines:lines(`
n-teental | Aamad, Bedam tihaai, Farmaishi and Chakkardaar Paran, Tipalli and Kavitta in Teental and Jhaptaal | padhati--visharad-terms taal:teentaal taal:jhaptaal | coming
n-dhamaar | The same in Dhamaar | taal:dhamaar taal:dhamaar--dhamaar-aamad taal:dhamaar--dhamaar-paran taal:dhamaar--dhamaar-kavitta | Aamad, Paran and Kavitta are here with their recordings. The others are coming from the teacher.
`)}, {name:'Paper II', lines:lines(`
rasa | Rasa concept, Sthayibhava, Vibhava, Anubhava, Vyabhichari bhava | rasa--rasa rasa--sthayibhava rasa--vibhava rasa--anubhava rasa--vyabhichari-bhava
terms | Terms: Tipalli, Kavitta, farmaishi paran, Bedam tihaai, Tribhanga, Sudhanga, Laag-Daant, Anulom, Pratilom, Bhramari, Nyas-vinyas | padhati--visharad-terms anga--bhramari-bheda
songs | Singing components: Ashtapadi, Dhrupad, Thumari, Chaturang, Tilwat, Tarana, Chaiti, Kajri, Hori | katha--gayan-shaili
patrons | Contribution of Nawab Wajid Ali Shah and Chakradhar Singh | jivani--wajid-ali-shah jivani--chakradhar-singh kathak--raigarh
lives | Biographies: Natraj Gopikrishna, Kathak Queen Sitara Devi, Pt. Durgalal, Guru Kundanlal Gangani | jivani--gopi-krishna jivani--sitara-devi jivani--durga-lal jivani--kundanlal-gangani
e-raas | Essay: Raas and Kathak | vichar--raas-kathak
e-thumri | Essay: Relation of Thumari with Kathak | vichar--thumri-kathak
e-dancer | Essay: Qualities and Drawbacks of a Dancer | vichar--nartak-gun-dosh
`)}, {name:'Paper II, notation of Aamad, Tihaai, Toda, Kavitta, Chakkardar Paran', lines:lines(`
n-raas | Raas Taal, 13 matras | taal:raas taal:raas--aamad taal:raas--sada-toda taal:raas--kavitta taal:raas--paran taal:raas--chakradaar-toda
n-dhamaar2 | Dhamaar, 14 matras | taal:dhamaar taal:dhamaar--dhamaar-aamad taal:dhamaar--dhamaar-ekgun-dugun-tihaai taal:dhamaar--dhamaar-kavitta taal:dhamaar--dhamaar-paran | The Toda is coming from the teacher.
n-gaj | Gaj-jhampa, 15 matras | taal:gajjhampa padhati--rare-taals | The theka is here. ${COMING}
n-sawari | Pancham Sawari, 15 matras | taal:pancham-sawari taal:pancham-sawari--pancham-sawari-aamad taal:pancham-sawari--pancham-sawari-tatkaar taal:pancham-sawari--pancham-sawari-sada-toda taal:pancham-sawari--pancham-sawari-kavitta taal:pancham-sawari--pancham-sawari-chakradaar-toda taal:pancham-sawari--pancham-sawari-paran
`)}], ask:'rasa sthayibhava vibhava anubhava vyabhichari tipalli kavitta farmaishi bedam tribhanga sudhanga laagdaant anulom pratilom bhramari nyasvinyas ashtapadi dhrupad thumri chaturang tirvat tarana chaiti kajri hori', write:[
['How did natya begin, and what is its purpose?', ['Brahma made the fifth Veda from the four Vedas', 'Bharata and his hundred sons, Indra\'s banner festival', 'Purpose: to teach and to delight everyone', 'Kinds of presentation, theatre, purvaranga'], 2],
['Explain the four nayakas with an example for each.', ['Dhirodatta: Rama', 'Dhiralalita: Krishna in the raas, or King Udayana', 'Dhiroddhata: Ravana, Parashurama', 'Dhiraprashanta: Charudatta, the calm Brahmin or merchant'], 1],
['Name the ten elements, the dasha pranas, of taal.', ['Kaala, Marga, Kriya, Anga, Graha', 'Jati, Kala, Laya, Yati, Prastara', 'One sentence for each'], 1],
['What did Wajid Ali Shah and Chakradhar Singh give to Kathak?', ['Lucknow: thumri, Rahas, gurus with a salary, books', 'Raigarh: masters of two gharanas, new bols, great books', 'Compare the two'], 2],
['Essay: Raas and Kathak.', ['What raas means, the Bhagavata Purana', 'Raas Lila in Braj', 'What both share: story, bols, poetry, turns', 'The Rahas at Lucknow', 'Raas in Kathak today'], 3],
['Essay: The relation of Thumri with Kathak.', ['Word and form', 'Lucknow, Wajid Ali Shah, Bindadin', 'Bandish and bol banav', 'Bhava batana and sanchari', 'What each gives the other'], 3],
['Essay: The qualities and drawbacks of a dancer.', ['The ten inner qualities', 'What Kathak needs', 'Faults, and how to cure them', 'Your own work'], 3]],
taal:[['dhamaar', 'theka'], ['raas', 'theka'], ['gajjhampa', 'theka'], ['pancham-sawari', 'theka'], ['dhamaar', 'dugun'], ['raas', 'dugun'], ['jhaptaal', 'dugun']]},

{id:'visharad-purna', name:'Visharad Purna', hi:'विशारद पूर्ण', blurb:'Old texts and epics, all the nayikas, gods in the hands, the modern stage, and the taals of 15, 17 and 18.', image:'gods-ask-brahma', papers:[{name:'Paper I', lines:lines(`
ancient | Incidents related to dance in the Ancient period | katha--prachin-kaal foundations--first-performance
books | Medieval books | texts--beyond-the-classics texts--abhinaya-darpana
navarasa | Navrasas | rasa--rasa
nayika | Nayika-bheda: Dharma (Swakiya, Parkiya, Samanya), Aayu (Mugdha, Madhya, Praudha), Prakruti (Uttama, Madhyama, Adhama) | nayika--nayika-classifications
jaati | Nayika-bheda, Jaati: Padmini, Chitrini, Shankhini, Hastini | katha--nayika-jaati
situation | Nayika-bheda, situations: Kalhantarita, Vasaksajja, Virhotkanthita, Swadhinpatika | nayika--ashtanayika--kalaha nayika--ashtanayika--vasaka nayika--ashtanayika--viraha nayika--ashtanayika--svadhina
three | Odissi, Kuchipudi, Mohiniattam: content, costumes, instruments | vichar--veshbhusha-vadya dances--odissi dances--kuchipudi dances--mohiniyattam
origin | Origin of Laya and Taal and their importance in Kathak | padhati--laya-taal-udgam
compare | Comparative study of hastamudras from the Natyashastra and Abhinay Darpan | katha--hasta-tulana
epics | Epics: Ramayana, Mahabharat, Bhagvat Puran, Geet Govind | katha--mahakavya
`)}, {name:'Paper I, notation of Aamad, Tihaai, Toda, Paran', lines:lines(`
n-choti | Choti Sawari, which is Pancham Sawari, 15 matras | taal:pancham-sawari taal:pancham-sawari--pancham-sawari-aamad taal:pancham-sawari--pancham-sawari-tatkaar taal:pancham-sawari--pancham-sawari-sada-toda taal:pancham-sawari--pancham-sawari-kavitta taal:pancham-sawari--pancham-sawari-chakradaar-toda taal:pancham-sawari--pancham-sawari-paran
n-shikhar | Shikhar, 17 matras | taal:shikhar padhati--rare-taals | The theka is here. ${COMING}
`)}, {name:'Paper II', lines:lines(`
gods | Deva hastas: Brahma, Vishnu, Saraswati, Parvati, Laxmi | ${hands('deva', 'brahma vishnu saraswati parvati lakshmi')}
guardians | Deva hastas: Indra, Agni, Yam, Varun, Vayu | ${hands('dikpala', 'indra agni yama varuna vayu')}
avatars | Dashavtar: Matsya, Kurma, Varaha, Narsimha, Vaman, Parshurama, Ram, Balram, Krishna, Kalki | mudras--dashavatara-hasta katha--dashavatar-katha
myth | References of dance in mythological literature | katha--puranic-dance
lives | Biographies: Pt. Sundar Prasad, Guru Mohanrao Kalyanpurkar, Maharaj Krishna Kumar, Pt. Birju Maharaj | jivani--sundar-prasad jivani--mohanrao-kalyanpurkar jivani--krishna-kumar jivani--birju-maharaj
dharmi | Lokdharmi and Natyadharmi | rasa--dharmi
abroad | Popularity of Indian dance styles in foreign countries | vichar--videsh-mein
stage | Innovative techniques in modern times: sound system, lights, cyclorama, slides | vichar--manch-takneek
kavitta | Significance of Kavitta and Thumari in Kathak | vichar--kavitta-thumri
arts | Correlation of Dance with singing, instrument playing, painting, sculpture, literature | vichar--kala-sambandh
`)}, {name:'Paper II, notation of Aamad, Toda, Paran, Chakkardar and Farmaishi Paran, Parmelu', lines:lines(`
n-matta | Matta taal, 18 matras | taal:matta padhati--rare-taals | The theka is here. ${COMING}
n-raas | Raas taal, 13 matras | taal:raas taal:raas--aamad taal:raas--sada-toda taal:raas--paran taal:raas--chakradaar-toda | Aamad, Toda, Paran and Chakkardar are here. Farmaishi Paran and Parmelu are coming from the teacher.
`)}], ask:'lokdharmi natyadharmi padmini chitrini shankhini hastini svakiya parakiya samanya mugdha madhyanayika praudha kalahantarita vasakasajja virahotkanthita svadhinapatika parmelu farmaishi cyclorama devahasta rasa laya taal', write:[
['Compare the hastas of the Natyashastra and the Abhinaya Darpana.', ['24 and 13 against 28 and 23, and the nritta hastas', 'Hastas found in only one of them', 'Uses: theatre and dance', 'Extra groups in the Abhinaya Darpana'], 2],
['Describe Odissi, Kuchipudi and Mohiniyattam.', ['Origin and territory', 'Content: the main items', 'Costume', 'Instruments'], 2],
['How did laya and taal begin, and why do they matter in Kathak?', ['Laya in nature', 'Damaru, tandava and lasya in tradition', 'Natyashastra, Sangita Ratnakara, theka', 'Tatkar, sam, layakari, padhant'], 2],
['Explain lokdharmi and natyadharmi with examples from Kathak.', ['Lokdharmi: close to daily life', 'Natyadharmi: stylised, by the rules of the stage', 'One line of a thumri shown in both ways'], 1],
['Essay: Pt. Birju Maharaj.', ['Family, childhood, gurus', 'Teaching, Kathak Kendra, Kalashram', 'His art: rhythm, thumri, group works, films', 'Honours and pupils'], 3],
['Essay: The popularity of Indian dance abroad.', ['Uday Shankar and Menaka', 'Tours after independence', 'Families, schools, universities', 'Artists abroad, chances and dangers'], 3],
['Essay: Dance and the other arts.', ['The chain in the Vishnudharmottara Purana', 'Song, instruments, painting, sculpture, literature', 'Rasa joins them'], 3],
['Essay: Kavitta and Thumri in Kathak.', ['What each one is', 'A table of the differences', 'Why each matters', 'An example of each'], 3]],
taal:[['pancham-sawari', 'theka'], ['shikhar', 'theka'], ['matta', 'theka'], ['raas', 'theka'], ['raas', 'dugun'], ['matta', 'dugun'], ['shikhar', 'dugun']]}
  ];

  // the definitions that the examinations ask for: name | definition
  const TERMS = Object.fromEntries(`
laya | Laya | The even speed that runs through song, playing and dance. It can be vilambit, madhya or drut.
vilambit | Vilambit laya | Slow laya. The time between two beats is long.
madhya | Madhya laya | Medium laya, twice as fast as vilambit.
drut | Drut laya | Fast laya, twice as fast as madhya.
barabar | Barabar laya | The same speed as the taal: one bol to each matra. It is also called thah or ekgun.
dugun | Dugun | Double speed: two bols in each matra.
matra | Matra | One beat, the unit with which a taal is measured.
sam | Sama | The first matra of a taal and its most important point. Compositions end here. Its sign is X.
tali | Taali | A clap that marks the beginning of a vibhag. It has a sound.
khali | Khaali | The silent sign of a taal, shown with a wave of the hand. It is written 0.
vibhag | Vibhag | A section of a taal, a group of matras.
taal | Taal | A cycle with a fixed number of matras, divided into vibhags and marked by taali and khaali.
tihai | Tihaai | A phrase that is danced or played three times in the same way so that its last beat falls on sam.
gatnikas | Gatnikas | Coming out with a stylised walk, showing one image such as a veil, a flute or a pitcher.
gatpalta | Gatpalta | The quick turn with which the dancer changes from one gat or character to the next.
baant | Baant | Dividing the bols of tatkar and arranging them in new orders within the same taal.
tatkar | Tatkar | The basic footwork of Kathak, on the bols ta thei thei tat, aa thei thei tat.
toda | Toda | A composition of dance bols, longer than a tukda, that ends with a tihaai on sam.
tukda | Tukda | A short composition of dance bols that ends on sam.
asamyukta | Asanyukta hasta | A gesture made with one hand. The Abhinaya Darpana names 28.
samyukta | Sanyukta hasta | A gesture made with both hands together. The Abhinaya Darpana names 23.
aamad | Aamad | A Persian word for arrival. The composition with which the dancer enters.
paran | Paran | A strong composition on the bols of the pakhawaj, danced with full, open movements.
chakkardar | Chakkardar | A composition, itself ending in a tihaai, that is performed three times so that the last beat falls on sam.
kavitta | Kavitta | A poem set to a taal with bols, recited first and then danced with abhinaya.
anga | Anga | The six major limbs: head, hands, chest, sides, waist and feet.
upanga | Upanga | The small parts, mostly of the face: eyes, eyebrows, nose, cheeks, lips, chin and others.
pratyanga | Pratyanga | The joining limbs: shoulders, arms, back, belly, thighs and shanks.
gatbhav | Gatbhav | A story told without words, in which one dancer plays every role and changes it with a palta.
hastamudra | Hastamudra | A gesture of the hand with a name, a fixed shape and its own uses.
loknritya | Loknritya | Folk dance: the dance that the people of a region dance together at festivals and harvests.
aadhunik | Aadhunik nritya | Modern dance: free movement that is made for a new theme and is not bound to the old rules.
nritta | Nritta | Pure dance: movement and rhythm without a story.
nritya | Nritya | Dance with meaning: rhythm joined with expression.
natya | Natya | Drama: a story performed with speech, song, costume and dance.
tandava | Tandava | The strong, energetic manner of dance, connected with Shiva.
lasya | Lasya | The soft, graceful manner of dance, connected with Parvati.
greeva | Greeva bheda | Movements of the neck. The Abhinaya Darpana gives four: Sundari, Tirashchina, Parivartita and Prakampita.
shiro | Shirobheda | Movements of the head. The Abhinaya Darpana gives nine: Sama, Udvahita, Adhomukha, Alolita, Dhuta, Kampita, Paravritta, Utkshipta and Parivahita.
drishti | Drishtibheda | Kinds of glances. The Abhinaya Darpana gives eight.
bhru | Bhru bheda | Movements of the eyebrows. They support the glance.
abhinaya | Abhinaya | From abhi, towards, and ni, to lead: that which leads the meaning to the audience.
angika | Aangika abhinaya | Expression through the body: limbs, hands and face.
vachika | Vachika abhinaya | Expression through the voice: speech, poetry and song.
aharya | Aharya abhinaya | Expression through costume, ornaments, make-up and stage.
sattvika | Satvika abhinaya | Expression of real inner feeling, which shows in signs such as tears, trembling or gooseflesh.
layakari | Layakari | Fitting bols into different speeds while the taal stays the same.
aadhi | Aadhi laya, ½ | One bol in two matras.
pauni | Pauni laya, ¾ | Three bols in four matras.
kuadi | Kuadi laya, 1¼ | Five bols in four matras.
aadi | Aadi laya, 1½ | Three bols in two matras.
biadi | Biadi laya, 1¾ | Seven bols in four matras.
rasa | Rasa | The joy that the audience tastes when vibhava, anubhava and vyabhichari bhava come together.
sthayibhava | Sthayibhava | The lasting feeling that grows into rasa, such as rati into shringara.
vibhava | Vibhava | The cause of a feeling: the person it is about, and the setting that wakes it.
anubhava | Anubhava | The visible effect of a feeling: a glance, a smile, a movement.
vyabhichari | Vyabhichari bhava | A passing feeling that comes and goes and feeds the lasting one. There are 33.
tipalli | Tipalli | A composition in three parts, each in a faster laya than the one before.
farmaishi | Farmaishi paran | A chakkardar in which the first dha of the first round, the second of the second and the third of the third fall on sam.
bedam | Bedam tihaai | A tihaai without a pause between its three phrases.
tribhanga | Tribhanga | A pose with three bends, at the neck, the waist and the knee. It is Krishna's pose with the flute.
sudhanga | Sudhanga | Dance in good form, with every limb in its right place.
laagdaant | Laag-Daant | A light spring or reach and the sudden check that stops it. Some use it for a friendly contest.
anulom | Anulom | Going in the natural order, from slow to fast laya.
pratilom | Pratilom | Going back in the reverse order, from fast to slow laya.
bhramari | Bhramari | A turn, called chakkar in Kathak. The Abhinaya Darpana gives seven kinds.
nyasvinyas | Nyas-vinyas | Placing the hands and feet, and arranging those placements in a beautiful order.
ashtapadi | Ashtapadi | A Sanskrit song from Jayadeva's Gita Govinda, mostly of eight couplets.
dhrupad | Dhrupad | A grave and old form of song with sthayi, antara, sanchari and abhog, sung with the pakhawaj.
thumri | Thumari | A light classical song of love, mostly in Braj or Awadhi, in which one line is given many shades.
chaturang | Chaturang | A song of four parts: words, tarana, sargam and drum bols.
tirvat | Tilwat, or Tirvat | A song made of the bols of the tabla or pakhawaj.
tarana | Tarana | A song of syllables such as ta na dir dir without ordinary meaning, mostly in fast laya.
chaiti | Chaiti | A song of the month of Chaitra, with the call ho Rama.
kajri | Kajri | A song of the rainy season, from Mirzapur and Banaras.
hori | Hori | A song of Holi, about Krishna, Radha and the play of colours.
lokdharmi | Lokdharmi | A way of acting that is close to daily life.
natyadharmi | Natyadharmi | A stylised way of acting that follows the rules of the stage.
padmini | Padmini | The lotus type: gentle, graceful, truthful.
chitrini | Chitrini | The artistic type: lively, fond of music, painting and dance.
shankhini | Shankhini | The conch type: proud and passionate.
hastini | Hastini | The elephant type: strong, earthy, with a heavy walk.
svakiya | Swakiya | The nayika who is faithful to her own husband.
parakiya | Parkiya | The nayika who loves a man she is not married to.
samanya | Samanya | The nayika who belongs to nobody, a courtesan.
mugdha | Mugdha | The young and shy nayika, new to love.
madhyanayika | Madhya | The nayika between shyness and boldness.
praudha | Praudha | The mature and confident nayika, also called Pragalbha.
kalahantarita | Kalhantarita | She has quarrelled, sent him away, and is sorry.
vasakasajja | Vasaksajja | She has dressed herself and the house and waits for him.
virahotkanthita | Virhotkanthita | He does not come, and she suffers with longing.
svadhinapatika | Swadhinpatika | Her beloved is devoted to her and does what she asks.
parmelu | Parmelu | A composition that mixes bols of dance, tabla, pakhawaj and sometimes sounds of nature.
cyclorama | Cyclorama | A large pale curtain or wall behind the stage on which light makes sky, sea or colour.
devahasta | Deva hasta | A pair of hands that names a god or goddess, often by what the deity holds.
`.trim().split('\n').map(l => { const [id, name, say] = l.split('|').map(x => x.trim()); return [id, {name, say}]; }));

  const HOW = {theka:'in barabar laya', dugun:'in dugun', aadhi:'in aadhi laya, ½', pauni:'in pauni laya, ¾', kuadi:'in kuadi laya, 1¼', aadi:'in aadi laya, 1½', biadi:'in biadi laya, 1¾'};
  // how the examination is held, as the published papers show it
  const PAPER = {'visharad-pratham':1, 'visharad-purna':1, 'madhyama-pratham':2, 'madhyama-purna':3};
  const FORM = {1:'Past Visharad papers had 75 marks and three hours: short questions and true or false first, then short notes, then compositions in notation, and one long essay. In notation, write the taal with its matras, vibhags, taali, khaali and theka first.', 2:'In past years this paper was held online for two hours with objective questions: fill in the blank, choose, true or false, one word.', 3:'The paper of November 2024 had 100 marks and two hours: fill in the blank, choose, true or false, one word, and a few sums on taal and laya.'};
  if (!Dance.kathak) return BHARATA.course(lines, hands);      // the other dance has its own path
  return {levels:LEVELS, terms:TERMS, how:HOW, form:l => FORM[PAPER[l.id]] || ''};
})();
