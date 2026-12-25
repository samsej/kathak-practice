// The recited bols of a padhant, one line for each avartan, in Bhatkhande notation.
// A comma ends a beat, a space parts the bols inside one beat (they share one arc), and | ends a vibhag.
// 'theka' means the recording speaks the taal's own theka in that avartan. Beats left out at the end have music only.
// The key is the padhant's id in padhants.js. Every new bol needs a line in SAY, for the Roman spelling.
window.NOTATION = {
  'dhamaar-aamad': [
    'theka',
    'ता थै, ता थै, तत थै, आ थै, तत थै | थै त ऽ, थै त थै | थै थै, तत तत, ता | तत तत, ता, तत तत, ता',
    'ता थै, तत तत, ता, तत तत, ता | तत तत, ता | ता थै, तत तत, ता | तत तत, ता, तत तत, ता',
    'ता थै'
  ]
};
window.SAY = {'ता':'Ta', 'थै':'Thei', 'तत':'Tat', 'त':'Ta', 'आ':'Aa', 'ऽ':'–'};
