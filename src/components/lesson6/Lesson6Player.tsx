import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { LessonProgressBar } from '@/components/lesson/LessonProgressBar';
import { masteryFromScore } from '@/components/lesson/flattenLessonSteps';
import {
  L6_FINAL_MATCH,
  L6_INTRO_RU,
  L6_LETTER_1_2,
  L6_LETTER_2_2,
  L6_LETTER_3_2,
  L6_LETTER_4_2,
  L6_SITUATION_EXCUSE_SORRY,
  L6_SITUATION_PLEASE_WELCOME,
  L6_SPEAK_1_3,
  L6_SPEAK_2_3,
  L6_SPEAK_3_3,
  L6_SPEAK_4_3,
  L6_TEST_EXCUSE_SITUATION,
  L6_TEST_PLEASE_SITUATION,
} from '@/data/lesson6Content';
import { lesson6PhrasesByIds, lesson6RuleBody } from '@/data/lesson6DefaultStructuredContent';
import { lessonStructuredContentService } from '@/services/LessonStructuredContentService';
import { lessonsProgressService } from '@/services/LessonsProgressService';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';
import type { ZeroLevelLesson } from '@/types/lesson';
import { colors, floatingShadow, getLessonMasteryColors, radii, spacing } from '@/theme/theme';
import {
  Lesson6CardsRuleStep,
  Lesson6IntroCardsStep,
  Lesson6LetterSequenceStep,
  Lesson6MatchStep,
  Lesson6OpenAnswerSituationsStep,
  Lesson6PleaseWelcomeSituationsStep,
  Lesson6RuleLetterStep,
  Lesson6SingleCardRuleStep,
  Lesson6SpeakSequenceStep,
} from './Lesson6StepViews';

const STEP_LABELS = [
  'Шаг 1.1 · Thank you / Thanks',
  'Шаг 1.2 · Сборка из букв',
  'Шаг 1.3 · Произношение',
  'Шаг 2.1 · Welcome / No problem',
  'Шаг 2.2 · Сборка из букв',
  'Шаг 2.3 · Произношение',
  'Шаг 3.1 · Please',
  'Шаг 3.2 · Сборка из букв',
  'Шаг 3.3 · Произношение',
  'Шаг 3.4 · please vs welcome',
  'Шаг 4.1 · Excuse me / Sorry',
  'Шаг 4.2 · Сборка + сокращения',
  'Шаг 4.3 · Произношение',
  'Шаг 4.4 · Ситуации извинений',
  'Шаг 5.1 · Итог: пары',
  'Шаг 5.2 · Итог: please',
  'Шаг 5.3 · Итог: Excuse me',
];

type Props = {
  progressLesson: ZeroLevelLesson;
  passThreshold: number;
  onExit: () => void;
};

export function Lesson6Player({ progressLesson, passThreshold, onExit }: Props) {
  const [content, setContent] = useState<LessonCardsStructuredContent>(() =>
    lessonStructuredContentService.getLesson('z6') as LessonCardsStructuredContent,
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    lessonStructuredContentService.hydrate().then(() => {
      setContent(lessonStructuredContentService.getLesson('z6') as LessonCardsStructuredContent);
    });
  }, []);

  const block1Cards = useMemo(() => lesson6PhrasesByIds(content, ['thank_you', 'thanks']), [content]);
  const block2Cards = useMemo(() => lesson6PhrasesByIds(content, ['you_are_welcome', 'no_problem']), [content]);
  const pleaseCard = useMemo(() => lesson6PhrasesByIds(content, ['please'])[0], [content]);
  const block4Cards = useMemo(() => lesson6PhrasesByIds(content, ['excuse_me', 'i_am_sorry']), [content]);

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
        <Lesson6IntroCardsStep
          titleRu="Шаг 1.1 — Презентация"
          introRu={L6_INTRO_RU}
          cards={block1Cards}
          ruleRu={lesson6RuleBody(content, 'rule_thanks')}
          onComplete={onStepComplete}
        />
      );
      break;
    case 1:
      stepUi = (
        <Lesson6LetterSequenceStep
          titleRu="Шаг 1.2 — Сборка из букв"
          targets={L6_LETTER_1_2}
          onComplete={onStepComplete}
        />
      );
      break;
    case 2:
      stepUi = (
        <Lesson6SpeakSequenceStep
          titleRu="Шаг 1.3 — Произношение"
          phrases={L6_SPEAK_1_3}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 3:
      stepUi = (
        <Lesson6CardsRuleStep
          titleRu="Шаг 2.1 — Презентация"
          cards={block2Cards}
          ruleRu={lesson6RuleBody(content, 'rule_welcome')}
          onComplete={onStepComplete}
        />
      );
      break;
    case 4:
      stepUi = (
        <Lesson6LetterSequenceStep
          titleRu="Шаг 2.2 — Сборка из букв"
          targets={L6_LETTER_2_2}
          onComplete={onStepComplete}
        />
      );
      break;
    case 5:
      stepUi = (
        <Lesson6SpeakSequenceStep
          titleRu="Шаг 2.3 — Произношение"
          phrases={L6_SPEAK_2_3}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 6:
      stepUi = (
        <Lesson6SingleCardRuleStep
          titleRu="Шаг 3.1 — Презентация"
          card={pleaseCard}
          ruleRu={lesson6RuleBody(content, 'rule_please')}
          onComplete={onStepComplete}
        />
      );
      break;
    case 7:
      stepUi = (
        <Lesson6LetterSequenceStep
          titleRu="Шаг 3.2 — Сборка из букв"
          targets={L6_LETTER_3_2}
          onComplete={onStepComplete}
        />
      );
      break;
    case 8:
      stepUi = (
        <Lesson6SpeakSequenceStep
          titleRu="Шаг 3.3 — Произношение"
          phrases={L6_SPEAK_3_3}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 9:
      stepUi = (
        <Lesson6PleaseWelcomeSituationsStep
          titleRu="Шаг 3.4 — please или you are welcome"
          items={L6_SITUATION_PLEASE_WELCOME}
          onComplete={onStepComplete}
        />
      );
      break;
    case 10:
      stepUi = (
        <Lesson6CardsRuleStep
          titleRu="Шаг 4.1 — Презентация"
          cards={block4Cards}
          ruleRu={lesson6RuleBody(content, 'rule_excuse_sorry')}
          onComplete={onStepComplete}
        />
      );
      break;
    case 11:
      stepUi = (
        <Lesson6RuleLetterStep
          titleRu="Шаг 4.2 — Сборка из букв"
          ruleRu={lesson6RuleBody(content, 'rule_contractions')}
          targets={L6_LETTER_4_2}
          onComplete={onStepComplete}
        />
      );
      break;
    case 12:
      stepUi = (
        <Lesson6SpeakSequenceStep
          titleRu="Шаг 4.3 — Произношение"
          phrases={L6_SPEAK_4_3}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 13:
      stepUi = (
        <Lesson6OpenAnswerSituationsStep
          titleRu="Шаг 4.4 — Ситуации"
          items={L6_SITUATION_EXCUSE_SORRY}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 14:
      stepUi = (
        <Lesson6MatchStep titleRu="Шаг 5.1 — Соедините пары" pairs={L6_FINAL_MATCH} onComplete={onStepComplete} />
      );
      break;
    case 15:
      stepUi = (
        <Lesson6PleaseWelcomeSituationsStep
          titleRu="Шаг 5.2 — Ситуация: please"
          items={[L6_TEST_PLEASE_SITUATION]}
          onComplete={onStepComplete}
        />
      );
      break;
    case 16:
      stepUi = (
        <Lesson6OpenAnswerSituationsStep
          titleRu="Шаг 5.3 — Ситуация: извинение"
          items={[L6_TEST_EXCUSE_SITUATION]}
          passThreshold={passThreshold}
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
          <Text style={styles.resultTitle}>6. Thanks — урок завершён</Text>
          <Text style={styles.frog}>🐸 Вы уверенно говорите «спасибо», «пожалуйста» и «извините» по-английски!</Text>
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
      <Text style={styles.title}>6. Thanks</Text>
      <LessonProgressBar stageLabel={STEP_LABELS[stepIndex]} stepIndex={stepIndex} totalSteps={total} />
      <View style={styles.stepWrap} key={`lesson6-step-${stepIndex}`}>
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