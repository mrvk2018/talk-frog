import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { LessonProgressBar } from '@/components/lesson/LessonProgressBar';
import { masteryFromScore } from '@/components/lesson/flattenLessonSteps';
import {
  L7_EMOJI_PAIRS,
  L7_AUDIO_PHRASES,
  L7_FINAL_MATCH,
  L7_FULL_DIALOGUES,
  L7_INTRO_RU,
  L7_LETTER_MOODS,
  L7_RU_TO_EN_FLEX,
  L7_WORD_ORDER_DIALOGUES,
  L7_WORD_ORDER_HOW,
} from '@/data/lesson7Content';
import { lesson7PhrasesByIds, lesson7RuleBody } from '@/data/lesson7DefaultStructuredContent';
import { lessonStructuredContentService } from '@/services/LessonStructuredContentService';
import { lessonsProgressService } from '@/services/LessonsProgressService';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';
import type { ZeroLevelLesson } from '@/types/lesson';
import { colors, floatingShadow, getLessonMasteryColors, radii, spacing } from '@/theme/theme';
import {
  Lesson7CardsRuleStep,
  Lesson7DialogueSpeakSequenceStep,
  Lesson7EmojiMatchAudioStep,
  Lesson7FinalAiDialogueStep,
  Lesson7IntroCardStep,
  Lesson7LetterSequenceStep,
  Lesson7MatchStep,
  Lesson7RuleRuEnStep,
  Lesson7SpeakStep,
  Lesson7WordOrderSequenceStep,
  Lesson7WordOrderStep,
} from './Lesson7StepViews';

const STEP_LABELS = [
  'Шаг 1.1 · How are you?',
  'Шаг 1.2 · Сборка вопроса',
  'Шаг 1.3 · Произношение',
  'Шаг 2.1 · Четыре ответа',
  'Шаг 2.2 · Слова из букв',
  'Шаг 2.3 · Эмодзи и аудио',
  'Шаг 2.4 · I\'m + перевод',
  'Шаг 3.1 · And you?',
  'Шаг 3.2 · Полный ответ',
  'Шаг 3.3 · Сборка слов',
  'Шаг 4 · Итоговый тест',
];

const FINAL_INSTRUCTION =
  'Послушайте вопрос и полностью ответьте на него на английском, спросив в ответ, как дела (можно использовать I am или I\'m, с thank you или без, а в конце And you? или How are you?).';

type Props = {
  progressLesson: ZeroLevelLesson;
  passThreshold: number;
  onExit: () => void;
};

export function Lesson7Player({ progressLesson, passThreshold, onExit }: Props) {
  const [content, setContent] = useState<LessonCardsStructuredContent>(() =>
    lessonStructuredContentService.getLesson('z7') as LessonCardsStructuredContent,
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [subStep, setSubStep] = useState<'match' | 'ai'>('match');
  const [scores, setScores] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    lessonStructuredContentService.hydrate().then(() => {
      setContent(lessonStructuredContentService.getLesson('z7') as LessonCardsStructuredContent);
    });
  }, []);

  const howCard = useMemo(() => lesson7PhrasesByIds(content, ['how_are_you'])[0], [content]);
  const responseCards = useMemo(
    () => lesson7PhrasesByIds(content, ['i_am_ok', 'i_am_fine', 'i_am_great', 'i_am_tired']),
    [content],
  );
  const andYouCard = useMemo(() => lesson7PhrasesByIds(content, ['and_you'])[0], [content]);
  const dialogues = useMemo(
    () =>
      ['d1', 'd2', 'd3', 'd4'].map((id) => {
        const list = lesson7PhrasesByIds(content, [id]);
        return list[0] ?? L7_FULL_DIALOGUES.find((d) => d.id === id)!;
      }),
    [content],
  );

  const total = STEP_LABELS.length;
  const avgPercent = useMemo(() => {
    if (!scores.length) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }, [scores]);

  const onStepComplete = useCallback(
    (scorePercent: number) => {
      if (stepIndex === 10 && subStep === 'match') {
        setScores((prev) => [...prev, scorePercent]);
        setSubStep('ai');
        return;
      }
      setScores((prev) => [...prev, scorePercent]);
      if (stepIndex >= total - 1) setFinished(true);
      else {
        setStepIndex((i) => i + 1);
        if (stepIndex + 1 === 10) setSubStep('match');
      }
    },
    [stepIndex, subStep, total],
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
        <Lesson7IntroCardStep
          titleRu="Шаг 1.1 — Презентация вопроса"
          introRu={L7_INTRO_RU}
          card={howCard}
          ruleRu={lesson7RuleBody(content, 'rule_how')}
          onComplete={onStepComplete}
        />
      );
      break;
    case 1:
      stepUi = (
        <Lesson7WordOrderStep titleRu="Шаг 1.2 — Сборка вопроса" task={L7_WORD_ORDER_HOW} onComplete={onStepComplete} />
      );
      break;
    case 2:
      stepUi = (
        <Lesson7SpeakStep
          titleRu="Шаг 1.3 — Произношение вопроса"
          phrase="How are you?"
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 3:
      stepUi = (
        <Lesson7CardsRuleStep
          titleRu="Шаг 2.1 — Презентация ответов"
          cards={responseCards}
          ruleRu={lesson7RuleBody(content, 'rule_responses')}
          onComplete={onStepComplete}
        />
      );
      break;
    case 4:
      stepUi = (
        <Lesson7LetterSequenceStep
          titleRu="Шаг 2.2 — Сборка слов из букв"
          targets={L7_LETTER_MOODS}
          onComplete={onStepComplete}
        />
      );
      break;
    case 5:
      stepUi = (
        <Lesson7EmojiMatchAudioStep
          titleRu="Шаг 2.3"
          pairs={L7_EMOJI_PAIRS}
          audioPhrases={L7_AUDIO_PHRASES}
          onComplete={onStepComplete}
        />
      );
      break;
    case 6:
      stepUi = (
        <Lesson7RuleRuEnStep
          titleRu="Шаг 2.4 — Перевод с русского"
          ruleRu={lesson7RuleBody(content, 'rule_im')}
          items={L7_RU_TO_EN_FLEX}
          onComplete={onStepComplete}
        />
      );
      break;
    case 7:
      stepUi = (
        <Lesson7IntroCardStep
          titleRu="Шаг 3.1 — Встречный вопрос"
          card={andYouCard}
          ruleRu={lesson7RuleBody(content, 'rule_and_you')}
          onComplete={onStepComplete}
        />
      );
      break;
    case 8:
      stepUi = (
        <Lesson7DialogueSpeakSequenceStep
          titleRu="Шаг 3.2 — Полный ответ (слушаем и говорим)"
          dialogues={dialogues}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
      break;
    case 9:
      stepUi = (
        <Lesson7WordOrderSequenceStep
          titleRu="Шаг 3.3 — Сборка полного ответа"
          tasks={L7_WORD_ORDER_DIALOGUES}
          onComplete={onStepComplete}
        />
      );
      break;
    case 10:
      stepUi =
        subStep === 'match' ? (
          <Lesson7MatchStep titleRu="Шаг 4.1 — Соедините пары" pairs={L7_FINAL_MATCH} onComplete={onStepComplete} />
        ) : (
          <Lesson7FinalAiDialogueStep
            titleRu="Шаг 4.2 — Живой ответ на How are you?"
            instructionRu={FINAL_INSTRUCTION}
            passThreshold={passThreshold}
            onComplete={onStepComplete}
          />
        );
      break;
    default:
      stepUi = null;
  }

  const progressLabel =
    stepIndex === 10 && subStep === 'ai' ? 'Шаг 4.2 · Живой диалог' : STEP_LABELS[stepIndex];

  if (finished) {
    const mastery = masteryFromScore(avgPercent, passThreshold);
    const masteryColors = getLessonMasteryColors(mastery);
    return (
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
        <View style={[styles.result, floatingShadow, { borderColor: masteryColors.stroke }]}>
          <Text style={styles.resultTitle}>7. I&apos;m OK — урок завершён</Text>
          <Text style={styles.frog}>🐸 Вы умеете спросить How are you? и ответить с And you?</Text>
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
      <Text style={styles.title}>7. I&apos;m OK</Text>
      <LessonProgressBar stageLabel={progressLabel} stepIndex={stepIndex} totalSteps={total} />
      <View style={styles.stepWrap} key={`lesson7-step-${stepIndex}-${subStep}`}>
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