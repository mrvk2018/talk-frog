import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { lessonCard } from '@/components/lesson/lessonStyles';
import { PronunciationPracticeBlock } from '@/components/lesson/PronunciationPracticeBlock';
import { Lesson4WordOrderBuild, type WordOrderTask } from '@/components/lesson4/Lesson4WordOrderBuild';
import { Lesson3TeacherRule } from '@/components/lesson3/Lesson3TeacherRule';
import { Lesson3LetterSequenceStep } from '@/components/lesson3/Lesson3StepViews';
import { shuffleArray } from '@/components/lesson3/lesson3Utils';
import { Lesson6MatchStep } from '@/components/lesson6/Lesson6StepViews';
import type { Lesson7Phrase } from '@/data/lesson7Content';
import { lesson7AnswerAccepted } from '@/data/lesson7Content';
import { aiTutorService } from '@/services/AiTutorService';
import type { TutorResult } from '@/services/AiTutorService';
import { speakBritish } from '@/utils/speech';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';

export function Lesson7IntroCardStep({
  titleRu,
  introRu,
  card,
  ruleRu,
  onComplete,
}: {
  titleRu: string;
  introRu?: string;
  card: Lesson7Phrase;
  ruleRu: string;
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      {introRu ? (
        <View style={styles.introCallout}>
          <Text style={styles.introText}>{introRu}</Text>
        </View>
      ) : null}
      <View style={[styles.lineCard, floatingShadow]}>
        <Text style={styles.lineEn}>{card.english}</Text>
        <Text style={styles.ipa}>{card.ipa}</Text>
        <Text style={styles.lineRu}>{card.russian}</Text>
        <FloatingButton title="🔊 UK" tone="blue" onPress={() => speakBritish(card.speak ?? card.english)} />
      </View>
      <Lesson3TeacherRule title="Teacher Rule" bodyRu={ruleRu} />
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson7CardsRuleStep({
  titleRu,
  cards,
  ruleRu,
  onComplete,
}: {
  titleRu: string;
  cards: Lesson7Phrase[];
  ruleRu: string;
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      {cards.map((c) => (
        <View key={c.id} style={[styles.lineCard, floatingShadow]}>
          <Text style={styles.lineEn}>{c.english}</Text>
          <Text style={styles.ipa}>{c.ipa}</Text>
          <Text style={styles.lineRu}>{c.russian}</Text>
          <FloatingButton title="🔊 UK" tone="blue" onPress={() => speakBritish(c.speak ?? c.english)} />
        </View>
      ))}
      <Lesson3TeacherRule title="Teacher Rule" bodyRu={ruleRu} />
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson7WordOrderStep({
  titleRu,
  task,
  onComplete,
}: {
  titleRu: string;
  task: WordOrderTask;
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Lesson4WordOrderBuild titleRu={titleRu} task={task} onComplete={onComplete} />
    </View>
  );
}

export function Lesson7WordOrderSequenceStep({
  titleRu,
  tasks,
  onComplete,
}: {
  titleRu: string;
  tasks: WordOrderTask[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const task = tasks[idx];

  const onOne = (score: number) => {
    const next = [...scores, score];
    if (idx >= tasks.length - 1) {
      onComplete(Math.round(next.reduce((a, b) => a + b, 0) / next.length));
    } else {
      setScores(next);
      setIdx((i) => i + 1);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Lesson4WordOrderBuild key={`${idx}-${task.canonical}`} titleRu={titleRu} task={task} onComplete={onOne} />
      <Text style={lessonCard.hint}>
        {idx + 1} / {tasks.length}
      </Text>
    </View>
  );
}

export { Lesson3LetterSequenceStep as Lesson7LetterSequenceStep };

export function Lesson7SpeakStep({
  titleRu,
  phrase,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  phrase: string;
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={styles.lineEn}>{phrase}</Text>
      <FloatingButton title="🔊 Эталон UK" tone="blue" onPress={() => speakBritish(phrase)} />
      <PronunciationPracticeBlock
        expectedText={phrase}
        passThreshold={passThreshold}
        onScore={(s) => onComplete(s.similarityPercent)}
      />
    </View>
  );
}

export function Lesson7EmojiMatchAudioStep({
  titleRu,
  pairs,
  audioPhrases,
  onComplete,
}: {
  titleRu: string;
  pairs: { id: string; en: string; emoji: string; label: string }[];
  audioPhrases: string[];
  onComplete: (score: number) => void;
}) {
  const [phase, setPhase] = useState<'match' | 'audio'>('match');
  const [matchScore, setMatchScore] = useState(0);

  const onMatchDone = (score: number) => {
    setMatchScore(score);
    setPhase('audio');
  };

  if (phase === 'match') {
    return <Lesson7EmojiMatchStep titleRu={`${titleRu} — пары`} pairs={pairs} onComplete={onMatchDone} />;
  }

  return (
    <Lesson7FourPhraseAudioStep
      titleRu={`${titleRu} — аудирование`}
      phrases={audioPhrases}
      onComplete={(audioScore) => onComplete(Math.round((matchScore + audioScore) / 2))}
    />
  );
}

function Lesson7EmojiMatchStep({
  titleRu,
  pairs,
  onComplete,
}: {
  titleRu: string;
  pairs: { id: string; en: string; emoji: string; label: string }[];
  onComplete: (score: number) => void;
}) {
  const [left, setLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const rightSide = useMemo(
    () => shuffleArray(pairs.map((p) => ({ id: p.id, emoji: p.emoji, label: p.label })), pairs.map((p) => p.id).join(',')),
    [pairs],
  );
  const leftEn = useMemo(
    () => shuffleArray(pairs.map((p) => ({ id: p.id, en: p.en })), 'en'),
    [pairs],
  );

  const tryRight = (id: string) => {
    if (!left || matched.has(id)) return;
    if (left === id) {
      const n = new Set(matched);
      n.add(id);
      setMatched(n);
      setLeft(null);
      if (n.size >= pairs.length) setTimeout(() => onComplete(100), 400);
    } else setLeft(null);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={lessonCard.instructions}>Соедините фразу с эмодзи состояния.</Text>
      <View style={styles.cols}>
        <View style={styles.col}>
          {leftEn.map((p) => (
            <Pressable
              key={p.id}
              disabled={matched.has(p.id)}
              onPress={() => setLeft(p.id)}
              style={[styles.tileRu, floatingShadow, matched.has(p.id) && styles.tileOkRu, left === p.id && styles.tileOn]}
            >
              <Text style={styles.tileTextRu}>{p.en}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.col}>
          {rightSide.map((r) => (
            <Pressable
              key={r.id}
              disabled={matched.has(r.id)}
              onPress={() => tryRight(r.id)}
              style={[styles.emojiTile, floatingShadow, matched.has(r.id) && styles.tileOk]}
            >
              <Text style={styles.emojiBig}>{r.emoji}</Text>
              <Text style={styles.emojiLabel}>{r.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

function Lesson7FourPhraseAudioStep({
  titleRu,
  phrases,
  onComplete,
}: {
  titleRu: string;
  phrases: string[];
  onComplete: (score: number) => void;
}) {
  const order = useMemo(() => shuffleArray(phrases, 'l7audio'), [phrases]);
  const choices = phrases;
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const current = order[idx];

  const pick = (phrase: string) => {
    const hit = phrase === current;
    const next = correct + (hit ? 1 : 0);
    setCorrect(next);
    if (idx >= order.length - 1) {
      onComplete(Math.round((next / order.length) * 100));
    } else setIdx((i) => i + 1);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <FloatingButton title="🔊 Прослушать" tone="blue" size="hero" onPress={() => speakBritish(current)} />
      {choices.map((c) => (
        <FloatingButton key={c} title={c} tone="green" onPress={() => pick(c)} />
      ))}
      <Text style={lessonCard.hint}>
        {idx + 1} / {order.length}
      </Text>
    </View>
  );
}

export function Lesson7RuleRuEnStep({
  titleRu,
  ruleRu,
  items,
  onComplete,
}: {
  titleRu: string;
  ruleRu: string;
  items: { id: string; ru: string; accepted: string[] }[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [hits, setHits] = useState(0);
  const [spoken, setSpoken] = useState('');
  const [typed, setTyped] = useState('');
  const [bad, setBad] = useState(false);
  const item = items[idx];

  const check = () => {
    const raw = spoken.trim() || typed.trim();
    if (!raw) return;
    if (lesson7AnswerAccepted(raw, item.accepted)) {
      const next = hits + 1;
      setHits(next);
      setSpoken('');
      setTyped('');
      if (idx >= items.length - 1) {
        onComplete(Math.round((next / items.length) * 100));
      } else setIdx((i) => i + 1);
    } else {
      setBad(true);
      setTimeout(() => setBad(false), 700);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Lesson3TeacherRule title="Teacher Rule" bodyRu={ruleRu} />
      <Text style={styles.quizRu}>{item.ru}</Text>
      <PronunciationPracticeBlock
        key={item.id}
        expectedText={item.accepted[0]}
        passThreshold={70}
        label="Скажите по-английски"
        onSpokenTextChange={setSpoken}
      />
      <TextInput
        value={typed}
        onChangeText={setTyped}
        placeholder="Или введите ответ…"
        style={lessonCard.input}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {bad ? <Text style={styles.feedbackBad}>Попробуйте I am … или I&apos;m …</Text> : null}
      <FloatingButton title="Проверить" tone="green" onPress={check} disabled={!spoken.trim() && !typed.trim()} />
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson7DialogueSpeakSequenceStep({
  titleRu,
  dialogues,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  dialogues: Lesson7Phrase[];
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const d = dialogues[idx];

  const onScore = (pct: number) => {
    const next = [...scores, pct];
    if (idx >= dialogues.length - 1) {
      onComplete(Math.round(next.reduce((a, b) => a + b, 0) / next.length));
    } else {
      setScores(next);
      setIdx((i) => i + 1);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <View style={[styles.lineCard, floatingShadow]}>
        <Text style={styles.lineEn}>{d.english}</Text>
        <Text style={styles.ipa}>{d.ipa}</Text>
        <Text style={styles.lineRu}>{d.russian}</Text>
        <FloatingButton title="🔊 UK" tone="blue" onPress={() => speakBritish(d.speak ?? d.english)} />
      </View>
      <PronunciationPracticeBlock
        key={d.id}
        expectedText={d.speak ?? d.english}
        passThreshold={passThreshold}
        onScore={(s) => onScore(s.similarityPercent)}
      />
      <Text style={lessonCard.hint}>
        {idx + 1} / {dialogues.length}
      </Text>
    </View>
  );
}

export function Lesson7FinalAiDialogueStep({
  titleRu,
  instructionRu,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  instructionRu: string;
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [spoken, setSpoken] = useState('');
  const [typed, setTyped] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<(TutorResult & { passed: boolean }) | null>(null);

  const submit = async () => {
    const text = spoken.trim() || typed.trim();
    if (!text || loading) return;
    setLoading(true);
    try {
      const res = await aiTutorService.evaluateLesson7HowAreYouResponse(text, passThreshold);
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  const finish = () => {
    if (!result) return;
    onComplete(result.passed ? Math.max(result.finalScorePercent, passThreshold) : Math.min(result.finalScorePercent, passThreshold - 1));
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <View style={styles.instructionCallout}>
        <Text style={styles.instructionText}>{instructionRu}</Text>
      </View>
      <FloatingButton title="🔊 How are you?" tone="blue" size="hero" onPress={() => speakBritish('How are you?')} />
      <PronunciationPracticeBlock
        expectedText="I am fine, thank you. And you?"
        passThreshold={passThreshold}
        label="Ваш полный ответ"
        onSpokenTextChange={setSpoken}
      />
      <TextInput
        value={typed}
        onChangeText={setTyped}
        placeholder="Или введите ответ целиком…"
        style={lessonCard.input}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {loading ? (
        <View style={styles.loadingRow}>
          <ActivityIndicator color={colors.greenDark} />
          <Text style={lessonCard.hint}>Проверяем ответ…</Text>
        </View>
      ) : null}
      {result ? (
        <View style={[styles.aiCard, floatingShadow]}>
          <Text style={styles.aiScore}>Оценка: {result.finalScorePercent}%</Text>
          <Text style={styles.aiBody}>{result.feedbackRu}</Text>
          <Text style={styles.aiTip}>{result.tipRu}</Text>
          <Text style={styles.aiHint}>
            {result.usedCloud ? 'Проверка Gemini' : 'Локальная проверка (офлайн)'}
          </Text>
        </View>
      ) : null}
      {!result ? (
        <FloatingButton title="Отправить на проверку" tone="green" onPress={submit} disabled={!spoken.trim() && !typed.trim()} />
      ) : (
        <FloatingButton title={result.passed ? 'Завершить тест ✓' : 'Понятно, продолжить'} tone="green" onPress={finish} />
      )}
    </View>
  );
}

export { Lesson6MatchStep as Lesson7MatchStep };

const styles = StyleSheet.create({
  introCallout: {
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.greenDark,
    padding: spacing.md,
  },
  introText: { fontSize: 15, fontWeight: '600', lineHeight: 22, color: colors.textPrimary },
  lineCard: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.greenDark,
    padding: spacing.md,
    gap: spacing.xs,
  },
  lineEn: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  ipa: { fontSize: 15, fontWeight: '700', color: colors.blueDark },
  lineRu: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
  quizRu: { fontSize: 17, fontWeight: '800', color: colors.textPrimary, textAlign: 'center' },
  feedbackBad: { fontSize: 14, fontWeight: '800', color: '#C62828', textAlign: 'center' },
  cols: { flexDirection: 'row', gap: spacing.md },
  col: { flex: 1, gap: spacing.sm },
  tileRu: {
    borderWidth: 2,
    borderColor: colors.greenDark,
    borderRadius: radii.md,
    padding: spacing.sm,
    backgroundColor: colors.backgroundAlt,
  },
  tileTextRu: { fontWeight: '700', color: colors.textPrimary, fontSize: 12 },
  emojiTile: {
    borderWidth: 2,
    borderColor: colors.blueDark,
    borderRadius: radii.md,
    padding: spacing.sm,
    backgroundColor: colors.blue,
    alignItems: 'center',
  },
  emojiBig: { fontSize: 32 },
  emojiLabel: { fontSize: 11, fontWeight: '700', color: colors.textOnBrand, textAlign: 'center' },
  tileOk: { backgroundColor: colors.mastery.good, borderColor: colors.mastery.goodBorder },
  tileOkRu: { backgroundColor: colors.mastery.good, borderColor: colors.mastery.goodBorder },
  tileOn: { borderColor: colors.black, borderWidth: 3 },
  instructionCallout: {
    backgroundColor: colors.blue,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.blueDarker,
    padding: spacing.sm,
  },
  instructionText: { fontSize: 14, fontWeight: '700', color: colors.textOnBrand, lineHeight: 21 },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, justifyContent: 'center' },
  aiCard: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.greenDark,
    padding: spacing.md,
    gap: spacing.xs,
  },
  aiScore: { fontSize: 18, fontWeight: '900', color: colors.greenDark },
  aiBody: { fontSize: 14, fontWeight: '600', lineHeight: 21 },
  aiTip: { fontSize: 13, color: colors.textSecondary },
  aiHint: { fontSize: 12, fontWeight: '600', color: colors.blueDark },
});