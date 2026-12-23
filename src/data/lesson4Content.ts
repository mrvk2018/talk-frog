export type Lesson4DialogLine = {
  id: string;
  english: string;
  russian: string;
  ipa?: string;
};

export const LESSON4_DIALOG: Lesson4DialogLine[] = [
  { id: 'd1', english: 'Hello!', russian: 'Здравствуйте!', ipa: '/həˈləʊ/' },
  { id: 'd2', english: 'Good afternoon!', russian: 'Добрый день!', ipa: '/ˌɡʊd ˌɑːf.təˈnuːn/' },
  { id: 'd3', english: "What's your name?", russian: 'Как тебя зовут?', ipa: '/wɒts jɔː neɪm/' },
  {
    id: 'd4',
    english: 'My name is Kate. And who are you?',
    russian: 'Меня зовут Кейт. А кто ты?',
    ipa: '/maɪ neɪm ɪz keɪt. ənd huː ɑː juː/',
  },
  { id: 'd5', english: 'I am Jen. Nice to meet you.', russian: 'Я Джен. Приятно познакомиться.', ipa: '/aɪ æm dʒen. naɪs tə miːt juː/' },
  { id: 'd6', english: 'Nice to meet you too.', russian: 'Мне тоже приятно познакомиться.', ipa: '/naɪs tə miːt juː tuː/' },
];

export const LESSON4_LEXICON: Lesson4DialogLine[] = [
  { id: 'l1', english: 'My name is ...', russian: 'Моё имя ...', ipa: '/maɪ neɪm ɪz/' },
  { id: 'l2', english: 'I am ...', russian: 'Я ...', ipa: '/aɪ æm/' },
  { id: 'l3', english: 'What is your name?', russian: 'Какое у тебя / вас имя?', ipa: '/wɒt ɪz jɔː neɪm/' },
  { id: 'l4', english: 'Who are you?', russian: 'Кто вы / ты?', ipa: '/huː ɑː juː/' },
  { id: 'l5', english: 'Nice to meet you', russian: 'Приятно с тобой / вами познакомиться!', ipa: '/naɪs tə miːt juː/' },
  { id: 'l6', english: 'Nice to meet you too', russian: 'Мне тоже приятно с тобой / вами познакомиться!', ipa: '/naɪs tə miːt juː tuː/' },
];

export const L4_RULE_NAME_QUESTIONS =
  'В английском языке, как и практически в любом другом, мы по-разному можем спросить имя у человека. What is your name? — это вопрос, который можно задать, если вас интересует именно имя вашего собеседника, а Who are you? — если вам в целом хочется узнать, кто этот человек.';

export const L4_RULE_WHATS_CONTRACTION =
  'Зачастую в английском можно не услышать чёткое "is", потому что при разговоре оно съедается, превращая вопрос What is your name? в What\'s your name?';

export const L4_RULE_NEUTRAL_QUESTIONS =
  'Оба вопроса, как What is your name?, так и Who are you?, мы можем задать любому человеку, поскольку у них нет формальной или неформальной окраски.';

export const L4_RULE_ANSWERS =
  'Так же как и с вопросом, ответ мы можем дать в двух разных вариантах: "Моё имя..." или "Я...". Очевидно, что после My name (Моё имя) мы можем сказать исключительно имя или фамилию, в то время как после I am может пойти любая информация про вас.';

export const L4_RULE_ANSWER_CONTRACTIONS =
  "В этих фразах тоже есть сокращения. Часто вместо I am можно услышать I'm, и вместо My name is — My name's.";

export const L4_RULE_NICE =
  'После того, как мы познакомились, важно сохранить вежливый тон. Для этого у нас есть фраза "Nice to meet you" (Приятно познакомиться) и фраза, что говорится ей в ответ, — "Nice to meet you too" (Мне тоже приятно познакомиться).';

export const LESSON4_DIALOG_ORDER_LINES = [
  'Good evening! My name is Tom. And who are you?',
  'Hello, Tom! My name is Lilly.',
  'Nice to meet you, Lilly!',
  'Nice to meet you too!',
];

export const LESSON4_FINAL_MATCH = [
  { id: 'm1', en: 'My name is ...', ru: 'Моё имя ...' },
  { id: 'm2', en: 'I am ...', ru: 'Я ...' },
  { id: 'm3', en: 'What is your name?', ru: 'Какое у тебя / вас имя?' },
  { id: 'm4', en: 'Who are you?', ru: 'Кто вы / ты?' },
  { id: 'm5', en: 'Nice to meet you', ru: 'Приятно познакомиться' },
  { id: 'm6', en: 'Nice to meet you too', ru: 'Мне тоже приятно познакомиться' },
];

export const LESSON4_AUDIO_TEST = [
  {
    id: 'a1',
    speak: 'Hello! What is your name?',
    choices: ['Goodbye', 'I am Janet', 'Good night'],
    correct: 1,
  },
  {
    id: 'a2',
    speak: 'Nice to meet you!',
    choices: ['Nice to meet you too', 'Hello, I am Mary', 'What is your name?'],
    correct: 0,
  },
  {
    id: 'a3',
    speak: 'My name is Grace.',
    choices: ['My name is Josef', 'Who are you?', 'Nice to meet you!'],
    correct: 0,
  },
];