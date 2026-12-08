import type { LessonCardsStructuredContent } from '@/types/lessonStructured';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const LETTER_IPA: Record<string, string> = {
  A: '/eɪ/', B: '/biː/', C: '/siː/', D: '/diː/', E: '/iː/', F: '/ef/', G: '/dʒiː/', H: '/eɪtʃ/',
  I: '/aɪ/', J: '/dʒeɪ/', K: '/keɪ/', L: '/el/', M: '/em/', N: '/en/', O: '/əʊ/', P: '/piː/',
  Q: '/kjuː/', R: '/ɑː/', S: '/es/', T: '/tiː/', U: '/juː/', V: '/viː/', W: '/ˈdʌb.əl.juː/',
  X: '/eks/', Y: '/waɪ/', Z: '/zed/',
};

const LETTER_HINT_RU: Record<string, string> = {
  A: 'Название буквы — как английское «эй», долгий дифтонг /eɪ/.',
  B: 'Звучит как /biː/ — с долгим русским звуком «и» в конце, без русского «э».',
  C: 'Как /siː/ — «си» с долгим «и», чётко и коротко.',
  D: 'Как /diː/ — «ди» с долгим «и».',
  E: 'Как /iː/ — протяжный звук «и», не короткое «э».',
  F: 'Как /ef/ — короткий слог «эф».',
  G: 'Как /dʒiː/ — «джи» с долгим «и».',
  H: 'Как /eɪtʃ/ — «эйч», обратите внимание на «эй» в начале.',
  I: 'Как /aɪ/ — дифтонг «ай», не короткое «и».',
  J: 'Как /dʒeɪ/ — «джей».',
  K: 'Как /keɪ/ — «кей».',
  L: 'Как /el/ — «эл».',
  M: 'Как /em/ — «эм».',
  N: 'Как /en/ — «эн».',
  O: 'Как /əʊ/ — округлённое британское «оу».',
  P: 'Как /piː/ — «пи» с долгим «и».',
  Q: 'Как /kjuː/ — «кью».',
  R: 'Как /ɑː/ — открытое «а» (британское «ар»).',
  S: 'Как /es/ — «эс».',
  T: 'Как /tiː/ — «ти» с долгим «и».',
  U: 'Как /juː/ — «ью», не «у» и не «ва».',
  V: 'Как /viː/ — «ви».',
  W: 'Как /ˈdʌb.əl.juː/ — «дабл-ью».',
  X: 'Как /eks/ — «экс».',
  Y: 'Как /waɪ/ — «уай».',
  Z: 'Как /zed/ — британское «зед» (не «зи»).',
};

const ABBREVS = [
  { id: 'bbc', english: 'BBC', speakKey: 'B,B,C', ipa: 'B — B — C', translationRu: 'Би-би-си — телеканал' },
  { id: 'atm', english: 'ATM', speakKey: 'A,T,M', ipa: 'A — T — M', translationRu: 'Эй-ти-эм — банкомат' },
  { id: 'usa', english: 'USA', speakKey: 'U,S,A', ipa: 'U — S — A', translationRu: 'Ю-эс-эй — США' },
  { id: 'uk', english: 'UK', speakKey: 'U,K', ipa: 'U — K', translationRu: 'Ю-кей — Великобритания' },
  { id: 'vip', english: 'VIP', speakKey: 'V,I,P', ipa: 'V — I — P', translationRu: 'Ви-ай-пи — особо важная персона' },
  { id: 'dj', english: 'DJ', speakKey: 'D,J', ipa: 'D — J', translationRu: 'Ди-джей' },
] as const;

export const DEFAULT_LESSON1_CONTENT: LessonCardsStructuredContent = {
  lessonId: 'z1',
  version: 1,
  phrases: [
    ...LETTERS.map((upper) => ({
      id: upper,
      english: upper,
      ipa: LETTER_IPA[upper] ?? '',
      translationRu: LETTER_HINT_RU[upper] ?? '',
    })),
    ...ABBREVS.map((a) => ({
      id: a.id,
      english: a.english,
      ipa: a.ipa,
      translationRu: a.translationRu,
    })),
  ],
  teacherRules: [
    {
      id: 'abbr',
      title: 'Teacher Rule',
      bodyRu:
        'В английском логотипы и аббревиатуры читаются по буквам алфавита — не как одно слово.',
    },
  ],
};

/** Ключ для сопоставления карточки с шагом урока (буква или speakText аббревиатуры). */
export function lesson1PhraseMatchKey(phraseId: string, english: string): string {
  if (english.length === 1 && /[A-Z]/i.test(english)) return english.toUpperCase();
  const abbr = ABBREVS.find((a) => a.id === phraseId);
  return abbr?.speakKey ?? english;
}