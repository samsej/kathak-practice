// YouTube videos for each chapter: [video id, title, who and where, length, what to watch for].
// They stay on YouTube and load only when someone presses play.
window.VIDEOS = {
history:[
 ['stljuVEYgGY','Kathak, a 1970 documentary','Films Division of India, directed by S. Sukhdev','21 min','See how the same dance looks in a temple story and on a court stage.'],
 ['QAEqiWgUl7c','What is Kathak? Its history and gharanas','Guru Pali Chandra, in English','6 min','A short telling of how storytelling became Kathak.']],
'what-makes-kathak':[
 ['UYT-IHNg9AM','Jugalbandi with Zakir Hussain','Pandit Birju Maharaj, Ajivasan, 2017','49 min','Listen for the tabla answering his feet.'],
 ['Qk22EcoYsIk','Techniques of chakkars','Guru Pali Chandra, in English','8 min','Count the steps in each kind of turn.']],
lucknow:[
 ['ZUk0qCx2J1A','Thaat in Teentaal','Pandit Birju Maharaj, Bengal Classical Music Festival, 2012','3 min','Small, delicate movements in the Lucknow manner.'],
 ['aLm378zHgF8','Learn Kathak with Pandit Birju Maharaj, class 4','Prasar Bharati Archives','20 min','Watch how he teaches, and how his students take it up.']],
jaipur:[
 ['DU7oFoMK3S8','Solo recital, Chandigarh, 2025','Pandit Rajendra Gangani, Pracheen Kala Kendra','80 min','Look for strong footwork and long rhythmic pieces.'],
 ['xT61nXht-Rc','Lucknow and Jaipur gharanas','Siddhi Goel, Sahapedia','22 min','Dancers from both gharanas, for comparing the two.']],
banaras:[
 ['QOVM4f0B2Do','Banaras gharana recital','Pandit Ravi Shankar Mishra and Pandit Mata Prasad Mishra','62 min','A full recital by two dancers of this gharana.'],
 ['Awj_8jOQoew','Shiv Vandana','Rudra Shankar Mishra, Uday Shankar Nrityotsav, 2022','2 min','A short prayer piece in the Banaras style.']],
raigarh:[
 ['fJ7U1z9-KpE','Kathak of the Raigarh gharana','DD Chhattisgarh, in Hindi','27 min','Dance and conversation from the region where the gharana grew.']],
order:[
 ['NGQLaHfoCq8','The standard sequence of a recital','Shraddha Chakrabarty, in Hindi','9 min','Tick off each piece against the list above.']],
'nritta-pieces':[
 ['FOVDgNM519A','Thaat','Saswati Sen and Kalashram Repertory','3 min','Notice the eyes, neck and wrists.'],
 ['AAcF1znBlvI','Aamad','Saswati Sen and Kalashram Repertory','5 min','The dancer\'s entry into pure dance.'],
 ['uYSQsK-bKuU','Tukra','Saswati Sen and Kalashram Repertory','4 min','Short pieces that finish exactly on sam.'],
 ['fFPeB8Sh680','Tihai','Saswati Sen and Kalashram Repertory','7 min','Count the phrase three times and land with it.']],
'story-pieces':[
 ['2t9fYjk7CDY','Gat nikas','Saswati Sen and Kalashram Repertory, in Hindi','6 min','See how one walk suggests a whole character.'],
 ['uZI7jO66Jaw','Gat nikas and gat bhav','Prerana Deshpande','3 min','Watch the wrist, the torso and the walk.'],
 ['9J8-qbWVQws','Kavit','Guru Pali Chandra, in English','7 min','Match each line of the poem to its picture.']],
padhant:[
 ['D5MldwqeOH0','Padhant, shown with music','Guru Pali Chandra','4 min','Recite along, then try it without the video.']],
'music-dress':[
 ['9hwKat-wnF8','Why dancers wear ghungroo, and how to tie them','Guru Pali Chandra, in English','5 min','Tie yours along with her.']],
words:[
 ['VnbLcZJr_AU','What sam is, and why it matters','Guru Pali Chandra, in English','2 min','Then play a taal and see if you can feel sam coming.']],
theka:[
 ['BT7WJomfz48','Teentaal on the tabla','Mitali Vinchurkar, Tabla Shala','5 min','Say the bols as she plays them, and hear the bass drop out in khali.']],
laya:[
 ['5wpkMOgokO4','Vilambit, madhya and drut, and ekgun to chaugun','Guru Pali Chandra, in English','3 min','Two different ideas: the speed of the beat, and the steps inside it.']],
'bhumi-pranam':[
 ['UxqM-izkrzE','How to do the Kathak namaskar','Guru Pali Chandra, in English','4 min','One teacher\'s version. Keep to your own teacher\'s steps.']],
'tandava-lasya':[
 ['3HRa6pt-TNU','Tandava and lasya in Kathak','Anushka Chandak, SIFF Young Artiste, in Hindi','5 min','Both are danced near the end, from about 3:00.']],
'abhinaya-darpana':[
 ['KoG-rXts240','Natya krama: bringing the senses together','Guru Pali Chandra','5 min','The verse from this chapter: where the hand goes, the eyes follow.']],
'three-dimensions':[
 ['1-vvCRgIjNE','Nritta and nritya in Kathak','Anushka Chandak, SIFF Young Artiste, in Hindi','4 min','The difference between pure dance and dance with meaning.']],
dhyana:[
 ['YsEG51UNjBw','Angikam bhuvanam yasya','Ranjana Phadke, choreography by Pandit Birju Maharaj','5 min','Find the world, speech, the moon and stars, and Shiva himself.']],
'four-kinds':[
 ['d09gWSNXUHk','What abhinaya is, and its types','Shaleena Chaturvedi, in Hindi','4 min','Listen for the verse that defines each kind.']],
'nine-rasas':[
 ['Uv-27QBAY34','All nine rasas, one by one','Sweta Srivastva','5 min','The name of each rasa is on screen. Cover it and guess from the face.'],
 ['wVTTimfsrgc','Karuna rasa','Janhavi Dixit, Zankar Nrutyalay','2 min','Sorrow, shown with the whole body.'],
 ['Qi8Z_L7VRT0','Raudra rasa: Hiranyakashipu and Narasimha','Tejashree Muley','4 min','Anger, told as a gat bhav.'],
 ['ByfGpL0QBvM','Adbhuta rasa','Sayali Phanse, Zankar Nrutyalay','3 min','Wonder, told as a gat bhav.']],
'passing-moods':[
 ['k0ip_VSjyOM','Sanchari: one line, many meanings','Pallavi, pallavikathak','2 min','Several gopis hear the same flute, and each reacts in her own way.']],
'single-hand':[
 ['3UKQTllBKoA','Single-hand gestures','Anushka Chandak, SIFF Young Artiste, in Hindi','7 min','Each name appears on screen. Shape your hand along with her.']],
'two-hands':[
 ['wZlEfYMNVPY','Two-hand gestures','Anushka Chandak, SIFF Young Artiste, in Hindi','6 min','Each name appears on screen as she shows it.']],
'using-hands':[
 ['LuTGYHrP1Ts','Hastaks: how Kathak moves its hands','Guru Pali Chandra, in English','4 min','See how one position flows into the next.']],
head:[
 ['oMuO18FjK3A','Shiro bheda, movements of the head','Kathak theory and practical, in Hindi','2 min','The names appear on screen in Hindi.']],
eyes:[
 ['RDKrLwA-3d0','Drishti bheda, the eight glances','Krshala Dance Theatre, Simran Godhwani','2 min','Only the eyes move. The head stays still.']],
neck:[
 ['tB0ddForRAg','Griva bheda, movements of the neck','Anushka Chandak, SIFF Young Artiste, in Hindi','6 min','Keep your shoulders as quiet as hers.']],
ashtanayika:[
 ['uSkOGSeYyVw','Vasakasajja','Ranjana Phadke, SIMA','9 min','She dresses, prepares and waits with joy.'],
 ['ROZAY1u4WYo','Virahotkanthita','Ranjana Phadke, SIMA','10 min','He is late, and she longs for him.'],
 ['lOf5Ok6EE6U','Svadhinabhartrika','Ranjana Phadke, SIMA','8 min','She is sure of his love.'],
 ['qOYJRt4HsSc','Kalahantarita','Ranjana Phadke, SIMA','9 min','After the quarrel, she is sorry.'],
 ['JgrO9JVBf34','Khandita','Ranjana Phadke, SIMA','13 min','He comes back from someone else, and she is angry.'],
 ['U2xVY6qq5ok','Vipralabdha','Ranjana Phadke, SIMA','9 min','He promised to come and did not.'],
 ['SwrwCKQwLTs','Proshitabhartrika','Ranjana Phadke, SIMA','11 min','He is far away. The title uses her other name, Proshitapatika.'],
 ['pky8s2IbQ6I','Abhisarika','Ranjana Phadke, SIMA','14 min','She goes out at night to meet him.']],
'nayika-types':[
 ['MUfDFU1B76M','Mugdha nayika','Parwati Dutta, Mahagami','6 min','The young, shy heroine, danced to a pada.']],
nayaka:[
 ['43-5isW7FKE','Nayaka bheda: kinds of hero','Dr Piyush Raj, choreography by Dr Puru Dadheech','11 min','Compare noble Rama, dhirodatta, with proud Ravana, dhiroddhata.']],
turns:[
 ['Qk22EcoYsIk','Techniques of chakkars','Guru Pali Chandra, in English','8 min','Watch the head. It leaves last and arrives first.']],
walks:[
 ['2t9fYjk7CDY','Gat nikas','Saswati Sen and Kalashram Repertory, in Hindi','6 min','Name the animal or person before the dancer tells you.'],
 ['uZI7jO66Jaw','Gat nikas and gat bhav','Prerana Deshpande','3 min','Look at the weight of each step.']]
};
for (const s of LIBRARY) for (const c of s.chapters) c.videos = VIDEOS[c.id] || [];
