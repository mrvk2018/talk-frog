import type { LessonCardsStructuredContent } from '@/types/lessonStructured';

const NUMBER_ENTRIES: { id: string; english: string; ipa: string; translationRu: string }[] = [
  { id: 'zero', english: 'zero', ipa: '/ˈzɪə.rəʊ/', translationRu: 'Ноль: два слога, мягкое британское окончание.' },
  { id: 'one', english: 'one', ipa: '/wʌn/', translationRu: 'Один: короткий гласный, без русской «уан».' },
  { id: 'two', english: 'two', ipa: '/tuː/', translationRu: 'Два: долгое «у».' },
  { id: 'three', english: 'three', ipa: '/θriː/', translationRu: 'Три: в начале /θ/, не русское «сри». См. Teacher Rule.' },
  { id: 'four', english: 'four', ipa: '/fɔː/', translationRu: 'Четыре' },
  { id: 'five', english: 'five', ipa: '/faɪv/', translationRu: 'Пять' },
  { id: 'six', english: 'six', ipa: '/sɪks/', translationRu: 'Шесть' },
  { id: 'seven', english: 'seven', ipa: '/ˈsev.ən/', translationRu: 'Семь' },
  { id: 'eight', english: 'eight', ipa: '/eɪt/', translationRu: 'Восемь' },
  { id: 'nine', english: 'nine', ipa: '/naɪn/', translationRu: 'Девять' },
  { id: 'ten', english: 'ten', ipa: '/ten/', translationRu: 'Десять' },
  { id: 'eleven', english: 'eleven', ipa: '/ɪˈlev.ən/', translationRu: 'Одиннадцать' },
  { id: 'twelve', english: 'twelve', ipa: '/twelv/', translationRu: 'Двенадцать' },
  { id: 'thirteen', english: 'thirteen', ipa: '/ˌθɜːˈtiːn/', translationRu: 'Тринадцать: снова /θ/ — см. Teacher Rule.' },
  { id: 'fourteen', english: 'fourteen', ipa: '/ˌfɔːˈtiːn/', translationRu: 'Четырнадцать' },
  { id: 'fifteen', english: 'fifteen', ipa: '/ˌfɪfˈtiːn/', translationRu: 'Пятнадцать' },
  { id: 'sixteen', english: 'sixteen', ipa: '/ˌsɪksˈtiːn/', translationRu: 'Шестнадцать' },
  { id: 'seventeen', english: 'seventeen', ipa: '/ˌsev.ənˈtiːn/', translationRu: 'Семнадцать' },
  { id: 'eighteen', english: 'eighteen', ipa: '/ˌeɪˈtiːn/', translationRu: 'Восемнадцать' },
  { id: 'nineteen', english: 'nineteen', ipa: '/ˌnaɪnˈtiːn/', translationRu: 'Девятнадцать' },
  { id: 'twenty', english: 'twenty', ipa: '/ˈtwen.ti/', translationRu: 'Двадцать' },
  { id: 'thirty', english: 'thirty', ipa: '/ˈθɜː.ti/', translationRu: 'Тридцать: /θ/ в начале.' },
  { id: 'forty', english: 'forty', ipa: '/ˈfɔː.ti/', translationRu: 'Сорок' },
  { id: 'fifty', english: 'fifty', ipa: '/ˈfɪf.ti/', translationRu: 'Пятьдесят' },
  { id: 'sixty', english: 'sixty', ipa: '/ˈsɪks.ti/', translationRu: 'Шестьдесят' },
  { id: 'seventy', english: 'seventy', ipa: '/ˈsev.ən.ti/', translationRu: 'Семьдесят' },
  { id: 'eighty', english: 'eighty', ipa: '/ˈeɪ.ti/', translationRu: 'Восемьдесят' },
  { id: 'ninety', english: 'ninety', ipa: '/ˈnaɪn.ti/', translationRu: 'Девяносто' },
  { id: 'hundred', english: 'one hundred', ipa: '/wʌn ˈhʌn.drəd/', translationRu: 'Сто' },
  { id: 'thousand', english: 'one thousand', ipa: '/wʌn ˈθaʊ.zənd/', translationRu: 'Тысяча' },
  { id: 'million', english: 'one million', ipa: '/wʌn ˈmɪl.jən/', translationRu: 'Миллион' },
];

export const Z2_TEACHER_RULE_TH_RU =
  'Сочетание букв th в английском чаще всего даёт звук, похожий на сочетание русских звуков "с" и "ф". Если вы хотите успешно его сказать, то нужно положить кончик языка на передний ряд зубов, придавить его верхним рядом и попробовать сказать русский звук "С".';

export const DEFAULT_LESSON2_CONTENT: LessonCardsStructuredContent = {
  lessonId: 'z2',
  version: 1,
  phrases: NUMBER_ENTRIES,
  teacherRules: [
    {
      id: 'th',
      title: 'Teacher Rule',
      bodyRu: Z2_TEACHER_RULE_TH_RU,
    },
  ],
};