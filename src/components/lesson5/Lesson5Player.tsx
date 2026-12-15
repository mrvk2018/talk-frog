import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { LessonProgressBar } from '@/components/lesson/LessonProgressBar';
import { masteryFromScore } from '@/components/lesson/flattenLessonSteps';
import {
  L5_AUDIO_CHOICE,
  L5_BRIDGE_VOCAB,
  L5_IMAGE_GROUP_1,
  L5_IMAGE_GROUP_2,
  L5_IMAGE_GROUP_3,
  L5_MATCH_PAIRS,
  L5_PHRASE_IMAGE_MATCH,
  L5_RULE_1,
  L5_RULE_2,
  L5_RULE_3,
  L5_RULE_4,
  L5_RULE_5,
  L5_RU_TO_EN,
  L5_TEST_DICTATION,
  L5_TEST_IMAGE_PRONOUN,
  LESSON5_PRONOUNS,
} from '@/data/lesson5Content';
import { lessonsProgressService } from '@/services/LessonsProgressService';
import type { ZeroLevelLesson } from '@/types/lesson';
import { colors, floatingShadow, getLessonMasteryColors, radii, spacing } from '@/theme/theme';
import {
  Lesson5AudioChoiceSequenceStep,
  Lesson5BridgeStep,
  Lesson5DictationSequenceStep,
  Lesson5ImagePronounTestStep,
  Lesson5ImageWordMatchStep,
  Lesson5IntroRuleStep,
  Lesson5MatchSpeakStep,
  Lesson5PhraseImageMatchStep,
  Lesson5PronounCardsStep,
  Lesson5RuEnSequenceStep,
} from './Lesson5StepViews';

const STEP_LABELS = [
  'Блок 1 · Teacher Rule 1',
  'Блок 1 · 7 местоимений',
  'Блок 2 · Пары EN–RU',
  'Блок 2 · Аудио-выбор',
  'Блок 2 · Перевод RU→EN',
  'Блок 2 · Картинки 1',
  'Блок 2 · Картинки 2',
  'Блок 2 · Картинки 3',
  'Блок 3 · Мостик',
  'Блок 3 · Картинки и фразы',
  'Блок 4 · Тест: пары',
  'Блок 4 · Тест: диктант',
  'Блок 4 · Тест: картинки',
];

type Props = {
  progressLesson: ZeroLevelLesson;
  passThreshold: number;
  onExit: () => void;
};

export function Lesson5Player({ progressLesson, passThreshold, onExit }: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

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
        <Lesson5IntroRuleStep titleRu="Блок 1 — Местоимения" ruleRu={L5_RULE_1} onComplete={onStepComplete} />
      );
      break;
    case 1:
      stepUi = (
        <Lesson5PronounCardsStep
          titleRu="Карточки местоимений"
          pronouns={LESSON5_PRONOUNS}
          rule2={L5_RULE_2}
          rule3={L5_RULE_3}
          onComplete={onStepComplete}
        />
      );
      break;
    case 2:
      stepUi = (
        <Lesson5MatchSpeakStep titleRu="Шаг 2.1 — Соедините пары" pairs={L5_MATCH_PAIRS} onComplete={onStepComplete} />
      );
      break;
    case 3:
      stepUi = (
        <Lesson5AudioChoiceSequenceStep
          titleRu="Шаг 2.2 — Узнайте по звуку"
          items={L5_AUDIO_CHOICE}
          onComplete={onStepComplete}
        />
      );
      break;
    case 4:
      stepUi = (
        <Lesson5RuEnSequenceStep
          titleRu="Шаг 2.3 — Переведите на английский"
          items={L5_RU_TO_EN}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 5:
      stepUi = (
        <Lesson5ImageWordMatchStep
          titleRu="Шаг 2.4 — Картинка → местоимение"
          items={L5_IMAGE_GROUP_1}
          wordChoices={['she', 'he', 'it']}
          onComplete={onStepComplete}
        />
      );
      break;
    case 6:
      stepUi = (
        <Lesson5ImageWordMatchStep
          titleRu="Шаг 2.5 — Картинка → местоимение"
          items={L5_IMAGE_GROUP_2}
          wordChoices={['she', 'he', 'they']}
          onComplete={onStepComplete}
        />
      );
      break;
    case 7:
      stepUi = (
        <Lesson5ImageWordMatchStep
          titleRu="Шаг 2.6 — Картинка → местоимение"
          items={L5_IMAGE_GROUP_3}
          wordChoices={['I', 'You', 'We']}
          onComplete={onStepComplete}
        />
      );
      break;
    case 8:
      stepUi = (
        <Lesson5BridgeStep
          titleRu="Блок 3 — Тренируем фразы"
          rule4={L5_RULE_4}
          rule5Intro={L5_RULE_5}
          vocab={L5_BRIDGE_VOCAB}
          onComplete={onStepComplete}
        />
      );
      break;
    case 9:
      stepUi = (
        <Lesson5PhraseImageMatchStep
          titleRu="Шаг 3.1 — Картинка и фраза"
          items={L5_PHRASE_IMAGE_MATCH}
          onComplete={onStepComplete}
        />
      );
      break;
    case 10:
      stepUi = (
        <Lesson5MatchSpeakStep titleRu="Тест 1 — Все местоимения" pairs={L5_MATCH_PAIRS} onComplete={onStepComplete} />
      );
      break;
    case 11:
      stepUi = (
        <Lesson5DictationSequenceStep
          titleRu="Тест 2 — Аудио-диктант"
          items={L5_TEST_DICTATION}
          onComplete={onStepComplete}
        />
      );
      break;
    case 12:
      stepUi = (
        <Lesson5ImagePronounTestStep
          titleRu="Тест 3 — Местоимение по картинке"
          items={L5_TEST_IMAGE_PRONOUN}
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
          <Text style={styles.resultTitle}>5. I & U — урок завершён</Text>
          <Text style={styles.frog}>🐸 Вы уверенно различаете I, you, we, they, he, she, it!</Text>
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
      <Text style={styles.title}>5. I & U</Text>
      <LessonProgressBar stageLabel={STEP_LABELS[stepIndex]} stepIndex={stepIndex} totalSteps={total} />
      <View style={styles.stepWrap} key={`lesson5-step-${stepIndex}`}>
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