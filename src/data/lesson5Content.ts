export type Lesson5Pronoun = {
  id: string;
  english: string;
  ipa: string;
  russian: string;
  speak: string;
};

export const L5_RULE_1 =
  'В английском языке, так же как и в русском, есть местоимения. Местоимение — это самостоятельная часть речи, которая указывает на предметы, людей и другое, но не называет их прямо. Местоимения часто выступают заместителями других частей речи: существительных, прилагательных, числительных.';

export const L5_RULE_2 =
  'Как вы могли заметить на прошлой кувшинке про диалоги, в английском языке нет различия между “Ты” и “Вы”. Слово You является универсальным и используется как при обращении к одному человеку, так и к нескольким сразу. Более того, вне зависимости от статуса ваших отношений с другим человеком, вы будете всегда обращаться к нему You, т.е. на “ты” перейти не получится :)';

export const L5_RULE_3 =
  'В английском языке все предметы, животные и явления в единственном числе считаются “it”. Другими словами, всё, что не человек. Даже если мы привыкли в русском говорить про кошку “она”, в английском это будет “it”, а не “she”.';

export const L5_RULE_4 =
  'Помните, как на прошлой кувшинке вы говорили своё имя? “I am Jen”. И в ответ спрашивали имя у другого человека “Who are you?”. Теперь вы знаете, что I — это я, а you — это вы, ты! Обратите внимание, что, когда мы говорим имя, после I стоит ещё одно маленькое слово “am”. Такие маленькие слова будут встречаться после всех местоимений. Мы позже обязательно разберёмся, что это и зачем оно нужно, а пока просто запоминаем!';

export const L5_RULE_5 =
  'Перед фразами с местоимениями полезно знать несколько простых слов:';

export const LESSON5_PRONOUNS: Lesson5Pronoun[] = [
  { id: 'i', english: 'I', ipa: '/aɪ/', russian: 'Я', speak: 'I' },
  { id: 'you', english: 'You', ipa: '/juː/', russian: 'Ты / Вы', speak: 'You' },
  { id: 'we', english: 'We', ipa: '/wiː/', russian: 'Мы', speak: 'We' },
  { id: 'they', english: 'They', ipa: '/ðeɪ/', russian: 'Они', speak: 'They' },
  { id: 'he', english: 'He', ipa: '/hiː/', russian: 'Он', speak: 'He' },
  { id: 'she', english: 'She', ipa: '/ʃiː/', russian: 'Она', speak: 'She' },
  { id: 'it', english: 'It', ipa: '/ɪt/', russian: 'Оно / Это', speak: 'It' },
];

export const L5_MATCH_PAIRS = LESSON5_PRONOUNS.map((p) => ({
  id: p.id,
  en: p.english,
  ru: p.russian,
}));

export const L5_AUDIO_CHOICE = [
  { id: 'ac1', speak: 'I', choices: ['I', 'you', 'he'], correctIndex: 0 },
  { id: 'ac2', speak: 'You', choices: ['we', 'You', 'it'], correctIndex: 1 },
  { id: 'ac3', speak: 'We', choices: ['they', 'We', 'she'], correctIndex: 1 },
  { id: 'ac4', speak: 'They', choices: ['They', 'he', 'I'], correctIndex: 0 },
  { id: 'ac5', speak: 'He', choices: ['she', 'it', 'He'], correctIndex: 2 },
  { id: 'ac6', speak: 'She', choices: ['She', 'he', 'you'], correctIndex: 0 },
  { id: 'ac7', speak: 'It', choices: ['It', 'we', 'they'], correctIndex: 0 },
];

export const L5_RU_TO_EN = LESSON5_PRONOUNS.map((p) => ({
  id: p.id,
  ru: p.russian,
  en: p.english,
}));

export type Lesson5ImageMatchItem = {
  id: string;
  imageKey: string;
  labelRu: string;
  answer: string;
};

export const L5_IMAGE_GROUP_1: Lesson5ImageMatchItem[] = [
  { id: 'g1a', imageKey: 'girl', labelRu: 'Девочка', answer: 'she' },
  { id: 'g1b', imageKey: 'boy', labelRu: 'Мальчик', answer: 'he' },
  { id: 'g1c', imageKey: 'kitten', labelRu: 'Животное', answer: 'it' },
];

export const L5_IMAGE_GROUP_2: Lesson5ImageMatchItem[] = [
  { id: 'g2a', imageKey: 'girl', labelRu: 'Девочка', answer: 'she' },
  { id: 'g2b', imageKey: 'boy', labelRu: 'Мальчик', answer: 'he' },
  { id: 'g2c', imageKey: 'crowd', labelRu: 'Группа людей', answer: 'they' },
];

export const L5_IMAGE_GROUP_3: Lesson5ImageMatchItem[] = [
  { id: 'g3a', imageKey: 'self_point', labelRu: 'Указывает на себя', answer: 'I' },
  { id: 'g3b', imageKey: 'you_point', labelRu: 'Указывает на вас', answer: 'You' },
  { id: 'g3c', imageKey: 'we_two', labelRu: 'Два человека вместе', answer: 'We' },
];

export const L5_BRIDGE_VOCAB = [
  { id: 'student', english: 'student', ipa: '/ˈstjuːdnt/', russian: 'ученик' },
  { id: 'girl', english: 'girl', ipa: '/ɡɜːl/', russian: 'девочка' },
  { id: 'boy', english: 'boy', ipa: '/bɔɪ/', russian: 'мальчик' },
];

export const L5_PHRASE_IMAGE_MATCH = [
  { id: 'p1', imageKey: 'mary_badge', phrase: 'I am Mary', labelRu: 'Бейджик Mary' },
  { id: 'p2', imageKey: 'you_student', phrase: 'You are a student', labelRu: 'Указание на зрителя' },
  { id: 'p3', imageKey: 'point_girl', phrase: 'She is a girl', labelRu: 'Указание на девочку' },
  { id: 'p4', imageKey: 'point_boy', phrase: 'He is a boy', labelRu: 'Указание на мальчика' },
];

export const L5_TEST_DICTATION = LESSON5_PRONOUNS.map((p) => ({
  id: `dt-${p.id}`,
  speak: p.speak,
  answers: [p.english, p.english.toLowerCase()],
}));

export const L5_TEST_IMAGE_PRONOUN = [
  { id: 'ti1', imageKey: 'dog', answers: ['it', 'It'], hintRu: 'Животное — it' },
  { id: 'ti2', imageKey: 'girl', answers: ['she', 'She'], hintRu: 'Девочка — she' },
  { id: 'ti3', imageKey: 'boy', answers: ['he', 'He'], hintRu: 'Мальчик — he' },
  { id: 'ti4', imageKey: 'self_point', answers: ['I', 'i'], hintRu: 'На себя — I' },
  {
    id: 'ti5',
    imageKey: 'crowd',
    answers: ['we', 'We', 'they', 'They'],
    hintRu:
      'Группа людей: если вы в группе — we; если говорите о других — they. Оба варианта верны.',
    dualExplanation:
      'В зависимости от того, входите ли вы в группу, подходят we или they — оба ответа засчитываются.',
  },
];