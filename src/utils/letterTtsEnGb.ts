import { speakBritish } from '@/utils/speech';

/** Фонетические подсказки для en-GB TTS — название буквы алфавита, не короткий гласный. */
export const LETTER_ALPHABET_NAME_EN_GB: Record<string, string> = {
  /** iOS Safari en-GB: «aey»→/ɪaɪ/; двухсложное «eh ay» ближе к британскому /eɪ/. */
  A: 'eh ay',
  B: 'bee',
  C: 'see',
  D: 'dee',
  /** Короткое «ee» часто даёт /e/; протяжка «eee» — долгое /iː/ названия буквы E. */
  E: 'eee',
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

/** Имя / аббревиатура по буквам и цифрам (Этап 8 z1, телефоны z2). */
export function spellOutLessonText(text: string): void {
  const raw = text.trim().toUpperCase();
  if (!raw) return;

  const spelled = raw
    .split('')
    .filter((ch) => /[A-Z0-9+]/.test(ch))
    .map((ch) => {
      if (ch === '+') return 'plus';
      if (/\d/.test(ch)) return ch;
      if (isSingleLatinLetter(ch)) return letterSpeakPhraseForTts(ch);
      return ch;
    })
    .join(', ');

  if (!spelled) return;
  speakBritish(spelled, { rate: 0.85 });
}