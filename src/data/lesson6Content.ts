import { normalizePhrase } from '@/utils/levenshtein';

export type Lesson6Phrase = {
  id: string;
  english: string;
  ipa: string;
  russian: string;
  speak?: string;
};

export const L6_INTRO_RU =
  'Если вы хотите вести себя вежливо на английском языке, то вот несколько ключевых фраз, которые помогут вам в этом!';

export const LESSON6_PHRASES: Lesson6Phrase[] = [
  { id: 'thank_you', english: 'Thank you', ipa: '/ˈθæŋk juː/', russian: 'Спасибо', speak: 'Thank you' },
  { id: 'thanks', english: 'Thanks', ipa: '/θæŋks/', russian: 'Спасибо (неформально)', speak: 'Thanks' },
  {
    id: 'you_are_welcome',
    english: 'You are welcome',
    ipa: '/juː ɑː ˈwelkəm/',
    russian: 'Пожалуйста (в ответ на спасибо)',
    speak: 'You are welcome',
  },
  { id: 'no_problem', english: 'No problem', ipa: '/nəʊ ˈprɒbləm/', russian: 'Не за что / Без проблем', speak: 'No problem' },
  { id: 'please', english: 'Please', ipa: '/pliːz/', russian: 'Пожалуйста (просьба)', speak: 'Please' },
  { id: 'excuse_me', english: 'Excuse me', ipa: '/ɪkˈskjuːz miː/', russian: 'Извините (обращение)', speak: 'Excuse me' },
  { id: 'i_am_sorry', english: 'I am sorry', ipa: '/aɪ æm ˈsɒri/', russian: 'Простите / Мне жаль', speak: 'I am sorry' },
  { id: 'im_sorry', english: "I'm sorry", ipa: '/aɪm ˈsɒri/', russian: 'Простите / Мне жаль', speak: "I'm sorry" },
  { id: 'sorry', english: 'Sorry', ipa: '/ˈsɒri/', russian: 'Простите / Жаль', speak: 'Sorry' },
];

export const L6_RULE_THANKS =
  'Thank you — это наиболее распространённая и самая привычная версия “спасибо”, однако в разговорной речи часто можно услышать сокращённое “Thanks”. Thanks — это тоже “спасибо”, но его мы используем чаще с друзьями и знакомыми либо в неформальной обстановке.';

export const L6_RULE_WELCOME =
  'Вариаций, как ответить на “Thank you” или “Thanks”, в английском очень много, но самые распространённые — You are welcome (Пожалуйста) и No problem, что дословно переводится как “Без проблем” и используется как русский вариант “Не за что”.';

export const L6_RULE_PLEASE =
  'Добавив всего одно слово, вы уже будете звучать вежливо. Очень важно не путать его с You are welcome, которое тоже значит “пожалуйста”. Но please — это именно то слово, которое мы используем, когда что-то просим.';

export const L6_RULE_EXCUSE_SORRY =
  'Excuse me используется чаще всего, когда мы хотим к кому-то обратиться, чтобы нас заметили. Мы не просим прощения, мы извиняемся за то, что побеспокоили кого-то своим вопросом. А вот I am sorry используется уже в значении “Простите” и “Мне жаль”. Его мы можем говорить как в ситуациях, когда мы хотим попросить прощения за что-то, так и в ситуациях, когда мы хотим выразить своё сожаление.';

export const L6_RULE_CONTRACTIONS =
  'Все три варианта (I am sorry, I’m sorry, Sorry) означают одно и то же. Это просто сокращения, которые часто встречаются в этих фразах. С сокращением I’m вы уже знакомы с урока 4.';

export const L6_LETTER_1_2 = [
  { promptRu: 'Соберите фразу из букв и пробела', target: 'Thank you', withSpaces: true as const },
  { promptRu: 'Соберите слово из букв', target: 'Thanks' },
];

export const L6_LETTER_2_2 = [
  { promptRu: 'Соберите фразу из букв и пробелов', target: 'You are welcome', withSpaces: true as const },
  { promptRu: 'Соберите фразу из букв и пробела', target: 'No problem', withSpaces: true as const },
];

export const L6_LETTER_3_2 = [{ promptRu: 'Соберите слово из букв', target: 'Please' }];

export const L6_LETTER_4_2 = [
  { promptRu: 'Соберите фразу из букв и пробелов', target: 'I am sorry', withSpaces: true as const },
  { promptRu: "Соберите фразу — апостроф в банке букв", target: "I'm sorry", withSpaces: false as const },
  { promptRu: 'Соберите слово из букв', target: 'Sorry' },
];

export const L6_SPEAK_1_3 = ['Thank you', 'Thanks'];
export const L6_SPEAK_2_3 = ['You are welcome', 'No problem'];
export const L6_SPEAK_3_3 = ['Please'];
export const L6_SPEAK_4_3 = ['Excuse me', 'I am sorry', "I'm sorry", 'Sorry'];

export type Lesson6PhraseChoice = 'please' | 'you are welcome';

export const L6_SITUATION_PLEASE_WELCOME: {
  id: string;
  contextRu: string;
  correct: Lesson6PhraseChoice;
}[] = [
  {
    id: 'pw1',
    contextRu: 'Вы просите сдачу в магазине и говорите: «Можно мне сдачу, пожалуйста».',
    correct: 'please',
  },
  {
    id: 'pw2',
    contextRu: 'Вы сказали человеку на улице время, он вас поблагодарил, и вы в ответ говорите: «Пожалуйста!»',
    correct: 'you are welcome',
  },
  {
    id: 'pw3',
    contextRu: 'Вы делаете заказ в ресторане и говорите: «Я буду рыбу, пожалуйста».',
    correct: 'please',
  },
];

export const L6_SITUATION_EXCUSE_SORRY: { id: string; contextRu: string; accepted: string[] }[] = [
  {
    id: 'es1',
    contextRu: 'Вы хотите спросить у прохожего время и обращаетесь к нему: «Извините, сколько сейчас времени?»',
    accepted: ['Excuse me'],
  },
  {
    id: 'es2',
    contextRu: 'Вы случайно задели прохожего плечом и хотите попросить прощения: «Простите!»',
    accepted: ['I am sorry', "I'm sorry", 'Sorry'],
  },
  {
    id: 'es3',
    contextRu:
      'Ваш знакомый сообщает вам грустную новость, что он не смог получить повышение на работе, и вы выражаете свои соболезнования: «Мне жаль, что так вышло».',
    accepted: ['I am sorry', "I'm sorry", 'Sorry'],
  },
];

export const L6_FINAL_MATCH: { id: string; ru: string; en: string }[] = [
  { id: 'fm1', ru: 'Спасибо', en: 'Thank you / Thanks' },
  { id: 'fm2', ru: 'Пожалуйста (просьба)', en: 'Please' },
  { id: 'fm3', ru: 'Извините (обращение)', en: 'Excuse me' },
  { id: 'fm4', ru: 'Простите (прощение и сожаление)', en: "I'm sorry / I am sorry / Sorry" },
  { id: 'fm5', ru: 'Пожалуйста (в ответ на спасибо)', en: 'You are welcome' },
  { id: 'fm6', ru: 'Не за что / без проблем', en: 'No problem' },
];

export const L6_TEST_PLEASE_SITUATION: (typeof L6_SITUATION_PLEASE_WELCOME)[0] = {
  id: 'pw_test',
  contextRu: 'Вы просите передать меню в кафе: «Передайте меню, пожалуйста».',
  correct: 'please',
};

export const L6_TEST_EXCUSE_SITUATION: (typeof L6_SITUATION_EXCUSE_SORRY)[0] = {
  id: 'es_test',
  contextRu:
    'Вы хотите пройти мимо человека в узком проходе автобуса и обращаетесь к нему: «Извините, разрешите пройти».',
  accepted: ['Excuse me'],
};

/** Совпадение с любым из допустимых ответов (без учёта регистра и пунктуации). */
export function lesson6AnswerAccepted(spoken: string, accepted: string[]): boolean {
  const n = normalizePhrase(spoken);
  return accepted.some((a) => normalizePhrase(a) === n);
}