// Recordings that can lead a taal. Each mp3 holds a short sync pulse, then the music with sam exactly 1 second later.
// bpm: the speed it was recorded at, exactly. cycles: how many cycles it lasts; the voice lands on the first beat of the last one.
// music: beats that have sound, when the recording stops before its last cycle is over.
// double: from this cycle on (counting from 0) the taal is counted twice as fast, so each of those cycles takes half the time.
// take: raise it when an mp3 is replaced under the same name, or devices that have kept the old one go on playing it.
// built: the recitation was put together from written notation, out of the same voice's other recordings. part: its end is still missing, so it has no landing.
// VOICES: every recording can be heard in each of these. music: the recitation with its music. only: the voice alone. <id> is the padhant's id.
// (id stands second: sw.js takes every line that opens with an id for a recording.) The first is what everyone hears until they choose. Original is the reciter; any other is made by computer from that recitation, at the same instants, so tempo, cycles and notation hold for all.
window.VOICES = [
  {name:'Young woman', id:'young-woman', music:'padhants/young-woman/<id>.mp3', only:'padhants/young-woman/<id>--voice.mp3'},
  {name:'Original', id:'', music:'padhants/<id>.mp3', only:'padhants/original/<id>--voice.mp3'}
];
window.PADHANTS = {teentaal: [
  {id:'teentaal-chalan-01', name:'Chalan 01', bpm:100, cycles:16},
  {id:'teentaal-chalan-02', name:'Chalan 02', bpm:80, cycles:13, built:1, take:2}
], raas: [
  {id:'aamad', name:'Aamad', bpm:85, cycles:4, music:43},
  {id:'chakradaar-toda', name:'Chakradaar Toda', bpm:95, cycles:6},
  {id:'gintii', name:'Gintii', bpm:95, cycles:4},
  {id:'kavitta', name:'Kavitta', bpm:110, cycles:7},
  {id:'paran', name:'Paran', bpm:95, cycles:6},
  {id:'sada-toda', name:'Sada Toda', bpm:95, cycles:4},
  {id:'tatkaar', name:'Tatkaar', bpm:75, cycles:12},
  {id:'thaat', name:'Thaat', bpm:75, cycles:8}
], dhamaar: [
  {id:'dhamaar-aamad', name:'Aamad', bpm:85, cycles:4},
  {id:'dhamaar-ekgun-dugun-tihaai', name:'Ekgun Dugun Tihaai', bpm:80, cycles:9, music:117},
  {id:'dhamaar-kavitta', name:'Kavitta', bpm:105, cycles:7},
  {id:'dhamaar-paran', name:'Paran', bpm:105, cycles:6},
  {id:'dhamaar-sada-toda-1', name:'Sada Toda 1', bpm:95, cycles:4},
  {id:'dhamaar-sada-toda-2', name:'Sada Toda 2', bpm:95, cycles:5},
  {id:'dhamaar-thaat', name:'Thaat', bpm:85, cycles:7}
], 'pancham-sawari': [
  {id:'pancham-sawari-aamad', name:'Aamad', bpm:80, cycles:4},
  {id:'pancham-sawari-chakradaar-toda', name:'Chakradaar Toda', bpm:90, cycles:5},
  {id:'pancham-sawari-kavitta', name:'Kavitta', bpm:100, cycles:4},
  {id:'pancham-sawari-paran', name:'Paran', bpm:100, cycles:4},
  {id:'pancham-sawari-sada-toda', name:'Sada Toda', bpm:85, cycles:4},
  {id:'pancham-sawari-thaat', name:'Thaat', bpm:75, cycles:7},
  {id:'pancham-sawari-tatkaar', name:'Tatkaar and Tihaai', bpm:55, cycles:11, double:4}
], ektaal: [
  {id:'ektaal-aamad', name:'Aamad', bpm:90, cycles:4},
  {id:'ektaal-chakradaar-paran', name:'Chakradaar Paran', bpm:110, cycles:6},
  {id:'ektaal-chakradaar-toda', name:'Chakradaar Toda', bpm:85, cycles:6},
  {id:'ektaal-gintii-tihaai', name:'Gintii Tihaai', bpm:90, cycles:5},
  {id:'ektaal-kavitta', name:'Kavitta', bpm:120, cycles:7},
  {id:'ektaal-ladi', name:'Ladi', bpm:85, cycles:5},
  {id:'ektaal-paranjudi-aamad', name:'Paranjudi Aamad', bpm:65, cycles:5},
  {id:'ektaal-sada-paran', name:'Sada Paran', bpm:90, cycles:4},
  {id:'ektaal-sada-toda', name:'Sada Toda', bpm:90, cycles:5},
  {id:'ektaal-thaat', name:'Thaat', bpm:60, cycles:9}
], jhaptaal: [
  {id:'jhaptaal-chalan-01', name:'Chalan 01', bpm:80, cycles:18},
  {id:'jhaptaal-chalan-02', name:'Chalan 02', bpm:80, cycles:23, built:1, take:2}
]};
