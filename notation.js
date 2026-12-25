// The recited bols of a padhant, one line for each avartan, in Bhatkhande notation.
// A comma ends a beat, a space parts the bols inside one beat (they share one arc), and | ends a vibhag.
// 'theka' means the recording speaks the taal's own theka in that avartan. Beats left out at the end have music only.
// A name and a colon at the start of a line, such as 'Dugun: ', becomes the heading of that avartan.
// The key is the padhant's id in padhants.js. Every new bol needs a line in SAY, for the Roman spelling.
window.NOTATION = {
  'dhamaar-aamad': [
    'theka',
    'ता थै, ता थै, तत थै, आ थै, तत थै | थै त ऽ, थै त थै | थै थै, तत तत, ता | तत तत, ता, तत तत, ता',
    'ता थै, तत तत, ता, तत तत, ता | तत तत, ता | ता थै, तत तत, ता | तत तत, ता, तत तत, ता',
    'ता थै'
  ],
  'dhamaar-ekgun-dugun-tihaai': [
    'Ekgun: कत, धि, ट, धि, ट | धा, ऽ | ग, ति, ट | ति, ट, ता, ऽ',
    'Ekgun: कत, धि, ट, धि, ट | धा, ऽ | ग, ति, ट | ति, ट, ता, ऽ',
    'Dugun: काधि, टाधि, टधा, ऽग, तिट | तिट, ताऽ | काधि, टाधि, टधा | ऽग, तिट, तिट, ताऽ',
    'Dugun: काधि, टाधि, टधा, ऽग, तिट | तिट, ताऽ | काधि, टाधि, टधा | ऽग, तिट, तिट, ताऽ',
    'Tihaai: काधि, टाधि, टधा, ऽग, तिट | तिट, ताऽ | धाऽ, नधा, ऽन | धा, धाऽ, नधा, ऽन',
    'Tihaai: धा, धाऽ, नधा, ऽन, धा | काधि, टाधि | टधा, ऽग, तिट | तिट, ताऽ, धाऽ, नधा',
    'Tihaai: ऽन, धा, धाऽ, नधा, ऽन | धा, धाऽ | नधा, ऽन, धा | काधि, टाधि, टधा, ऽग',
    'Tihaai: तिट, तिट, ताऽ, धाऽ, नधा | ऽन, धा | धाऽ, नधा, ऽन | धा, धाऽ, नधा, ऽन',
    'धा'
  ],
  'dhamaar-sada-toda-1': [
    'theka',
    'त थै त, थै थै, ता थै, त त थै, त थै त | थै थै, आ थै | त त थै, थै त थै, ऽ त थै | थै थै, तत तत, ता ऽऽ त, ऽत ता',
    'तऽत ता, ऽत ऽत, ता, तत तत, ता ऽ त | ऽत ता, तऽत ता | तऽत, ता, तत तत | ता ऽऽ त, ऽत ता, तऽत ता, तऽत',
    'ता'
  ],
  'dhamaar-sada-toda-2': [
    'theka',
    'तत् तत्, थै, तिगदादिगदिग, थै, तत् तत् | थै, तिगदादिगदिग | थै, ता, थई | तत, थई, आ, थई',
    'तत, थै, थै, ता थै, ऽ ता | थै, थै | थै, तत, तत | ता, ऽ थै, ऽ, थै ऽ',
    'ऽ थै, तत तत, ता, ऽ थै, ऽ | थै ऽ, ऽ थै | तत तत, ता थै, ऽ थै | ऽ थै, ऽ थै, ऽ थै, तत तत',
    'ता'
  ]
};
window.SAY = {
  'ता':'Ta', 'थै':'Thei', 'तत':'Tat', 'त':'Ta', 'आ':'Aa', 'ऽ':'–',
  'कत':'Kat', 'धि':'Dhi', 'ट':'Ta', 'धा':'Dha', 'ग':'Ga', 'ति':'Ti',
  'काधि':'KaDhi', 'टाधि':'TaDhi', 'टधा':'TaDha', 'ऽग':'–Ga', 'तिट':'TiTa', 'ताऽ':'Ta–', 'धाऽ':'Dha–', 'नधा':'NaDha', 'ऽन':'–Na',
  'ऽऽ':'––', 'ऽत':'–Ta', 'तऽत':'Ta–Ta',
  'तत्':'Tat', 'थई':'Thei', 'तिगदादिगदिग':'Tigda Digdig'
};
