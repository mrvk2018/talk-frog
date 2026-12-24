import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { LessonProgressBar } from '@/components/lesson/LessonProgressBar';
import { masteryFromScore } from '@/components/lesson/flattenLessonSteps';
import {
  L8_AUDIO_DIGIT_QUIZ,
  L8_COMPOUND_EXAMPLES,
  L8_DIGIT_MATCH_ROUND_1,
  L8_DIGIT_MATCH_ROUND_2,
  L8_FINAL_MATCH_1,
  L8_FINAL_MATCH_2,
  L8_I_AM_AGE_RU,
  L8_INTRO_RU,
  L8_NUMBER_RECAP_SECTIONS,
  L8_QUESTION_MATCH,
  L8_RESPONSE_MATCH,
  L8_FINAL_TEST_HOW_OLD_QUESTION,
  L8_FINAL_TEST_PRONOUN_STARTER,
  L8_SITUATION_ANSWERS,
  L8_SITUATION_QUESTIONS,
  L8_WORD_ORDER_HOW,
  lesson8AcceptIamAge,
} from '@/data/lesson8Content';
import { lesson8PhrasesByIds, lesson8RuleBody } from '@/data/lesson8DefaultStructuredContent';
import { lessonStructuredContentService } from '@/services/LessonStructuredContentService';
import { lessonsProgressService } from '@/services/LessonsProgressService';
import type { LessonCardsStructuredContent } from '@/types/lessonStructured';
import type { ZeroLevelLesson } from '@/types/lesson';
import { colors, floatingShadow, getLessonMasteryColors, radii, spacing } from '@/theme/theme';
import {
  Lesson8AnswerChoiceSituationsStep,
  Lesson8CardsRulesStep,
  Lesson8CompoundRuleStep,
  Lesson8DigitAudioQuizStep,
  Lesson8DigitWordMatchStep,
  Lesson8HowAreYouRecallStep,
  Lesson8HowOldSituationsStep,
  Lesson8IamAgeSequenceStep,
  Lesson8IntroCardStep,
  Lesson8MatchStep,
  Lesson8NumberRecapStep,
  Lesson8OwnAgeStep,
  Lesson8QuestionSpeakStep,
  Lesson8WordOrderStep,
} from './Lesson8StepViews';
import { speakBritish } from '@/utils/speech';
import { typedAnswerUsesWordsOnly } from '@/utils/englishNumberWords';
import { lessonCard } from '@/components/lesson/lessonStyles';
import { PronunciationPracticeBlock } from '@/components/lesson/PronunciationPracticeBlock';
import { TextInput } from 'react-native';

const STEP_LABELS = [
  'Шаг 1.1 · How old are you?',
  'Шаг 1.2 · Сборка вопроса',
  'Шаг 1.3 · Вопрос вслух',
  'Шаг 2.1 · Повторение чисел',
  'Шаг 2.2 · Цифра и слово',
  'Шаг 2.3 · Двузначные числа',
  'Шаг 2.4 · Аудирование',
  'Шаг 3.1 · I am…',
  'Шаг 3.2 · Мне … лет',
  'Шаг 3.3 · Свой возраст',
  'Шаг 4.1 · How old is…?',
  'Шаг 4.2 · Пары вопросов',
  'Шаг 4.3 · Ситуации-вопрос',
  'Шаг 5.1 · She/He/It/They',
  'Шаг 5.2 · Пары ответов',
  'Шаг 5.3 · Ситуации-ответ',
  'Шаг 6 · Итоговый тест',
];

type FinalPhase = 'm1' | 'm2' | 'age_digit' | 'age_words' | 'lesson7_recall' | 'final_sit_q' | 'final_sit_a';

type Props = {
  progressLesson: ZeroLevelLesson;
  passThreshold: number;
  onExit: () => void;
};

function Lesson8FinalAgeAnswerStep({
  titleRu,
  age,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  age: number;
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [spoken, setSpoken] = useState('');
  const [typed, setTyped] = useState('');
  const [warn, setWarn] = useState('');

  const check = () => {
    const raw = spoken.trim() || typed.trim();
    if (typed.trim() && !typedAnswerUsesWordsOnly(typed)) {
      setWarn('В письменном ответе используйте только слова (без цифр).');
      return;
    }
    if (lesson8AcceptIamAge(raw, age, passThreshold)) onComplete(100);
    else setWarn('Ответ: I am / I\'m + возраст словами (в голосе можно цифрой).');
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <FloatingButton title="🔊 How old are you?" tone="blue" size="hero" onPress={() => speakBritish('How old are you?')} />
      <Text style={lessonCard.instructions}>
        Полный ответ о возрасте {age}. В тексте — строго словами; вслух — слова или цифра.
      </Text>
      <PronunciationPracticeBlock
        expectedText={`I am ${age}`}
        passThreshold={passThreshold}
        onSpokenTextChange={setSpoken}
      />
      <TextInput value={typed} onChangeText={setTyped} placeholder="I am twenty…" style={lessonCard.input} />
      {warn ? <Text style={{ color: '#C62828', fontWeight: '700', textAlign: 'center' }}>{warn}</Text> : null}
      <FloatingButton title="Проверить" tone="green" onPress={check} disabled={!spoken.trim() && !typed.trim()} />
    </View>
  );
}

export function Lesson8Player({ progressLesson, passThreshold, onExit }: Props) {
  const [content, setContent] = useState<LessonCardsStructuredContent>(() =>
    lessonStructuredContentService.getLesson('z8') as LessonCardsStructuredContent,
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [finalPhase, setFinalPhase] = useState<FinalPhase>('m1');
  const [savedAge, setSavedAge] = useState<number | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    lessonStructuredContentService.hydrate().then(() => {
      setContent(lessonStructuredContentService.getLesson('z8') as LessonCardsStructuredContent);
    });
  }, []);

  const howCard = useMemo(() => lesson8PhrasesByIds(content, ['how_old_you'])[0], [content]);
  const iAmCard = useMemo(() => lesson8PhrasesByIds(content, ['i_am'])[0], [content]);
  const howVariants = useMemo(
    () => lesson8PhrasesByIds(content, ['how_old_she', 'how_old_he', 'how_old_it', 'how_old_they']),
    [content],
  );
  const pronounResponses = useMemo(
    () => lesson8PhrasesByIds(content, ['she_is', 'he_is', 'it_is', 'they_are']),
    [content],
  );

  const total = STEP_LABELS.length;
  const avgPercent = useMemo(() => {
    if (!scores.length) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }, [scores]);

  const onStepComplete = useCallback(
    (scorePercent: number) => {
      if (stepIndex === 16) {
        if (finalPhase === 'm1') {
          setScores((prev) => [...prev, scorePercent]);
          setFinalPhase('m2');
          return;
        }
        if (finalPhase === 'm2') {
          setScores((prev) => [...prev, scorePercent]);
          setFinalPhase('age_digit');
          return;
        }
        if (finalPhase === 'age_digit') {
          setScores((prev) => [...prev, scorePercent]);
          setFinalPhase('age_words');
          return;
        }
        if (finalPhase === 'age_words') {
          setScores((prev) => [...prev, scorePercent]);
          setFinalPhase('lesson7_recall');
          return;
        }
        if (finalPhase === 'lesson7_recall') {
          setScores((prev) => [...prev, scorePercent]);
          setFinalPhase('final_sit_q');
          return;
        }
        if (finalPhase === 'final_sit_q') {
          setScores((prev) => [...prev, scorePercent]);
          setFinalPhase('final_sit_a');
          return;
        }
        setScores((prev) => [...prev, scorePercent]);
        setFinished(true);
        return;
      }

      setScores((prev) => [...prev, scorePercent]);
      if (stepIndex >= total - 1) setFinished(true);
      else setStepIndex((i) => i + 1);
    },
    [stepIndex, finalPhase, total],
  );

  const saveAndLeave = async () => {
    setSaving(true);
    const mastery = masteryFromScore(avgPercent, passThreshold);
    await lessonsProgressService.updateMastery(progressLesson.id, mastery, avgPercent);
    setSaving(false);
    onExit();
  };

  let stepUi: ReactNode = null;

  if (stepIndex === 0) {
    stepUi = (
      <Lesson8IntroCardStep
        titleRu="Шаг 1.1 — Презентация вопроса"
        introRu={L8_INTRO_RU}
        card={howCard}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 1) {
    stepUi = (
      <Lesson8WordOrderStep titleRu="Шаг 1.2 — Сборка вопроса" task={L8_WORD_ORDER_HOW} onComplete={onStepComplete} />
    );
  } else if (stepIndex === 2) {
    stepUi = (
      <Lesson8QuestionSpeakStep
        titleRu="Шаг 1.3 — Произношение вопроса"
        phrase="How old are you?"
        passThreshold={passThreshold}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 3) {
    stepUi = (
      <Lesson8NumberRecapStep
        titleRu="Шаг 2.1 — Повторение чисел"
        sections={L8_NUMBER_RECAP_SECTIONS}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 4) {
    stepUi = <Lesson8DigitMatchTwoRounds onComplete={onStepComplete} />;
  } else if (stepIndex === 5) {
    stepUi = (
      <Lesson8CompoundRuleStep
        titleRu="Шаг 2.3 — Двузначные числа"
        ruleRu={lesson8RuleBody(content, 'rule_compound')}
        examples={L8_COMPOUND_EXAMPLES}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 6) {
    stepUi = (
      <Lesson8DigitAudioQuizStep
        titleRu="Шаг 2.4 — Аудирование чисел"
        items={L8_AUDIO_DIGIT_QUIZ}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 7) {
    stepUi = (
      <Lesson8CardsRulesStep
        titleRu="Шаг 3.1 — Ответ I am…"
        cards={[iAmCard]}
        rules={[lesson8RuleBody(content, 'rule_i_am_1'), lesson8RuleBody(content, 'rule_i_am_2')]}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 8) {
    stepUi = (
      <Lesson8IamAgeSequenceStep
        titleRu="Шаг 3.2 — Мне … лет"
        items={L8_I_AM_AGE_RU}
        passThreshold={passThreshold}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 9) {
    stepUi = <Lesson8OwnAgeStep titleRu="Шаг 3.3 — Свой возраст" passThreshold={passThreshold} onComplete={onStepComplete} />;
  } else if (stepIndex === 10) {
    stepUi = (
      <Lesson8CardsRulesStep
        titleRu="Шаг 4.1 — Варианты How old…?"
        cards={howVariants}
        rules={[lesson8RuleBody(content, 'rule_how_variants')]}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 11) {
    stepUi = <Lesson8MatchStep titleRu="Шаг 4.2 — Соедините вопросы" pairs={L8_QUESTION_MATCH} onComplete={onStepComplete} />;
  } else if (stepIndex === 12) {
    stepUi = (
      <Lesson8HowOldSituationsStep
        titleRu="Шаг 4.3 — Выбор вопроса"
        items={L8_SITUATION_QUESTIONS}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 13) {
    stepUi = (
      <Lesson8CardsRulesStep
        titleRu="Шаг 5.1 — Ответы местоимениями"
        cards={pronounResponses}
        rules={[lesson8RuleBody(content, 'rule_pronoun_ans')]}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 14) {
    stepUi = <Lesson8MatchStep titleRu="Шаг 5.2 — Соедините ответы" pairs={L8_RESPONSE_MATCH} onComplete={onStepComplete} />;
  } else if (stepIndex === 15) {
    stepUi = (
      <Lesson8AnswerChoiceSituationsStep
        titleRu="Шаг 5.3 — Выбор ответа"
        items={L8_SITUATION_ANSWERS}
        onComplete={onStepComplete}
      />
    );
  } else if (stepIndex === 16) {
    if (finalPhase === 'm1') {
      stepUi = <Lesson8MatchStep titleRu="Шаг 6.1 · Пары (1/2)" pairs={L8_FINAL_MATCH_1} onComplete={onStepComplete} />;
    } else if (finalPhase === 'm2') {
      stepUi = <Lesson8MatchStep titleRu="Шаг 6.1 · Пары (2/2)" pairs={L8_FINAL_MATCH_2} onComplete={onStepComplete} />;
    } else if (finalPhase === 'age_digit') {
      stepUi = (
        <Lesson8FinalAgeDigitStep
          titleRu="Шаг 6.2 · Ваш возраст"
          onSaved={(n) => {
            setSavedAge(n);
            onStepComplete(100);
          }}
        />
      );
    } else if (finalPhase === 'age_words') {
      stepUi = (
        <Lesson8FinalAgeAnswerStep
          titleRu="Шаг 6.2 · Ответ словами"
          age={savedAge ?? 20}
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
    } else if (finalPhase === 'lesson7_recall') {
      stepUi = (
        <Lesson8HowAreYouRecallStep
          titleRu="Шаг 6.3 · Повторение урока 7"
          passThreshold={passThreshold}
          onComplete={onStepComplete}
        />
      );
    } else if (finalPhase === 'final_sit_q') {
      stepUi = (
        <Lesson8HowOldSituationsStep
          titleRu="Шаг 6.4 · Вопрос How old…?"
          items={[L8_FINAL_TEST_HOW_OLD_QUESTION]}
          onComplete={onStepComplete}
        />
      );
    } else {
      stepUi = (
        <Lesson8AnswerChoiceSituationsStep
          titleRu="Шаг 6.4 · Ответ She/He/It/They"
          items={[L8_FINAL_TEST_PRONOUN_STARTER]}
          onComplete={onStepComplete}
        />
      );
    }
  }

  const progressLabel =
    stepIndex === 16
      ? finalPhase.startsWith('m')
        ? 'Шаг 6.1 · Итог: пары'
        : finalPhase.startsWith('age')
          ? 'Шаг 6.2 · Итог: возраст'
          : finalPhase === 'lesson7_recall'
            ? 'Шаг 6.3 · Как дела?'
            : 'Шаг 6.4 · Контроль ситуаций'
      : STEP_LABELS[stepIndex];

  if (finished) {
    const mastery = masteryFromScore(avgPercent, passThreshold);
    const masteryColors = getLessonMasteryColors(mastery);
    return (
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
        <View style={[styles.result, floatingShadow, { borderColor: masteryColors.stroke }]}>
          <Text style={styles.resultTitle}>8. I&apos;m 20 — урок завершён</Text>
          <Text style={styles.frog}>🐸 Вы умеете спрашивать и отвечать How old…? с числами!</Text>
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
      <Text style={styles.title}>8. I&apos;m 20</Text>
      <LessonProgressBar stageLabel={progressLabel} stepIndex={stepIndex} totalSteps={total} />
      <View style={styles.stepWrap} key={`lesson8-${stepIndex}-${finalPhase}`}>
        {stepUi}
      </View>
    </ScrollView>
  );
}

function Lesson8DigitMatchTwoRounds({ onComplete }: { onComplete: (score: number) => void }) {
  const [round, setRound] = useState(0);
  const [scores, setScores] = useState<number[]>([]);

  const onRound = (s: number) => {
    const next = [...scores, s];
    if (round >= 1) {
      onComplete(Math.round(next.reduce((a, b) => a + b, 0) / next.length));
    } else {
      setScores(next);
      setRound(1);
    }
  };

  return (
    <Lesson8DigitWordMatchStep
      titleRu={round === 0 ? 'Шаг 2.2 — Раунд 1' : 'Шаг 2.2 — Раунд 2'}
      pairs={round === 0 ? L8_DIGIT_MATCH_ROUND_1 : L8_DIGIT_MATCH_ROUND_2}
      onComplete={onRound}
    />
  );
}

function Lesson8FinalAgeDigitStep({
  titleRu,
  onSaved,
}: {
  titleRu: string;
  onSaved: (age: number) => void;
}) {
  const [age, setAge] = useState('');
  const [warn, setWarn] = useState('');

  const submit = () => {
    const n = parseInt(age, 10);
    if (!Number.isInteger(n) || n < 1 || n > 120) {
      setWarn('Введите целое число от 1 до 120');
      return;
    }
    onSaved(n);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <TextInput value={age} onChangeText={setAge} keyboardType="number-pad" style={lessonCard.input} placeholder="Возраст" />
      {warn ? <Text style={{ color: '#C62828', fontWeight: '700' }}>{warn}</Text> : null}
      <FloatingButton title="Далее →" tone="green" onPress={submit} />
    </View>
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