export type StructuredLessonId = 'z1' | 'z2' | 'z3' | 'z4' | 'z5' | 'z6' | 'z7' | 'z8';

export const STRUCTURED_ZERO_LESSON_IDS: StructuredLessonId[] = ['z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'z7', 'z8'];

export type StructuredPhraseCard = {
  id: string;
  english: string;
  ipa: string;
  translationRu: string;
  imageFile?: string;
};

export type Lesson3PhraseCard = {
  id: string;
  english: string;
  ipa: string;
  translationRu: string;
  imageFile: string;
};

export type StructuredTeacherRule = {
  id: string;
  title: string;
  bodyRu: string;
};

/** @deprecated используйте StructuredTeacherRule */
export type Lesson3TeacherRule = StructuredTeacherRule & { id: 'rule1' | 'rule2' | 'rule3' };

export type Lesson3Scenario = {
  id: string;
  contextRu: string;
  acceptablePhrases: string[];
  idealPhrase: string;
};

export type Lesson3QuizQuestion = {
  id: string;
  questionRu: string;
  options: string[];
  correctIndex: number;
};

export type LessonCardsStructuredContent = {
  lessonId: StructuredLessonId;
  version: number;
  phrases: StructuredPhraseCard[];
  teacherRules: StructuredTeacherRule[];
};

export type Lesson3StructuredContent = {
  lessonId: 'z3';
  version: number;
  imageBaseUrl: string;
  phrases: Lesson3PhraseCard[];
  teacherRules: StructuredTeacherRule[];
  scenarios: Lesson3Scenario[];
  quizQuestions: Lesson3QuizQuestion[];
};