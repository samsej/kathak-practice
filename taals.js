// Every matra bol: [roman, devanagari, strokes]. Strokes split the matra evenly.
// D ge+na  H ge+tin  N na  I tin  U tun  G ge  K ke  T te  R re  _ rest
window.BOLS = {
  Dha:['Dha','धा','D'], Dhin:['Dhin','धिं','H'], Dhi:['Dhi','धी','H'], Din:['Din','दीं','H'],
  Na:['Na','ना','N'], Ta:['Ta','ता','N'], Tin:['Tin','तिं','I'], Ti:['Ti','ती','I'], Tu:['Tu','तू','U'],
  Ge:['Ge','गे','G'], Ka:['Ka','क','K'], Kat:['Kat','कत्','K'], S:['–','ऽ','_'],
  ti:['Ti','ति','T'], ta:['Ta','ट','T'], dhi:['Dhi','धि','H'], ga:['Ga','ग','G'],
  DhaGe:['DhaGe','धागे','DG'], TRKT:['TiRaKiTa','तिरकिट','TRKT'], KiTa:['KiTa','किट','KT'],
  TiTa:['TiTa','तिट','TT'], KaTa:['KaTa','कत','KT'], GaDi:['GaDi','गदि','GU'], GaNa:['GaNa','गन','GN'],
  TaKa:['TaKa','तक','TK'], DhiDhi:['DhiDhi','धीधी','HH'], NaDhi:['NaDhi','नाधी','NH'], DhiNa:['DhiNa','धीना','HN'],
  TiKra:['TiKra','तीक्र','IR'], TiNa:['TiNa','तिना','IN'], TuNa:['TuNa','तूना','UN'], KatTa:['KatTa','कत्ता','KN'],
  Dhet:['Dhet','धेत्','H'], Kita:['Kita','किट','KT'], Titi:['Titi','तिटि','TT'], Kata:['Kata','कत','KT'], Gadi:['Gadi','गदि','GU'], Gana:['Gana','गन','GN'],
  Tikda:['Tikda','तिकड','T_KT'], TinTin:['TinTin','तींतीं','II'], NaTrak:['NaTrak','नात्रक','N_TK'], TrakDhi:['TrakDhi','त्रकधि','TKH_'],
  DhinTa:['Dhin–Ta','धिंऽता','H__N'], SKaDhin:['–KaDhin','ऽकधिं','_KH_'], STaSKa:['–Ta–Ka','ऽताऽक','_N_K'],
  // for the rarer taals
  Nak:['Nak','नक','NK'], Tak:['Tak','तक','TK'], Trak:['Trak','त्रक','TK'], Thun:['Thun','थुं','U'], Dhum:['Dhum','धुम','GT'], Ga:['Ga','गा','G'], Ghi:['Ghi','घि','G'], Da:['Da','ड़','R'],
  dha:['Dha','ध','D'], di:['Di','दि','U'], na:['Na','न','N'], dhu:['Dhu','धु','G'], ma:['Ma','म','T'], ki:['Ki','कि','K'], Tt:['Ta','ट','T'], ka:['Ka','क','K'], tk:['Ta','त','T'],
  SDha:['–Dha','ऽधा','_D'], STa:['–Ta','ऽता','_N']
};
// marks: one per vibhag. X = sam clap, 0 = khali, palm up, a number = that clap.
// signs: for a taal whose claps and khalis also fall inside a vibhag. mark@beat, in place of marks.
// theka2: a second theka that some schools use, with the same claps.
// steps: the tatkar, one step a beat. R, L = that foot flat, Rh, Lh = its heel alone, - = hold.
// Where a taal has no steps of its own here, the feet simply take turns, and a taal of two equal halves starts its second half on the left.
const TATKAR = {
  8:'R L R Lh L R L Rh',
  12:'R L R Lh L R L Rh R L R Lh',
  16:'R L R Lh L R L Rh R L R Lh L R L Rh'
}, SYL = 'ta thei thei tat aa thei thei tat ta thei thei tat aa thei thei tat'.split(' ');
const OWN = {jhaptaal:['R L R Lh - L R L Rh -', 'ta thei thei tat – aa thei thei tat –']};
function tatkar(t, n) {
  const own = OWN[t.id]; if (own) return {steps:own[0].split(' '), syl:own[1].split(' ')};
  if (TATKAR[n]) return {steps:TATKAR[n].split(' '), syl:SYL.slice(0, n)};
  const half = n % 2 ? n : n / 2; return {steps:Array.from({length:n}, (_, i) => (i % half + Math.floor(i / half)) % 2 ? 'L' : 'R')};
}
window.TAALS = [
  {id:'teentaal', name:'Teentaal', hi:'तीनताल', marks:'X 2 0 3', theka:'Dha Dhin Dhin Dha | Dha Dhin Dhin Dha | Dha Tin Tin Ta | Ta Dhin Dhin Dha', bpm:80,
   note:'The home taal of Kathak. The bass drops out from beat 10 to 13, which is how you hear khali coming and going.'},
  {id:'jhaptaal', name:'Jhaptaal', hi:'झपताल', marks:'X 2 0 3', theka:'Dhi Na | Dhi Dhi Na | Ti Na | Dhi Dhi Na', bpm:80,
   note:'The vibhags alternate 2 and 3 beats, so the claps are not evenly spaced.'},
  {id:'ektaal', name:'Ektaal', hi:'एकताल', marks:'X 0 2 0 3 4', theka:'Dhin Dhin | DhaGe TRKT | Tu Na | Kat Ta | DhaGe TRKT | Dhin Na', bpm:70,
   note:'Two khalis, on beats 3 and 7. The last two vibhags are both claps.'},
  {id:'rupak', name:'Rupak', hi:'रूपक', marks:'0 1 2', theka:'Ti Ti Na | Dhi Na | Dhi Na', bpm:80,
   note:'The first beat is khali, not a clap: here sam and khali fall together.'},
  {id:'dhamaar', name:'Dhamaar', hi:'धमार', marks:'X 2 0 3', theka:'Ka dhi ta dhi ta | Dha S | ga ti ta | ti ta Ta S', bpm:70,
   note:'Vibhags of 5, 2, 3 and 4. Beats 7 and 14 are held in silence. Some teachers count it 5 + 5 + 4 without a separate mark on 6.'},
  {id:'dadra', name:'Dadra', hi:'दादरा', marks:'X 0', theka:'Dha Dhi Na | Dha Ti Na', bpm:110,
   note:'Light and swaying. Many Kathak schools say Tu instead of Ti on beat 5.'},
  {id:'kaharwa', name:'Kaharwa', hi:'कहरवा', marks:'X 0', theka:'Dha Ge Na Ti | Na Ka Dhi Na', bpm:140,
   note:'The everyday taal of folk and light songs, usually played quickly.'},
  {id:'chautaal', name:'Chautaal', hi:'चौताल', marks:'X 0 2 0 3 4', theka:'Dha Dha | Din Ta | KiTa Dha | Din Ta | TiTa KaTa | GaDi GaNa', bpm:70,
   note:'A pakhawaj taal with the same claps and khalis as Ektaal.'},
  {id:'deepchandi', name:'Deepchandi', hi:'दीपचंदी', marks:'X 2 0 3', theka:'Dha Dhin S | Dha Dha Tin S | Ta Tin S | Dha Dha Dhin S', bpm:100,
   note:'Every vibhag ends on a silent beat. Keep the fingers counting through it.'},
  {id:'pancham-sawari', name:'Pancham Sawari', hi:'पंचम सवारी', marks:'X 2 0 3 0 4', theka:'Dhi Na DhiNa | Kat Tikda | TinTin NaTrak | TuNa KatTa | TrakDhi NaDhi | DhiNa DhinTa SKaDhin STaSKa', bpm:60,
   note:'Fifteen beats, with claps on 1, 4, 8 and 12 and khali on 6 and 10. The theka differs between gharanas. This is the one recited in the padhants here.'},
  {id:'tilwada', name:'Tilwada', hi:'तिलवाड़ा', marks:'X 2 0 3', theka:'Dha TRKT Dhin Dhin | Dha Dha Tin Tin | Ta TRKT Dhin Dhin | Dha Dha Dhin Dhin', bpm:50,
   note:'The same 16 beats and claps as Teentaal, for slow tempo.'},
  {id:'ada-chautaal', name:'Ada Chautaal', hi:'आड़ा चौताल', marks:'X 2 0 3 0 4 0', theka:'Dhin TRKT | Dhi Na | Tu Na | Kat Ta | TRKT Dhi | Na Dhi | Dhi Na', bpm:80,
   note:'Seven pairs of beats, ending on a khali just before sam.'},
  {id:'jhoomra', name:'Jhoomra', hi:'झूमरा', marks:'X 2 0 3', theka:'Dhin SDha TRKT | Dhin Dhin DhaGe TRKT | Tin STa TRKT | Dhin Dhin DhaGe TRKT', bpm:50,
   note:'Built 3 + 4 + 3 + 4 like Deepchandi, and played slowly.'},
  {id:'sooltaal', name:'Sooltaal', hi:'सूलताल', marks:'X 0 2 3 0', theka:'Dha Dha | Din Ta | KiTa Dha | KiTa TaKa | GaDi GaNa', bpm:110,
   note:'A fast pakhawaj taal. The two khalis are on beats 3 and 9.'},
  {id:'tivra', name:'Tivra', hi:'तीव्रा', marks:'X 2 3', theka:'Dha Din Ta | TiTa KaTa | GaDi GaNa', bpm:100,
   note:'Seven beats like Rupak, but it starts with a clap and has no khali.'},
  {id:'raas', name:'Raas Taal', hi:'रास ताल', signs:'X@1 0@3 2@5 3@7 0@9 4@11', theka:'Dha Dhin Ta Kita | Dha Dhin Ta | Dhet Ta | Titi Kata Gadi Gana', theka2:'Dha Dhin Ta Kita | Dha Dhin Ta | Dha Ta | Titi Kata Gadi Gana', bpm:80,
   note:'Thirteen beats, with claps on 1, 5, 7 and 11 and khali on 3 and 9. The claps do not all fall where a group begins, so follow the marks and not only the groups. Beat 8 is Dhet in one theka and Dha in the other. Schools mark this taal in different ways.'},
  {id:'gajjhampa', name:'Gaj-jhampa', hi:'गजझंपा', marks:'X 2 0 3', theka:'Dha Dhin Nak Tak | Dha Dhin Nak Tak | Tin Nak Tak | TiTa Kata Gadi Gana', bpm:80,
   note:'Fifteen beats in groups of 4, 4, 3 and 4. The khali is on beat 9, and its group is the short one. Some books count 4, 4, 4 and 3.'},
  {id:'choti-sawari', name:'Choti Sawari', hi:'छोटी सवारी', marks:'X 2 3 4', theka:'Dha S dha di | ga na dhu ma | ki Tt tk ka | Dhi Na Ta', bpm:80,
   note:'Fifteen beats in groups of 4, 4, 4 and 3, with a clap on each group. An examination paper of 2025 counts a khali in this taal, and the theka differs from book to book, so check both with your teacher.'},
  {id:'shikhar', name:'Shikhar', hi:'शिखर', marks:'X 0 2 3', theka:'Dha Trak Dhin Nak Thun Ga | Dhin Nak Dhum KiTa Tak Dhet | Dha TiTa | Kata Gadi Gana', bpm:80,
   note:'Seventeen beats in groups of 6, 6, 2 and 3. The claps fall on 1, 13 and 15, and the khali on 7. Some books group the same bols as 4, 4, 3, 2 and 4 without a khali.'},
  {id:'matta', name:'Matta', hi:'मत्त', marks:'X 0 2 3 0 4 5 6 0', theka:'Dha S | Ghi Da | Na Ka | Ghi Da | Na Ka | ti ta | Ka Ta | ga di | ga na', bpm:100,
   note:'Eighteen beats in nine pairs, with six claps and the khalis on 3, 9 and 17. It comes from the pakhawaj, and some play it in nine beats.'}
].map(t => {
  const build = theka => {
    const vib = theka.split('|').map(v => v.trim().split(/\s+/)), marks = (t.signs || t.marks).split(' ').map(m => m.split('@')[0]);
    const starts = t.signs ? t.signs.split(' ').map(m => m.split('@')[1] - 1) : vib.map((v, i) => vib.slice(0, i).flat().length);
    const beats = vib.flatMap((v, vi) => v.map(k => ({key:k, bol:BOLS[k], v:vi})));
    // j counts from the last clap or khali, which is where the finger count starts again
    beats.forEach((b, i) => { const s = starts.findLastIndex(x => x <= i); b.j = i - starts[s]; b.mark = marks[s]; });
    return {...t, vib, marks, beats, n:beats.length, ...tatkar(t, beats.length)};
  };
  const taal = build(t.theka); if (t.theka2) taal.other = build(t.theka2);
  return taal;
});
