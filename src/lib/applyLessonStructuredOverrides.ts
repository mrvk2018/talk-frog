import { lesson1PhraseMatchKey } from '@/data/lesson1DefaultContent';
import { Z2_TEACHER_RULE_TH_RU } from '@/data/lesson2DefaultContent';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';
import type {
  AudioChoiceStep,
  LessonStep,
  ListenRepeatItem,
  ListenRepeatStep,
  ZeroLevelInteractiveLesson,
} from '@/types/lessonSteps';

function phraseBySpeakKey(
  content: LessonCardsStructuredContent,
  speakKey: string,
): LessonCardsStructuredContent['phrases'][number] | undefined {
  const key = speakKey.trim();
  return content.phrases.find((p) => {
    if (p.id === key) return true;
    if (p.english.toUpperCase() === key.toUpperCase()) return true;
    if (p.english.toLowerCase() === key.toLowerCase()) return true;
    if (p.id.toLowerCase() === key.toLowerCase()) return true;
    const matchKey = lesson1PhraseMatchKey(p.id, p.english);
    return matchKey === key;
  });
}

function patchListenItem(
  item: ListenRepeatItem,
  content: LessonCardsStructuredContent,
): ListenRepeatItem {
  const key = item.speakText?.trim() ?? '';
  const phrase = phraseBySpeakKey(content, key) ?? phraseBySpeakKey(content, item.upper ?? '');
  if (!phrase) return item;
  return {
    ...item,
    transcription: phrase.ipa || item.transcription,
    hintRu: phrase.translationRu || item.hintRu,
  };
}

function teacherRuleText(content: LessonCardsStructuredContent): string {
  const th = content.teacherRules.find((r) => r.id === 'th');
  return th?.bodyRu ?? content.teacherRules[0]?.bodyRu ?? Z2_TEACHER_RULE_TH_RU;
}

function patchStep(
  step: LessonStep,
  content: LessonCardsStructuredContent,
  lessonId: 'z1' | 'z2',
): LessonStep {
  let next = step;

  if ('teacherRuleRu' in step && step.teacherRuleRu) {
    next = { ...next, teacherRuleRu: teacherRuleText(content) };
  }

  if (step.stepType === 'listen_repeat') {
    const s = step as ListenRepeatStep;
    next = {
      ...s,
      items: s.items.map((item) => patchListenItem(item, content)),
    };
  }

  if (step.stepType === 'audio_choice') {
    const s = step as AudioChoiceStep;
    const phrase = phraseBySpeakKey(content, s.speakText);
    if (phrase) {
      next = { ...s, transcription: phrase.ipa || s.transcription };
    }
  }

  if (lessonId === 'z1' && step.stepType === 'pair_match' && step.id === 'z1-stage-7-match') {
    const abbrRule = content.teacherRules.find((r) => r.id === 'abbr');
    if (abbrRule?.bodyRu) {
      next = { ...step, methodologyNoteRu: abbrRule.bodyRu };
    }
  }

  return next;
}

export function applyInteractiveLessonOverrides(
  base: ZeroLevelInteractiveLesson,
  content: LessonCardsStructuredContent,
): ZeroLevelInteractiveLesson {
  const lessonId = base.lessonProgressId;
  if (lessonId !== content.lessonId) return base;

  const patchList = (steps: LessonStep[]) =>
    steps.map((s) => patchStep(s, content, lessonId as 'z1' | 'z2'));

  let referenceLexicon = base.referenceLexicon;
  if (referenceLexicon?.length) {
    referenceLexicon = referenceLexicon.map((item) => patchListenItem(item, content));
  }

  return {
    ...base,
    referenceLexicon,
    stages: patchList(base.stages),
    finalTest: patchList(base.finalTest ?? []),
  };
}