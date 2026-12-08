const MORSE_CODE = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..',
  0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-',
  5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.',
  '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-',
  '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
  '+': '.-.-.', '-': '-....-', _: '..--.-', '"': '.-..-.',
  $: '...-..-', '@': '.--.-.'
};

const REVERSE_MORSE_CODE = Object.fromEntries(
  Object.entries(MORSE_CODE).map(([character, code]) => [code, character])
);

export function textToMorse(text) {
  let unsupportedCount = 0;
  const words = text.trim().split(/\s+/).filter(Boolean);
  const translated = words.map((word) => {
    const letters = [];
    for (const character of word.toUpperCase()) {
      if (MORSE_CODE[character]) {
        letters.push(MORSE_CODE[character]);
      } else {
        unsupportedCount += 1;
      }
    }
    return letters.join(' ');
  }).filter(Boolean);

  return { output: translated.join(' / '), unsupportedCount };
}

export function morseToText(morse) {
  let invalidCount = 0;
  const words = morse.trim().split(/\s*\/\s*/);
  const translated = words.map((word) => {
    if (!word.trim()) return '';
    return word.trim().split(/\s+/).map((code) => {
      const character = REVERSE_MORSE_CODE[code];
      if (!character) {
        invalidCount += 1;
        return '�';
      }
      return character;
    }).join('');
  });

  return { output: translated.join(' '), invalidCount };
}
