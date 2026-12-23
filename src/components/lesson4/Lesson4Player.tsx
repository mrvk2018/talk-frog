import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { LessonProgressBar } from '@/components/lesson/LessonProgressBar';
import { masteryFromScore } from '@/components/lesson/flattenLessonSteps';
import { LESSON4_AUDIO_TEST, LESSON4_DIALOG_ORDER_LINES } from '@/data/lesson4Content';
import {
  lesson4FinalMatchFromContent,
  lesson4PhrasesToDialogLines,
  lesson4PhrasesToLexicon,
  lesson4RuleBody,
} from '@/data/lesson4DefaultStructuredContent';
import { lessonStructuredContentService } from '@/services/LessonStructuredContentService';
import { lessonsProgressService } from '@/services/LessonsProgressService';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';
import type { ZeroLevelLesson } from '@/types/lesson';
import { colors, floatingShadow, getLessonMasteryColors, radii, spacing } from '@/theme/theme';
import {
  Lesson4AudioTestStep,
  Lesson4DialogOrderStep,
  Lesson4DialogStep,
  Lesson4LexiconStep,
  Lesson4MatchStep,
  Lesson4MultiSpeakStep,
  Lesson4RuleListenStep,
  Lesson4WordOrderSequenceStep,
} from './Lesson4StepViews';

const STEP_LABELS = [
  'Блок 1 · Диалог',
  'Блок 1 · Словарь фраз',
  'Блок 2 · Teacher Rule',
  'Блок 2 · Сборка вопросов',
  'Блок 2 · Сокращение What\'s',
  'Блок 2 · Говорение вопросов',
  'Блок 3 · Teacher Rule ответы',
  'Блок 3 · Сборка ответов',
  'Блок 3 · Сокращения I\'m / name\'s',
  'Блок 3 · Говорение ответов',
  'Блок 4 · Nice to meet you',
  'Блок 4 · Говорение вежливости',
  'Блок 5 · Тест: пары',
  'Блок 5 · Тест: диалог',
  'Блок 5 · Тест: аудирование',
];

type Props = {
  progressLesson: ZeroLevelLesson;
  passThreshold: number;
  onExit: () => void;
};

export function Lesson4Player({ progressLesson, passThreshold, onExit }: Props) {
  const [content, setContent] = useState<LessonCardsStructuredContent>(() =>
    lessonStructuredContentService.getLesson('z4') as LessonCardsStructuredContent,
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    lessonStructuredContentService.hydrate().then(() => {
      setContent(lessonStructuredContentService.getLesson('z4') as LessonCardsStructuredContent);
    });
  }, []);

  const dialogLines = useMemo(() => lesson4PhrasesToDialogLines(content), [content]);
  const lexiconLines = useMemo(() => lesson4PhrasesToLexicon(content), [content]);
  const finalMatch = useMemo(() => lesson4FinalMatchFromContent(content), [content]);

  const total = STEP_LABELS.length;
  const avgPercent = useMemo(() => {
    if (!scores.length) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }, [scores]);

  const onStepComplete = useCallback(
    (scorePercent: number) => {
      setScores((prev) => [...prev, scorePercent]);
      if (stepIndex >= total - 1) setFinished(true);
      else setStepIndex((i) => i + 1);
    },
    [stepIndex, total],
  );

  const saveAndLeave = async () => {
    setSaving(true);
    const mastery = masteryFromScore(avgPercent, passThreshold);
    await lessonsProgressService.updateMastery(progressLesson.id, mastery, avgPercent);
    setSaving(false);
    onExit();
  };

  let stepUi: ReactNode = null;

  switch (stepIndex) {
    case 0:
      stepUi = (
        <Lesson4DialogStep titleRu="Шаг 1.1 — Диалог-знакомство" lines={dialogLines} onComplete={onStepComplete} />
      );
      break;
    case 1:
      stepUi = (
        <Lesson4LexiconStep titleRu="Шаг 1.2 — Фразы урока" lines={lexiconLines} onComplete={onStepComplete} />
      );
      break;
    case 2:
      stepUi = (
        <Lesson4RuleListenStep
          titleRu="Шаг 2.1 — Вопросы об имени"
          ruleRu={lesson4RuleBody(content, 'rule_name_questions')}
          phrases={['What is your name?', 'Who are you?']}
          onComplete={onStepComplete}
        />
      );
      break;
    case 3:
      stepUi = (
        <Lesson4WordOrderSequenceStep
          titleRu="Шаг 2.2 — Соберите вопросы"
          tasks={[
            {
              promptRu: 'Соберите вопрос «какое у тебя имя?»',
              words: ['what', 'is', 'your', 'name'],
              fixedEnd: '?',
              canonical: 'What is your name?',
            },
            {
              promptRu: 'Соберите вопрос «кто ты?»',
              words: ['who', 'are', 'you'],
              fixedEnd: '?',
              canonical: 'Who are you?',
            },
          ]}
          onComplete={onStepComplete}
        />
      );
      break;
    case 4:
      stepUi = (
        <Lesson4RuleListenStep
          titleRu="Шаг 2.3 — Сокращение What's"
          ruleRu={lesson4RuleBody(content, 'rule_whats')}
          phrases={['What is your name?', "What's your name?"]}
          onComplete={onStepComplete}
        />
      );
      break;
    case 5:
      stepUi = (
        <Lesson4MultiSpeakStep
          titleRu="Шаг 2.4 — Произнесите вопросы"
          teacherRuleRu={lesson4RuleBody(content, 'rule_neutral')}
          phrases={['What is your name?', 'Who are you?', "What's your name?"]}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 6:
      stepUi = (
        <Lesson4RuleListenStep
          titleRu="Шаг 3.1 — Ответы о себе"
          ruleRu={lesson4RuleBody(content, 'rule_answers')}
          phrases={['My name is Kate.', 'I am Jen.']}
          onComplete={onStepComplete}
        />
      );
      break;
    case 7:
      stepUi = (
        <Lesson4WordOrderSequenceStep
          titleRu="Шаг 3.2 — Соберите ответы"
          tasks={[
            {
              promptRu: 'Соберите фразу «моё имя — Кейт»',
              words: ['my', 'name', 'is', 'kate'],
              fixedEnd: '.',
              canonical: 'My name is Kate.',
            },
            {
              promptRu: 'Соберите фразу «я — Джен»',
              words: ['i', 'am', 'jen'],
              fixedEnd: '.',
              canonical: 'I am Jen.',
            },
          ]}
          onComplete={onStepComplete}
        />
      );
      break;
    case 8:
      stepUi = (
        <Lesson4RuleListenStep
          titleRu="Шаг 3.3 — Сокращения в ответах"
          ruleRu={lesson4RuleBody(content, 'rule_answer_contractions')}
          phrases={['I am Jen.', "I'm Jen.", 'My name is Kate.', "My name's Kate."]}
          onComplete={onStepComplete}
        />
      );
      break;
    case 9:
      stepUi = (
        <Lesson4MultiSpeakStep
          titleRu="Шаг 3.4 — Четыре варианта ответа"
          phrases={['I am Jen.', "I'm Jen.", 'My name is Kate.', "My name's Kate."]}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 10:
      stepUi = (
        <Lesson4MatchStep
          titleRu="Шаг 4.1 — Вежливые фразы"
          teacherRuleRu={lesson4RuleBody(content, 'rule_nice')}
          pairs={[
            {
              id: 'n1',
              en: lexiconLines.find((l) => l.id === 'l5')?.english ?? 'Nice to meet you',
              ru: lexiconLines.find((l) => l.id === 'l5')?.russian ?? 'Приятно познакомиться',
            },
            {
              id: 'n2',
              en: lexiconLines.find((l) => l.id === 'l6')?.english ?? 'Nice to meet you too',
              ru: lexiconLines.find((l) => l.id === 'l6')?.russian ?? 'Тоже приятно познакомиться',
            },
          ]}
          onComplete={onStepComplete}
        />
      );
      break;
    case 11:
      stepUi = (
        <Lesson4MultiSpeakStep
          titleRu="Шаг 4.2 — Проговорите вежливость"
          phrases={['Nice to meet you.', 'Nice to meet you too.']}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 12:
      stepUi = (
        <Lesson4MatchStep titleRu="Шаг 5.1 — Тест: все фразы" pairs={finalMatch} onComplete={onStepComplete} />
      );
      break;
    case 13:
      stepUi = (
        <Lesson4DialogOrderStep
          titleRu="Шаг 5.2 — Порядок диалога"
          fixedLine="What is your name?"
          lines={LESSON4_DIALOG_ORDER_LINES}
          onComplete={onStepComplete}
        />
      );
      break;
    case 14:
      stepUi = (
        <Lesson4AudioTestStep
          titleRu="Шаг 5.3 — Тест: аудирование"
          taskInstructionRu="Прослушайте фразу и выберите реплику, которая логически подойдёт в ответ"
          items={LESSON4_AUDIO_TEST}
          onComplete={onStepComplete}
        />
      );
      break;
    default:
      stepUi = null;
  }

  if (finished) {
    const mastery = masteryFromScore(avgPercent, passThreshold);
    const masteryColors = getLessonMasteryColors(mastery);
    return (
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
        <View style={[styles.result, floatingShadow, { borderColor: masteryColors.stroke }]}>
          <Text style={styles.resultTitle}>4. My name. — урок завершён</Text>
          <Text style={styles.frog}>🐸 Отличная работа! Вы умеете представляться по-английски.</Text>
          <View style={styles.bar}>
            <View style={[styles.barFill, { width: `${avgPercent}%`, backgroundColor: masteryColors.fill }]} />
          </View>
          <Text style={styles.score}>Точность: {avgPercent}%</Text>
        </View>
        <FloatingButton
          title={saving ? 'Сохраняю…' : 'К кувшинкам'}
          tone="green"
          size="hero"
          onPress={saveAndLeave}
          disabled={saving}
        />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Pressable onPress={onExit} style={styles.back}>
        <Text style={styles.backText}>← Назад</Text>
      </Pressable>
      <Text style={styles.title}>4. My name.</Text>
      <LessonProgressBar stageLabel={STEP_LABELS[stepIndex]} stepIndex={stepIndex} totalSteps={total} />
      <View style={styles.stepWrap} key={`lesson4-step-${stepIndex}`}>
        {stepUi}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md },
  back: { alignSelf: 'flex-start' },
  backText: { color: colors.blueDark, fontWeight: '700', fontSize: 16 },
  title: { fontSize: 26, fontWeight: '900', color: colors.greenDark },
  stepWrap: { gap: spacing.sm },
  result: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: radii.lg,
    borderWidth: 2,
    padding: spacing.lg,
    gap: spacing.md,
  },
  resultTitle: { fontSize: 22, fontWeight: '900' },
  frog: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
  bar: { height: 16, borderRadius: radii.pill, backgroundColor: colors.mastery.locked, overflow: 'hidden' },
  barFill: { height: '100%' },
  score: { fontSize: 20, fontWeight: '900', color: colors.greenDark },
});