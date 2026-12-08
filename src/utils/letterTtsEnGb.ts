import { speakBritish } from '@/utils/speech';

/** Фонетические подсказки для en-GB TTS — название буквы алфавита, не короткий гласный. */
export const LETTER_ALPHABET_NAME_EN_GB: Record<string, string> = {
  A: 'ay',
  B: 'bee',
  C: 'see',
  D: 'dee',
  E: 'ee',
  F: 'ef',
  G: 'jee',
  H: 'aitch',
  I: 'eye',
  J: 'jay',
  K: 'kay',
  L: 'el',
  M: 'em',
  N: 'en',
  O: 'oh',
  P: 'pee',
  Q: 'cue',
  R: 'ar',
  S: 'ess',
  T: 'tee',
  U: 'you',
  V: 'vee',
  W: 'double you',
  X: 'ex',
  Y: 'why',
  Z: 'zed',
};

export function isSingleLatinLetter(value: string): boolean {
  return /^[A-Za-z]$/.test(value.trim());
}

/** Текст для синтеза: одиночная буква → название; «B,B,C» → ay, bee, see */
export function letterSpeakPhraseForTts(raw: string): string {
  const text = raw.trim();
  if (!text) return '';

  if (text.includes(',')) {
    return text
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        if (isSingleLatinLetter(part)) {
          return LETTER_ALPHABET_NAME_EN_GB[part.toUpperCase()] ?? part;
        }
        return part;
      })
      .join(', ');
  }

  if (isSingleLatinLetter(text)) {
    return LETTER_ALPHABET_NAME_EN_GB[text.toUpperCase()] ?? text;
  }

  return text;
}

export function speakAlphabetLetterTts(speakText: string): void {
  const phrase = letterSpeakPhraseForTts(speakText);
  if (!phrase) return;
  speakBritish(phrase);
}