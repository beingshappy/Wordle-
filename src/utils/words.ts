const WORDS_5 = [
  'react', 'vites', 'build', 'clone', 'games', 'words', 'guess', 'board', 'tiles',
  'crane', 'slate', 'audio', 'opens', 'stare', 'learn', 'swift', 'table', 'bring',
  'cloud', 'earth', 'green', 'house', 'light', 'music', 'night', 'ocean', 'peace',
  'quiet', 'river', 'storm', 'tiger', 'under', 'voice', 'water', 'world', 'youth',
  'zebra', 'about', 'black', 'chair', 'dance', 'early', 'fight', 'glass', 'heart',
  'image', 'judge', 'knife', 'laugh', 'money', 'never', 'order', 'paper', 'queen',
  'radio', 'smile', 'think', 'urban', 'value', 'write', 'young', 'angel', 'bread',
  'candy', 'dream', 'eagle', 'faith', 'grace', 'happy', 'input', 'jewel', 'magic'
];

const WORDS_6 = [
  'change', 'chrome', 'coding', 'decode', 'format', 'module', 'router', 'screen',
  'server', 'socket', 'syntax', 'system', 'toggle', 'unique', 'update', 'branch',
  'autumn', 'basket', 'butter', 'castle', 'corner', 'couple', 'danger', 'desert',
  'dragon', 'engine', 'flower', 'forest', 'frozen', 'garden', 'gentle', 'global',
  'golden', 'harbor', 'helmet', 'hungry', 'island', 'jungle', 'kettle', 'legend',
  'marble', 'master', 'mental', 'mirror', 'modern', 'mother', 'native', 'normal'
];

const WORDS_7 = [
  'amazing', 'backend', 'backend', 'builder', 'capture', 'chapter', 'circuit',
  'classic', 'climate', 'comfort', 'command', 'compare', 'compile', 'complex',
  'concept', 'connect', 'context', 'control', 'correct', 'counter', 'country',
  'culture', 'current', 'default', 'deliver', 'desktop', 'develop', 'digital',
  'display', 'dynamic', 'element', 'evening', 'explore', 'feature', 'finance'
];

export function getWordList(length: number): string[] {
  switch (length) {
    case 5:
      return WORDS_5;
    case 6:
      return WORDS_6;
    case 7:
      return WORDS_7;
    default:
      return WORDS_5;
  }
}

export function getDailyWord(length: number): string {
  const words = getWordList(length);
  const today = new Date();
  const start = new Date('2024-01-01');
  const daysSinceStart = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const index = daysSinceStart % words.length;
  return words[index].toUpperCase();
}

export function isValidWord(word: string, length: number): boolean {
  const words = getWordList(length);
  return words.includes(word.toLowerCase());
}
