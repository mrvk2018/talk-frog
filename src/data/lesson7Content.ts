import { calculatePronunciationScore, normalizePhrase } from '@/utils/levenshtein';
import type { LessonMasteryLevel } from '@/types/lesson';
import type { WordOrderTask } from '@/components/lesson4/Lesson4WordOrderBuild';

export type Lesson7Phrase = {
  id: string;
  english: string;
  ipa: string;
  russian: string;
  speak?: string;
};

export const L7_INTRO_RU =
  'Вы уже знаете, как поздороваться с человеком, спросить его имя и даже представиться в ответ, пришло время узнать, как дальше поддержать разговор.';

export const LESSON7_PHRASES: Lesson7Phrase[] = [
  { id: 'how_are_you', english: 'How are you?', ipa: '/haʊ ɑː juː/', russian: 'Как ты? / Как дела?', speak: 'How are you?' },
  { id: 'and_you', english: 'And you?', ipa: '/ænd juː/', russian: 'А ты? / А у тебя?', speak: 'And you?' },
  { id: 'i_am_ok', english: 'I am OK', ipa: '/aɪ æm ˌəʊˈkeɪ/', russian: 'Я в порядке', speak: 'I am OK' },
  { id: 'i_am_fine', english: 'I am fine', ipa: '/aɪ æm faɪn/', russian: 'У меня всё нормально', speak: 'I am fine' },
  { id: 'i_am_great', english: 'I am great', ipa: '/aɪ æm ɡreɪt/', russian: 'У меня всё замечательно', speak: 'I am great' },
  { id: 'i_am_tired', english: 'I am tired', ipa: '/aɪ æm ˈtaɪəd/', russian: 'Я устал', speak: 'I am tired' },
];

export const L7_RULE_HOW =
  'У вопроса “Как дела?” тоже есть множество вариаций в английском, но How are you? является самым популярным и часто используемым. Его можно задать как и другу, так и малознакомому человеку, поскольку you — это и “ты”, и “вы”, о чём вы знаете из предыдущих уроков.';

export const L7_RULE_RESPONSES =
  'Когда вы говорите, как у вас дела, вы начинаете с фразы “I am”, которая вам уже знакома из урока 4. После этой фразы можно ставить любое слово, описывающее ваше настроение и состояние. Остановимся пока на 4 словах: OK, fine, great, tired.';

export const L7_RULE_IM_CONTRACTION =
  'В этих фразах I am тоже можно сократить до I’m, тогда получится: I’m OK, I’m fine, I’m great, I’m tired.';

export const L7_RULE_AND_YOU =
  'Обычно мы благодарим человека за то, что он интересуется, как у вас дела. Особенно, если дела у вас в порядке или хорошо. Можно использовать уже знакомое вам из урока 6 “Thank you”. Если вы ответили “I am tired”, то “thank you” после такого ответа лучше не говорить. Также после ответа можно задать встречный вопрос: либо полную форму “How are you?”, либо просто “And you?”.';

export const L7_WORD_ORDER_HOW: WordOrderTask = {
  promptRu: 'Составьте вопрос из слов по порядку',
  words: ['How', 'are', 'you'],
  fixedEnd: '?',
  canonical: 'How are you?',
};

export const L7_LETTER_MOODS = [
  { promptRu: 'Соберите слово из букв', target: 'OK' },
  { promptRu: 'Соберите слово из букв', target: 'fine' },
  { promptRu: 'Соберите слово из букв', target: 'great' },
  { promptRu: 'Соберите слово из букв', target: 'tired' },
];

export const L7_EMOJI_PAIRS = [
  { id: 'ok', en: 'I am OK', emoji: '👌', label: 'в порядке' },
  { id: 'fine', en: 'I am fine', emoji: '🙂', label: 'нормально' },
  { id: 'great', en: 'I am great', emoji: '🤩', label: 'замечательно' },
  { id: 'tired', en: 'I am tired', emoji: '🫩', label: 'устал' },
];

export const L7_AUDIO_PHRASES = ['I am OK', 'I am fine', 'I am great', 'I am tired'];

export const L7_RU_TO_EN_FLEX: { id: string; ru: string; accepted: string[] }[] = [
  {
    id: 'r1',
    ru: 'У меня всё нормально',
    accepted: ['I am OK', "I'm OK", 'I am fine', "I'm fine"],
  },
  {
    id: 'r2',
    ru: 'Я в порядке',
    accepted: ['I am OK', "I'm OK", 'I am fine', "I'm fine"],
  },
  { id: 'r3', ru: 'Я устал', accepted: ['I am tired', "I'm tired"] },
  { id: 'r4', ru: 'У меня всё замечательно', accepted: ['I am great', "I'm great"] },
];

export const L7_FULL_DIALOGUES: Lesson7Phrase[] = [
  {
    id: 'd1',
    english: 'I am tired. And you?',
    ipa: '/aɪ æm ˈtaɪəd | ænd juː/',
    russian: 'Я устал. А у тебя?',
    speak: 'I am tired. And you?',
  },
  {
    id: 'd2',
    english: 'I am OK, thank you. And you?',
    ipa: '/aɪ æm ˌəʊˈkeɪ | ˈθæŋk juː | ænd juː/',
    russian: 'Я в порядке, спасибо. А у тебя?',
    speak: 'I am OK, thank you. And you?',
  },
  {
    id: 'd3',
    english: 'I am fine, thank you. And you?',
    ipa: '/aɪ æm faɪn | ˈθæŋk juː | ænd juː/',
    russian: 'У меня всё нормально, спасибо. А у тебя?',
    speak: 'I am fine, thank you. And you?',
  },
  {
    id: 'd4',
    english: 'I am great, thank you. And you?',
    ipa: '/aɪ æm ɡreɪt | ˈθæŋk juː | ænd juː/',
    russian: 'У меня всё замечательно, спасибо. А у тебя?',
    speak: 'I am great, thank you. And you?',
  },
];

export const L7_WORD_ORDER_DIALOGUES: WordOrderTask[] = [
  {
    promptRu: 'Расставьте слова по порядку',
    words: ['I', 'am', 'tired.', 'And', 'you?'],
    canonical: 'I am tired. And you?',
  },
  {
    promptRu: 'Расставьте слова по порядку',
    words: ['I', 'am', 'OK,', 'thank', 'you.', 'And', 'you?'],
    canonical: 'I am OK, thank you. And you?',
  },
  {
    promptRu: 'Расставьте слова по порядку',
    words: ['I', 'am', 'fine,', 'thank', 'you.', 'And', 'you?'],
    canonical: 'I am fine, thank you. And you?',
  },
  {
    promptRu: 'Расставьте слова по порядку',
    words: ['I', 'am', 'great,', 'thank', 'you.', 'And', 'you?'],
    canonical: 'I am great, thank you. And you?',
  },
];

export const L7_FINAL_MATCH: { id: string; ru: string; en: string }[] = [
  { id: 'm1', ru: 'Я в порядке', en: 'I am OK' },
  { id: 'm2', ru: 'У меня всё нормально', en: 'I am fine' },
  { id: 'm3', ru: 'У меня всё замечательно', en: 'I am great' },
  { id: 'm4', ru: 'Я устал', en: 'I am tired' },
  { id: 'm5', ru: 'Как у тебя дела?', en: 'How are you?' },
  { id: 'm6', ru: 'А у тебя?', en: 'And you?' },
];

const L7_DIALOGUE_EXEMPLARS = [
  'I am OK. And you?',
  'I am fine, thank you. And you?',
  'I am great, thank you. And you?',
  'I am tired. And you?',
  "I'm OK. And you?",
  "I'm fine, thank you. How are you?",
  'I am tired. How are you?',
];

export function lesson7AnswerAccepted(spoken: string, accepted: string[]): boolean {
  const n = normalizePhrase(spoken);
  return accepted.some((a) => normalizePhrase(a) === n);
}

export type Lesson7DialogueCheck = {
  passed: boolean;
  scorePercent: number;
  feedbackRu: string;
  tipRu: string;
  recommendedMastery: LessonMasteryLevel;
};

function detectMood(norm: string): 'ok' | 'fine' | 'great' | 'tired' | null {
  if (norm.includes('i am ok') || norm.includes('i am okay')) return 'ok';
  if (norm.includes('i am fine')) return 'fine';
  if (norm.includes('i am great')) return 'great';
  if (norm.includes('i am tired')) return 'tired';
  return null;
}

function hasCounterQuestion(norm: string): boolean {
  if (norm.includes('and you')) return true;
  const idx = norm.indexOf('how are you');
  if (idx < 0) return false;
  const prefix = norm.slice(0, idx).trim();
  return prefix.length > 3;
}

/** Локальная проверка ответа на How are you? (офлайн / фолбэк). */
export function lesson7LocalDialogueCheck(spoken: string, passThreshold: number): Lesson7DialogueCheck {
  const norm = normalizePhrase(spoken);
  const mood = detectMood(norm);
  const counter = hasCounterQuestion(norm);

  let best = 0;
  for (const ex of L7_DIALOGUE_EXEMPLARS) {
    best = Math.max(best, calculatePronunciationScore(ex, spoken, passThreshold).similarityPercent);
  }

  const passed = Boolean(mood && counter) || (best >= passThreshold && counter);

  let feedbackRu = 'Хорошая попытка! Попробуйте ответить короче и чётче.';
  let tipRu = 'Скажите, как вы: I am fine / OK / great / tired, затем спросите: And you?';
  let recommendedMastery: LessonMasteryLevel = 'learning';

  if (passed) {
    recommendedMastery = best >= passThreshold + 10 ? 'good' : 'learning';
    feedbackRu = 'Отлично! Вы ответили на вопрос и вернули вопрос собеседнику.';
    if (mood === 'tired' && (norm.includes('thank you') || norm.includes('thanks'))) {
      feedbackRu =
        'Ответ засчитан. Кстати, после I am tired обычно не говорят thank you — это нормально для грустного ответа.';
    } else if (mood && mood !== 'tired' && (norm.includes('thank you') || norm.includes('thanks'))) {
      feedbackRu = 'Замечательно! Вы вежливо поблагодарили и спросили в ответ.';
    }
    tipRu = 'Повторите ответ ещё раз вслух — так легче запомнить ритм диалога.';
  } else if (!mood) {
    feedbackRu = 'Добавьте, как у вас дела: I am fine, I am OK, I am great или I am tired (можно I\'m …).';
  } else if (!counter) {
    feedbackRu = 'Состояние есть — теперь добавьте встречный вопрос: And you? или How are you?';
    tipRu = 'В конце скажите: And you? — это звучит естественно и вежливо.';
  }

  const scorePercent = passed ? Math.max(best, passThreshold) : Math.min(best, passThreshold - 1);

  return { passed, scorePercent, feedbackRu, tipRu, recommendedMastery };
}