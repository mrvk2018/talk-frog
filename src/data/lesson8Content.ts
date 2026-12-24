import type { WordOrderTask } from '@/components/lesson4/Lesson4WordOrderBuild';
import { normalizePhrase } from '@/utils/levenshtein';
import { validateIamAgeAnswer } from '@/utils/englishNumberWords';

export type Lesson8Phrase = {
  id: string;
  english: string;
  ipa: string;
  russian: string;
  speak?: string;
};

export const L8_INTRO_RU =
  'Во 2 уроке мы разобрали с вами цифры, теперь самое время применить их в разговоре!';

export const LESSON8_PHRASES: Lesson8Phrase[] = [
  {
    id: 'how_old_you',
    english: 'How old are you?',
    ipa: '/haʊ əʊld ɑː juː/',
    russian: 'Сколько вам лет? / Сколько тебе лет?',
    speak: 'How old are you?',
  },
  {
    id: 'how_old_she',
    english: 'How old is she?',
    ipa: '/haʊ əʊld ɪz ʃiː/',
    russian: 'Сколько ей лет?',
    speak: 'How old is she?',
  },
  {
    id: 'how_old_he',
    english: 'How old is he?',
    ipa: '/haʊ əʊld ɪz hiː/',
    russian: 'Сколько ему лет?',
    speak: 'How old is he?',
  },
  {
    id: 'how_old_it',
    english: 'How old is it?',
    ipa: '/haʊ əʊld ɪz ɪt/',
    russian: 'Сколько этому лет? (Вопрос про животное / предмет)',
    speak: 'How old is it?',
  },
  {
    id: 'how_old_they',
    english: 'How old are they?',
    ipa: '/haʊ əʊld ɑː ðeɪ/',
    russian: 'Сколько им лет?',
    speak: 'How old are they?',
  },
  { id: 'i_am', english: 'I am…', ipa: '/aɪ æm/', russian: 'Мне…', speak: 'I am' },
  { id: 'she_is', english: 'She is…', ipa: '/ʃiː ɪz/', russian: 'Ей…', speak: 'She is' },
  { id: 'he_is', english: 'He is…', ipa: '/hiː ɪz/', russian: 'Ему…', speak: 'He is' },
  {
    id: 'it_is',
    english: 'It is…',
    ipa: '/ɪt ɪz/',
    russian: 'Этому… (про животное или предмет)',
    speak: 'It is',
  },
  { id: 'they_are', english: 'They are…', ipa: '/ðeɪ ɑː/', russian: 'Им…', speak: 'They are' },
];

export const L8_RULE_NUMBERS_COMPOUND =
  'В английском, как и в русском, чтобы сказать, например, 25, нужно сначала сказать “двадцать” (twenty), а потом “пять” (five). Так будет работать со всеми двузначными числами, кроме 10–19 — для них отдельные обозначения, которые вы можете повторить в уроке 2.';

export const L8_RULE_I_AM_1 =
  'Помните, как на вопрос What’s your name? и How are you? мы начинали отвечать фразой “I am”? Так и здесь: если вас спрашивают “How old are you?”, мы начинаем свой ответ с “I am…”.';

export const L8_RULE_I_AM_2 = 'И здесь вновь можно I am сократить до I’m!';

export const L8_RULE_HOW_OLD_VARIANTS =
  'В уроке 5 мы с вами проходили местоимения. И вот они вновь к нам возвращаются! Если вы хотите спросить у своего собеседника, сколько лет, например, его жене / брату / собаке / детям, то необходимо использовать другие вопросы. Обратите внимание, что начало How old остаётся неизменным. Меняются только два слова после него.';

export const L8_RULE_PRONOUN_ANSWERS =
  'В предыдущем блоке мы посмотрели, как спросить у собеседника про возраст других людей. А если вдруг вам ваш собеседник задаст такой вопрос, то отвечать мы будем, используя знакомые нам уже местоимения. Обратите внимание, что после каждого местоимения идёт небольшое слово-помощник is / are.';

export const L8_WORD_ORDER_HOW: WordOrderTask = {
  promptRu: 'Составьте вопрос из слов по порядку',
  words: ['How', 'old', 'are', 'you?'],
  canonical: 'How old are you?',
};

export const L8_NUMBER_RECAP_SECTIONS: { titleRu: string; items: { word: string; ipa?: string }[] }[] = [
  {
    titleRu: '0–9',
    items: [
      { word: 'zero' },
      { word: 'one' },
      { word: 'two' },
      { word: 'three' },
      { word: 'four' },
      { word: 'five' },
      { word: 'six' },
      { word: 'seven' },
      { word: 'eight' },
      { word: 'nine' },
    ],
  },
  {
    titleRu: '10–19',
    items: [
      { word: 'ten' },
      { word: 'eleven' },
      { word: 'twelve' },
      { word: 'thirteen' },
      { word: 'fourteen' },
      { word: 'fifteen' },
      { word: 'sixteen' },
      { word: 'seventeen' },
      { word: 'eighteen' },
      { word: 'nineteen' },
    ],
  },
  {
    titleRu: 'Десятки',
    items: [
      { word: 'twenty' },
      { word: 'thirty' },
      { word: 'forty' },
      { word: 'fifty' },
      { word: 'sixty' },
      { word: 'seventy' },
      { word: 'eighty' },
      { word: 'ninety' },
    ],
  },
];

export const L8_DIGIT_MATCH_ROUND_1: { id: string; digit: string; word: string }[] = [
  { id: 'p1', digit: '3', word: 'three' },
  { id: 'p2', digit: '7', word: 'seven' },
  { id: 'p3', digit: '15', word: 'fifteen' },
  { id: 'p4', digit: '20', word: 'twenty' },
  { id: 'p5', digit: '40', word: 'forty' },
  { id: 'p6', digit: '9', word: 'nine' },
];

export const L8_DIGIT_MATCH_ROUND_2: { id: string; digit: string; word: string }[] = [
  { id: 'p7', digit: '12', word: 'twelve' },
  { id: 'p8', digit: '50', word: 'fifty' },
  { id: 'p9', digit: '6', word: 'six' },
  { id: 'p10', digit: '18', word: 'eighteen' },
  { id: 'p11', digit: '80', word: 'eighty' },
  { id: 'p12', digit: '11', word: 'eleven' },
];

export const L8_COMPOUND_EXAMPLES = [
  { digits: '25', speak: 'twenty five' },
  { digits: '36', speak: 'thirty six' },
  { digits: '52', speak: 'fifty two' },
];

export const L8_AUDIO_DIGIT_QUIZ: {
  id: string;
  speak: string;
  options: string[];
  correct: string;
}[] = [
  { id: 'q1', speak: 'thirty six', options: ['63', '13', '36'], correct: '36' },
  { id: 'q2', speak: 'fifty two', options: ['52', '25', '15'], correct: '52' },
  { id: 'q3', speak: 'sixteen', options: ['16', '60', '61'], correct: '16' },
  { id: 'q4', speak: 'forty eight', options: ['84', '48', '14'], correct: '48' },
  { id: 'q5', speak: 'seventy four', options: ['47', '17', '74'], correct: '74' },
  { id: 'q6', speak: 'nineteen', options: ['90', '91', '19'], correct: '19' },
];

export const L8_I_AM_AGE_RU: { id: string; ru: string; age: number }[] = [
  { id: 'a15', ru: 'Мне 15', age: 15 },
  { id: 'a25', ru: 'Мне 25', age: 25 },
  { id: 'a30', ru: 'Мне 30', age: 30 },
  { id: 'a42', ru: 'Мне 42', age: 42 },
  { id: 'a18', ru: 'Мне 18', age: 18 },
];

export const L8_QUESTION_MATCH: { id: string; ru: string; en: string }[] = [
  { id: 'qm1', ru: 'Сколько ей лет?', en: 'How old is she?' },
  { id: 'qm2', ru: 'Сколько ему лет?', en: 'How old is he?' },
  {
    id: 'qm3',
    ru: 'Сколько этому лет? (Вопрос про животное / предмет)',
    en: 'How old is it?',
  },
  { id: 'qm4', ru: 'Сколько им лет?', en: 'How old are they?' },
];

export type HowOldChoice =
  | 'How old is she?'
  | 'How old is he?'
  | 'How old is it?'
  | 'How old are they?';

export const L8_SITUATION_QUESTIONS: {
  id: string;
  contextRu: string;
  correct: HowOldChoice;
  noteRu?: string;
}[] = [
  {
    id: 'sq1',
    contextRu:
      'Ваш собеседник показывает вам фотографию своей жены. Вы хотите узнать, сколько ей лет.',
    correct: 'How old is she?',
  },
  {
    id: 'sq2',
    contextRu: 'Ваш собеседник рассказывает вам про своего брата. Вы хотите узнать, сколько ему лет.',
    correct: 'How old is he?',
  },
  {
    id: 'sq3',
    contextRu: 'Ваш собеседник показывает вам фотографию своей собаки. Вы хотите узнать, сколько собаке лет.',
    correct: 'How old is it?',
    noteRu: 'Все животные в английском языке — это “it”.',
  },
  {
    id: 'sq4',
    contextRu:
      'Ваш собеседник работает учителем и показывает фотографию своего класса. Вы хотите узнать, сколько лет детям.',
    correct: 'How old are they?',
  },
];

export const L8_RESPONSE_MATCH: { id: string; ru: string; en: string }[] = [
  { id: 'rm1', ru: 'Ей…', en: 'She is…' },
  { id: 'rm2', ru: 'Ему…', en: 'He is…' },
  { id: 'rm3', ru: 'Этому… (про животное или предмет)', en: 'It is…' },
  { id: 'rm4', ru: 'Им…', en: 'They are…' },
];

export const L8_SITUATION_ANSWERS: {
  id: string;
  contextRu: string;
  choices: string[];
  correct: string;
  noteRu?: string;
}[] = [
  {
    id: 'sa1',
    contextRu:
      'Вы показываете собеседнику фотографию своей жены, и он спрашивает, сколько ей лет. Как вы ответите, если жене 35?',
    choices: ['She is 35', 'He is 35', 'It is 35', 'They are 35'],
    correct: 'She is 35',
  },
  {
    id: 'sa2',
    contextRu:
      'Вы рассказываете собеседнику о своём брате, и он спрашивает, сколько ему лет. Как вы ответите, если брату 41?',
    choices: ['She is 41', 'He is 41', 'It is 41', 'They are 41'],
    correct: 'He is 41',
  },
  {
    id: 'sa3',
    contextRu:
      'Вы показываете собеседнику фото своего кота, и он спрашивает, сколько ему лет. Как вы ответите, если коту 8 лет?',
    choices: ['She is 8', 'He is 8', 'It is 8', 'They are 8'],
    correct: 'It is 8',
    noteRu: 'Все животные в английском языке — это “it”.',
  },
  {
    id: 'sa4',
    contextRu:
      'Вы рассказываете собеседнику, что работаете с одним классом детей в школе, и он спрашивает, сколько им лет. Как вы ответите, если всем детям по 14 лет?',
    choices: ['She is 14', 'He is 14', 'It is 14', 'They are 14'],
    correct: 'They are 14',
  },
];

export const L8_FINAL_MATCH_1: { id: string; ru: string; en: string }[] = [
  { id: 'f1', ru: 'Сколько ей лет?', en: 'How old is she?' },
  { id: 'f2', ru: 'Сколько ему лет?', en: 'How old is he?' },
  { id: 'f3', ru: 'Сколько этому лет? (Вопрос про животное / предмет)', en: 'How old is it?' },
  { id: 'f4', ru: 'Сколько им лет?', en: 'How old are they?' },
  { id: 'f5', ru: 'Сколько вам лет? / Сколько тебе лет?', en: 'How old are you?' },
];

export const L8_FINAL_MATCH_2: { id: string; ru: string; en: string }[] = [
  { id: 'f6', ru: 'Мне…', en: 'I am…' },
  { id: 'f7', ru: 'Ей…', en: 'She is…' },
  { id: 'f8', ru: 'Ему…', en: 'He is…' },
  { id: 'f9', ru: 'Этому… (про животное или предмет)', en: 'It is…' },
  { id: 'f10', ru: 'Им…', en: 'They are…' },
];

export function lesson8AcceptQuestion(spoken: string, expected = 'How old are you?'): boolean {
  return normalizePhrase(spoken) === normalizePhrase(expected);
}

/** Итог 6.3 — повтор урока 7: «Как дела?» → How are you (без учёта регистра и «?»). */
export const L8_FINAL_LESSON7_PROMPT_RU = 'Как дела?';

export function lesson8AcceptHowAreYou(spoken: string): boolean {
  const n = normalizePhrase(spoken.replace(/\?/g, ''));
  return n === 'how are you';
}

/** Одна контрольная ситуация из блока 4 (итог 6.4). */
export const L8_FINAL_TEST_HOW_OLD_QUESTION = L8_SITUATION_QUESTIONS[0];

/** Одна контрольная ситуация из блока 5 — выбор начала ответа (итог 6.4). */
export const L8_FINAL_TEST_PRONOUN_STARTER = {
  id: 'final_pronoun',
  contextRu: L8_SITUATION_ANSWERS[0].contextRu,
  choices: ['She is…', 'He is…', 'It is…', 'They are…'],
  correct: 'She is…',
};

export function lesson8AcceptIamAge(text: string, age: number, threshold = 70): boolean {
  return validateIamAgeAnswer(text, age, threshold);
}