import { L7_RULE_AND_YOU, L7_RULE_HOW, L7_RULE_IM_CONTRACTION, L7_RULE_RESPONSES, LESSON7_PHRASES, L7_FULL_DIALOGUES } from '@/data/lesson7Content';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';

export const DEFAULT_LESSON7_CONTENT: LessonCardsStructuredContent = {
  lessonId: 'z7',
  version: 1,
  phrases: [
    ...LESSON7_PHRASES.map((p) => ({
      id: p.id,
      english: p.english,
      ipa: p.ipa,
      translationRu: p.russian,
    })),
    ...L7_FULL_DIALOGUES.map((p) => ({
      id: p.id,
      english: p.english,
      ipa: p.ipa,
      translationRu: p.russian,
    })),
  ],
  teacherRules: [
    { id: 'rule_how', title: 'Teacher Rule', bodyRu: L7_RULE_HOW },
    { id: 'rule_responses', title: 'Teacher Rule', bodyRu: L7_RULE_RESPONSES },
    { id: 'rule_im', title: 'Teacher Rule', bodyRu: L7_RULE_IM_CONTRACTION },
    { id: 'rule_and_you', title: 'Teacher Rule', bodyRu: L7_RULE_AND_YOU },
  ],
};

export type Lesson7RuleId = 'rule_how' | 'rule_responses' | 'rule_im' | 'rule_and_you';

export function lesson7RuleBody(content: LessonCardsStructuredContent, ruleId: Lesson7RuleId): string {
  const fallback = DEFAULT_LESSON7_CONTENT.teacherRules.find((r) => r.id === ruleId)?.bodyRu ?? '';
  return content.teacherRules.find((r) => r.id === ruleId)?.bodyRu ?? fallback;
}

export function lesson7PhrasesByIds(content: LessonCardsStructuredContent, ids: string[]) {
  return ids.map((id) => {
    const fromContent = content.phrases.find((p) => p.id === id);
    const def = DEFAULT_LESSON7_CONTENT.phrases.find((p) => p.id === id);
    const base = [...LESSON7_PHRASES, ...L7_FULL_DIALOGUES].find((x) => x.id === id);
    return {
      id,
      english: fromContent?.english ?? base?.english ?? id,
      ipa: fromContent?.ipa ?? base?.ipa ?? '',
      russian: fromContent?.translationRu ?? base?.russian ?? '',
      speak: base?.speak ?? fromContent?.english ?? id,
    };
  });
}