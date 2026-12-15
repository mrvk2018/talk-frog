import {
  L5_RULE_1,
  L5_RULE_2,
  L5_RULE_3,
  L5_RULE_4,
  L5_RULE_5,
  LESSON5_PRONOUNS,
  L5_BRIDGE_VOCAB,
} from '@/data/lesson5Content';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';

export const DEFAULT_LESSON5_CONTENT: LessonCardsStructuredContent = {
  lessonId: 'z5',
  version: 1,
  phrases: [
    ...LESSON5_PRONOUNS.map((p) => ({
      id: p.id,
      english: p.english,
      ipa: p.ipa,
      translationRu: p.russian,
    })),
    ...L5_BRIDGE_VOCAB.map((v) => ({
      id: v.id,
      english: v.english,
      ipa: v.ipa,
      translationRu: v.russian,
    })),
  ],
  teacherRules: [
    { id: 'rule1', title: 'Teacher Rule 1', bodyRu: L5_RULE_1 },
    { id: 'rule2', title: 'Teacher Rule 2', bodyRu: L5_RULE_2 },
    { id: 'rule3', title: 'Teacher Rule 3', bodyRu: L5_RULE_3 },
    { id: 'rule4', title: 'Teacher Rule 4', bodyRu: L5_RULE_4 },
    { id: 'rule5', title: 'Teacher Rule 5', bodyRu: L5_RULE_5 },
  ],
};