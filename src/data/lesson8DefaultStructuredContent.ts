import {
  L8_RULE_HOW_OLD_VARIANTS,
  L8_RULE_I_AM_1,
  L8_RULE_I_AM_2,
  L8_RULE_NUMBERS_COMPOUND,
  L8_RULE_PRONOUN_ANSWERS,
  LESSON8_PHRASES,
} from '@/data/lesson8Content';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';

export const DEFAULT_LESSON8_CONTENT: LessonCardsStructuredContent = {
  lessonId: 'z8',
  version: 1,
  phrases: LESSON8_PHRASES.map((p) => ({
    id: p.id,
    english: p.english,
    ipa: p.ipa,
    translationRu: p.russian,
  })),
  teacherRules: [
    { id: 'rule_compound', title: 'Teacher Rule', bodyRu: L8_RULE_NUMBERS_COMPOUND },
    { id: 'rule_i_am_1', title: 'Teacher Rule', bodyRu: L8_RULE_I_AM_1 },
    { id: 'rule_i_am_2', title: 'Teacher Rule', bodyRu: L8_RULE_I_AM_2 },
    { id: 'rule_how_variants', title: 'Teacher Rule', bodyRu: L8_RULE_HOW_OLD_VARIANTS },
    { id: 'rule_pronoun_ans', title: 'Teacher Rule', bodyRu: L8_RULE_PRONOUN_ANSWERS },
  ],
};

export type Lesson8RuleId =
  | 'rule_compound'
  | 'rule_i_am_1'
  | 'rule_i_am_2'
  | 'rule_how_variants'
  | 'rule_pronoun_ans';

export function lesson8RuleBody(content: LessonCardsStructuredContent, ruleId: Lesson8RuleId): string {
  const fallback = DEFAULT_LESSON8_CONTENT.teacherRules.find((r) => r.id === ruleId)?.bodyRu ?? '';
  return content.teacherRules.find((r) => r.id === ruleId)?.bodyRu ?? fallback;
}

export function lesson8PhrasesByIds(content: LessonCardsStructuredContent, ids: string[]) {
  return ids.map((id) => {
    const fromContent = content.phrases.find((p) => p.id === id);
    const def = DEFAULT_LESSON8_CONTENT.phrases.find((p) => p.id === id);
    const base = LESSON8_PHRASES.find((x) => x.id === id);
    return {
      id,
      english: fromContent?.english ?? base?.english ?? id,
      ipa: fromContent?.ipa ?? base?.ipa ?? '',
      russian: fromContent?.translationRu ?? base?.russian ?? '',
      speak: base?.speak ?? fromContent?.english ?? id,
    };
  });
}