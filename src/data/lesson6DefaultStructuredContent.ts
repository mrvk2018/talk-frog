import {
  L6_RULE_CONTRACTIONS,
  L6_RULE_EXCUSE_SORRY,
  L6_RULE_PLEASE,
  L6_RULE_THANKS,
  L6_RULE_WELCOME,
  LESSON6_PHRASES,
} from '@/data/lesson6Content';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';

export const DEFAULT_LESSON6_CONTENT: LessonCardsStructuredContent = {
  lessonId: 'z6',
  version: 1,
  phrases: LESSON6_PHRASES.map((p) => ({
    id: p.id,
    english: p.english,
    ipa: p.ipa,
    translationRu: p.russian,
  })),
  teacherRules: [
    { id: 'rule_thanks', title: 'Teacher Rule', bodyRu: L6_RULE_THANKS },
    { id: 'rule_welcome', title: 'Teacher Rule', bodyRu: L6_RULE_WELCOME },
    { id: 'rule_please', title: 'Teacher Rule', bodyRu: L6_RULE_PLEASE },
    { id: 'rule_excuse_sorry', title: 'Teacher Rule', bodyRu: L6_RULE_EXCUSE_SORRY },
    { id: 'rule_contractions', title: 'Teacher Rule', bodyRu: L6_RULE_CONTRACTIONS },
  ],
};

export type Lesson6RuleId =
  | 'rule_thanks'
  | 'rule_welcome'
  | 'rule_please'
  | 'rule_excuse_sorry'
  | 'rule_contractions';

export function lesson6RuleBody(content: LessonCardsStructuredContent, ruleId: Lesson6RuleId): string {
  const fallback = DEFAULT_LESSON6_CONTENT.teacherRules.find((r) => r.id === ruleId)?.bodyRu ?? '';
  return content.teacherRules.find((r) => r.id === ruleId)?.bodyRu ?? fallback;
}

export function lesson6PhrasesByIds(content: LessonCardsStructuredContent, ids: string[]) {
  return ids.map((id) => {
    const fromContent = content.phrases.find((p) => p.id === id);
    const def = DEFAULT_LESSON6_CONTENT.phrases.find((p) => p.id === id);
    const p = fromContent ?? def;
    const base = LESSON6_PHRASES.find((x) => x.id === id);
    return {
      id,
      english: p?.english ?? base?.english ?? id,
      ipa: p?.ipa ?? base?.ipa ?? '',
      russian: p?.translationRu ?? base?.russian ?? '',
      speak: base?.speak ?? p?.english ?? id,
    };
  });
}