// Practice papers in the form of the real examinations of the Akhil Bharatiya Gandharva Mahavidyalaya, as seen in papers of November 2024
// and April 2025. The form (parts, marks, time) follows them. The questions are our own: those to choose come from questions.js through
// asks.js, the written ones stand here. index.html draws the page #syllabus--<level>--paper, and --paper-2 for the second paper.
//   parts: {name, kind, ask, of, each}  ask questions are shown, of them count, each gives so many marks
//     kind: choose, tf (true or false), solve (taal and laya), or notes, notation, essay: [what to write, [points of a good answer] or a link]
window.PAPERS = (() => {
  const quiz = (name, kind, ask, of, each = 1) => ({name, kind, ask, of, each}), write = (name, kind, of, each, list) => ({name, kind, ask:list.length, of, each, list});
  const taal = ['First the matras, vibhags, taali, khaali and theka of the taal', 'The bols of one matra joined by an arc', 'A line after each vibhag, and the signs below', 'The landing on sam, marked X'];
  const ONE = (notes, notation, essay, second) => ({minutes:180, parts:[quiz('Fill in the blank', 'choose', 17, 15), ...(second ? [quiz('True or false', 'tf', 17, 15)] : [quiz('True or false', 'tf', 12, 10), quiz('Answer in one word', 'choose', 7, 5)]),
    write('Short notes', 'notes', 3, 5, notes), write('Notation', 'notation', 3, 5, notation), write('Essay', 'essay', 1, 15, essay)]});
  return {
    'madhyama-purna':[{minutes:120, parts:[quiz('Fill in the blank', 'choose', 22, 20), quiz('Choose the right answer', 'choose', 32, 30), quiz('True or false', 'tf', 22, 20), quiz('Answer in one word', 'choose', 22, 20), quiz('Solve', 'solve', 7, 5, 2)]}],
    'visharad-pratham':[ONE([
      ['Define four nayikas.', ['Abhisarika goes out to meet her beloved', 'Khandita is hurt: he comes home with the signs of another', 'Vipralabdha waits at the meeting place, and he does not come', 'Proshitapatika’s beloved is on a journey']],
      ['Tell the story of the Kurma avatar.', ['Gods and demons churn the ocean for amrita', 'Mount Mandara is the stick, and the snake Vasuki the rope', 'The mountain sinks, and Vishnu carries it as a tortoise', 'The hands: Kurma, held level with the shoulders']],
      ['Write about Kathakali, its costume and its instruments.', ['Kerala, 17th century, grown from Ramanattam', 'Actors show the text that singers sing', 'Wide skirts, high crowns, painted faces: green for the noble', 'Chenda, maddalam, chengila and ilathalam']],
      ['Give the special features of the Jaipur gharana.', ['Strong tatkar and layakari', 'Long parans and kavittas', 'Chakkars in great number', 'Bhajans more than thumris, and Rajput patrons']],
      ['Give form and uses of Ardhachandra, Shikhara, Suchi, Mrigashirsha and Alapadma.', ['One line for the shape of each', 'Two or three uses for each', 'The verse of the uses, if you know it']]],
    [
      ['Aamad in Raas Taal', 'taal.html#raas--aamad'], ['Paran in Dhamaar', 'taal.html#dhamaar--dhamaar-paran'], ['Dhamaar in barabar and dugun', '#padhati--taal-likhit'],
      ['A tihaai in Teentaal that you know', [...taal, 'The three phrases must be exactly the same']], ['A natwari toda in Jhaptaal', [...taal, 'Dance bols such as ta thei tat, no tabla bols']]],
    [
      ['The guru-shishya parampara: its meaning and its value.', ['What parampara means, and why Kathak needed it', 'Life in the guru’s house, and the ganda bandhan', 'Qualities and duties of the shishya, duties of the guru', 'How gharanas grew from it', 'Then and now, and your own view']],
      ['The mandir and the darbar tradition of Kathak.', ['Kathakars in temples: katha, kirtan, bhakti', 'Courts: Mughal, Rajput, Awadh', 'What changed in pieces, music, dress and audience', 'What each gave to the recital of today', 'Name patrons and dancers']]]),
    ONE([
      ['Write about the life and work of Sitara Devi.', ['Born in Calcutta in 1920, daughter and pupil of Sukhdev Maharaj', 'Tagore’s title, Nritya Samragni', 'Recitals of many hours, tandava and lasya', 'Films, London and New York', 'Padma Shri, and how she opened the stage for women']],
      ['Write about the good qualities and the faults of a dancer.', ['The ten inner qualities of the Abhinaya Darpana', 'Laya, padhant, clean line, bhava', 'Faults: lost sam, empty face, pride', 'How to cure a fault']],
      ['Compare chaiti and kajri.', ['Both are seasonal songs of the region of Banaras and Mirzapur', 'Chaiti: month of Chaitra, the call ho Rama', 'Kajri: the rains, clouds, swings', 'Both sing of love and longing']],
      ['Define nyas-vinyas, pratilom, laag-daant, sudhanga and tribhanga.', ['One or two sentences for each', 'One example from Kathak for each']],
      ['Explain vibhava and anubhava with examples.', ['Vibhava is the cause: alambana the person, uddipana the setting', 'Anubhava is the visible sign', 'Example: Krishna, moonlight and flute; Radha’s glance and shy smile', 'Together with the passing moods they lead to rasa']]],
    [
      ['Aamad in Raas Taal', 'taal.html#raas--aamad'], ['Gaj-jhampa in ekgun and dugun', '#padhati--rare-taals'], ['Paran in Pancham Sawari', 'taal.html#pancham-sawari--pancham-sawari-paran'],
      ['A tihaai in tisra jati in Ektaal', [...taal, 'Three syllables in each matra']], ['A ginti tihaai in Jhaptaal', [...taal, 'Numbers in place of bols']]],
    [
      ['The place of thumri in Kathak.', ['What a thumri is: words, language, mood', 'Lucknow, Wajid Ali Shah and Bindadin Maharaj', 'Bandish ki thumri and bol banav', 'Bhava batana, sanchari, seated abhinaya', 'What Kathak gave back to thumri']],
      ['What Nawab Wajid Ali Shah did for Kathak.', ['Ruler of Awadh from 1847 to 1856', 'He learned from Thakur Prasad and honoured his gurus', 'Thumris as Akhtarpiya', 'The Rahas and the parikhana', 'His books, and Matiya Burj near Calcutta']]], true)],
    'visharad-purna':[ONE([
      ['Describe vira rasa fully.', ['Colour gaura, a pale gold; god Indra', 'Sthayibhava utsaha', 'Alambana: the enemy or the one in need; uddipana: drums, challenge', 'Anubhava: firm stance, steady eye; passing moods: pride, firmness, joy', 'Kinds: war, giving, compassion, and in many books dharma']],
      ['Give full information about Manipuri.', ['Lai Haraoba, and the Raas Lila since King Bhagyachandra', 'Soft round movement, no ghungroo', 'The stiff kumin skirt and the thin veil', 'Pung, kartal, pena and flute; Pung Cholom', 'Guru Bipin Singh, the Jhaveri sisters']],
      ['Describe Khandita and Abhisarika.', ['Khandita: he comes at dawn with the signs of another; anger and hurt', 'Abhisarika: she goes to him herself, in the dark or the moonlight', 'Entry, eyes and gait of each', 'A line of a thumri for each']],
      ['Explain the nayikas by age.', ['Mugdha: young and shy', 'Madhya: between shyness and love', 'Praudha or Pragalbha: experienced and bold', 'Mugdha is of two kinds, jnata and ajnata yauvana']],
      ['Explain the nayakas in their love: anukula, dakshina, shatha and dhrishta.', ['Anukula: faithful to one', 'Dakshina: kind to several', 'Shatha: speaks sweetly and deceives', 'Dhrishta: shameless, even when found out']]],
    [
      ['Paranjudi Aamad in Ektaal', 'taal.html#ektaal--ektaal-paranjudi-aamad'], ['Aamad in Raas Taal', 'taal.html#raas--aamad'], ['Shikhar in ekgun and dugun', '#padhati--rare-taals'],
      ['A kavitta in Matta', [...taal, 'The words of the poem below the matras']], ['Chakkardar toda in Choti Sawari, which is Pancham Sawari', 'taal.html#pancham-sawari--pancham-sawari-chakradaar-toda']],
    [
      ['How laya and taal arose, and why Kathak needs them.', ['Laya in nature: heart, breath, seasons', 'Tandava, lasya and Shiva’s damaru in tradition', 'Natyashastra and Sangita Ratnakara, the ten pranas, the theka of today', 'Tatkar, layakari, tihaai and sam', 'Bhava needs laya too']],
      ['Compare the hastas of the Natyashastra and the Abhinaya Darpana.', ['24 and 13 against 28 and 23', 'Nritta hastas: 30 against 13', 'Hands found in only one of the books', 'Shapes, uses, and the extra groups', 'How Kathak uses them']]]),
    {minutes:180, parts:[quiz('Fill in the blank', 'choose', 17, 15), quiz('Choose the right answer', 'choose', 7, 5), quiz('True or false', 'tf', 12, 10),
      write('The life of a master', 'essay', 1, 15, [
        ['Pt. Birju Maharaj', ['Brijmohan Nath Mishra, son of Achchan Maharaj', 'Gurus: father and uncles', 'Teaching: Sangeet Bharati, Kathak Kendra, Kalashram', 'Rhythm from daily life, group works, thumris as Brijshyam, films', 'Sangeet Natak Akademi Award 1964, Padma Vibhushan 1986']],
        ['Maharaj Krishna Kumar', ['The line of Janki Prasad, Banaras', 'Gurus: Hanuman Prasad, Ashiq Hussain, Shambhu Maharaj', 'His school in Bareilly from 1947', 'Natwari bols, use of the heel, gat bhav', 'Padma Shri 1992']]]),
      write('Essay', 'essay', 1, 15, [
        ['Why kavitta and thumri matter in Kathak.', ['What each one is', 'Strict taal against free colours of one line', 'Jaipur and Lucknow', 'Vachika and angika abhinaya', 'One example of each']],
        ['Indian classical dance in the countries of the West.', ['Uday Shankar and Menaka', 'Masters on tour after independence', 'Families, schools and universities', 'Chitresh Das, Nahid Siddiqui, Akram Khan', 'Gains and dangers']]]),
      write('Dance and the arts, or an avatar', 'essay', 1, 15, [
        ['Dance and the other arts: song, instruments, sculpture, painting, literature.', ['The chain in the Vishnudharmottara Purana', 'What dance takes from each, and gives back', 'Karanas at Chidambaram, ragamala paintings, Gita Govinda', 'Rasa joins them all']],
        ['Tell the story of one avatar. Then give the hands of Kalki, Balarama, Parashurama, Narasimha, Varaha, Vishnu, Parvati, Indra, Yama and Vayu.', ['The story: who is in danger, what Vishnu does, how it ends', 'Left and right hand for each of the ten', 'Where the hands are held']]])]}]
  };
})();
