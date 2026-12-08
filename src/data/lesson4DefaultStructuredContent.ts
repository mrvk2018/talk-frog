import {
  L4_RULE_ANSWER_CONTRACTIONS,
  L4_RULE_ANSWERS,
  L4_RULE_NAME_QUESTIONS,
  L4_RULE_NEUTRAL_QUESTIONS,
  L4_RULE_NICE,
  L4_RULE_WHATS_CONTRACTION,
  LESSON4_DIALOG,
  LESSON4_LEXICON,
} from '@/data/lesson4Content';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';

export const DEFAULT_LESSON4_CONTENT: LessonCardsStructuredContent = {
  lessonId: 'z4',
  version: 1,
  phrases: [
    ...LESSON4_DIALOG.map((line) => ({
      id: line.id,
      english: line.english,
      ipa: line.ipa ?? '',
      translationRu: line.russian,
    })),
    ...LESSON4_LEXICON.map((line) => ({
      id: line.id,
      english: line.english,
      ipa: line.ipa ?? '',
      translationRu: line.russian,
    })),
  ],
  teacherRules: [
    { id: 'rule_name_questions', title: 'Teacher Rule', bodyRu: L4_RULE_NAME_QUESTIONS },
    { id: 'rule_whats', title: 'Teacher Rule', bodyRu: L4_RULE_WHATS_CONTRACTION },
    { id: 'rule_neutral', title: 'Teacher Rule', bodyRu: L4_RULE_NEUTRAL_QUESTIONS },
    { id: 'rule_answers', title: 'Teacher Rule', bodyRu: L4_RULE_ANSWERS },
    { id: 'rule_answer_contractions', title: 'Teacher Rule', bodyRu: L4_RULE_ANSWER_CONTRACTIONS },
    { id: 'rule_nice', title: 'Teacher Rule', bodyRu: L4_RULE_NICE },
  ],
};

export type Lesson4RuleId =
  | 'rule_name_questions'
  | 'rule_whats'
  | 'rule_neutral'
  | 'rule_answers'
  | 'rule_answer_contractions'
  | 'rule_nice';

export function lesson4RuleBody(content: LessonCardsStructuredContent, ruleId: Lesson4RuleId): string {
  const fallback = DEFAULT_LESSON4_CONTENT.teacherRules.find((r) => r.id === ruleId)?.bodyRu ?? '';
  return content.teacherRules.find((r) => r.id === ruleId)?.bodyRu ?? fallback;
}

export function lesson4PhrasesToDialogLines(content: LessonCardsStructuredContent) {
  const defaults = DEFAULT_LESSON4_CONTENT.phrases;
  return LESSON4_DIALOG.map((line) => {
    const p = content.phrases.find((x) => x.id === line.id) ?? defaults.find((x) => x.id === line.id);
    return {
      id: line.id,
      english: p?.english ?? line.english,
      russian: p?.translationRu ?? line.russian,
      ipa: p?.ipa ?? line.ipa,
    };
  });
}

export function lesson4PhrasesToLexicon(content: LessonCardsStructuredContent) {
  const defaults = DEFAULT_LESSON4_CONTENT.phrases;
  return LESSON4_LEXICON.map((line) => {
    const p = content.phrases.find((x) => x.id === line.id) ?? defaults.find((x) => x.id === line.id);
    return {
      id: line.id,
      english: p?.english ?? line.english,
      russian: p?.translationRu ?? line.russian,
      ipa: p?.ipa ?? line.ipa,
    };
  });
}

export function lesson4FinalMatchFromContent(content: LessonCardsStructuredContent) {
  const lex = lesson4PhrasesToLexicon(content);
  const pairs = [
    { id: 'm1', en: 'My name is ...', ru: 'Моё имя ...' },
    { id: 'm2', en: 'I am ...', ru: 'Я ...' },
    { id: 'm3', en: 'What is your name?', ru: 'Какое у тебя / вас имя?' },
    { id: 'm4', en: 'Who are you?', ru: 'Кто вы / ты?' },
    { id: 'm5', en: 'Nice to meet you', ru: 'Приятно познакомиться' },
    { id: 'm6', en: 'Nice to meet you too', ru: 'Мне тоже приятно познакомиться' },
  ];
  return pairs.map((pair) => {
    const lexLine = lex.find(
      (l) => l.english.replace(/\.$/, '') === pair.en.replace(/\.$/, '') || l.english === pair.en,
    );
    return { ...pair, ru: lexLine?.russian ?? pair.ru };
  });
}