import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { lessonCard } from '@/components/lesson/lessonStyles';
import { PronunciationPracticeBlock } from '@/components/lesson/PronunciationPracticeBlock';
import { Lesson3TeacherRule } from '@/components/lesson3/Lesson3TeacherRule';
import { Lesson3LetterSequenceStep } from '@/components/lesson3/Lesson3StepViews';
import { shuffleArray } from '@/components/lesson3/lesson3Utils';
import type { Lesson6Phrase, Lesson6PhraseChoice } from '@/data/lesson6Content';
import { lesson6AnswerAccepted } from '@/data/lesson6Content';
import { calculatePronunciationScore } from '@/utils/levenshtein';
import { speakBritish } from '@/utils/speech';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';

export function Lesson6IntroCardsStep({
  titleRu,
  introRu,
  cards,
  ruleRu,
  onComplete,
}: {
  titleRu: string;
  introRu: string;
  cards: Lesson6Phrase[];
  ruleRu: string;
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <View style={styles.introCallout}>
        <Text style={styles.introText}>{introRu}</Text>
      </View>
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

export function Lesson6CardsRuleStep({
  titleRu,
  cards,
  ruleRu,
  onComplete,
}: {
  titleRu: string;
  cards: Lesson6Phrase[];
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

export function Lesson6SingleCardRuleStep({
  titleRu,
  card,
  ruleRu,
  onComplete,
}: {
  titleRu: string;
  card: Lesson6Phrase;
  ruleRu: string;
  onComplete: (score: number) => void;
}) {
  return (
    <Lesson6CardsRuleStep titleRu={titleRu} cards={[card]} ruleRu={ruleRu} onComplete={onComplete} />
  );
}

export { Lesson3LetterSequenceStep as Lesson6LetterSequenceStep };

export function Lesson6RuleLetterStep({
  titleRu,
  ruleRu,
  targets,
  onComplete,
}: {
  titleRu: string;
  ruleRu: string;
  targets: { promptRu: string; target: string; withSpaces?: boolean }[];
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Lesson3TeacherRule title="Teacher Rule" bodyRu={ruleRu} />
      <Lesson3LetterSequenceStep titleRu={titleRu} targets={targets} onComplete={onComplete} />
    </View>
  );
}

export function Lesson6SpeakSequenceStep({
  titleRu,
  phrases,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  phrases: string[];
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const phrase = phrases[idx];

  const onScore = (pct: number) => {
    const next = [...scores, pct];
    if (idx >= phrases.length - 1) {
      onComplete(Math.round(next.reduce((a, b) => a + b, 0) / next.length));
    } else {
      setScores(next);
      setIdx((i) => i + 1);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={styles.lineEn}>{phrase}</Text>
      <FloatingButton title="🔊 Эталон UK" tone="blue" onPress={() => speakBritish(phrase)} />
      <PronunciationPracticeBlock
        key={phrase}
        expectedText={phrase}
        passThreshold={passThreshold}
        onScore={(s) => onScore(s.similarityPercent)}
      />
      <Text style={lessonCard.hint}>
        Фраза {idx + 1} / {phrases.length}
      </Text>
    </View>
  );
}

const CHOICE_LABELS: Record<Lesson6PhraseChoice, string> = {
  please: 'please',
  'you are welcome': 'you are welcome',
};

export function Lesson6PleaseWelcomeSituationsStep({
  titleRu,
  items,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; contextRu: string; correct: Lesson6PhraseChoice }[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'ok' | 'bad'>('idle');
  const item = items[idx];

  const pick = (choice: Lesson6PhraseChoice) => {
    if (feedback === 'ok') return;
    const hit = choice === item.correct;
    if (hit) {
      setFeedback('ok');
      speakBritish(choice);
      const next = correctCount + 1;
      setCorrectCount(next);
      setTimeout(() => {
        if (idx >= items.length - 1) {
          onComplete(Math.round((next / items.length) * 100));
        } else {
          setIdx((i) => i + 1);
          setFeedback('idle');
        }
      }, 700);
    } else {
      setFeedback('bad');
      setTimeout(() => setFeedback('idle'), 600);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={lessonCard.instructions}>Выберите подходящую фразу для ситуации.</Text>
      <View style={[styles.situationCard, floatingShadow]}>
        <Text style={styles.situationText}>{item.contextRu}</Text>
      </View>
      {feedback === 'ok' ? <Text style={styles.feedbackOk}>Верно!</Text> : null}
      {feedback === 'bad' ? <Text style={styles.feedbackBad}>Попробуйте ещё раз</Text> : null}
      <FloatingButton title={CHOICE_LABELS.please} tone="blue" size="hero" onPress={() => pick('please')} />
      <FloatingButton
        title={CHOICE_LABELS['you are welcome']}
        tone="green"
        size="hero"
        onPress={() => pick('you are welcome')}
      />
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson6OpenAnswerSituationsStep({
  titleRu,
  items,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; contextRu: string; accepted: string[] }[];
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [hits, setHits] = useState(0);
  const [spoken, setSpoken] = useState('');
  const [typed, setTyped] = useState('');
  const [bad, setBad] = useState(false);
  const item = items[idx];

  const verify = (raw: string) => {
    if (lesson6AnswerAccepted(raw, item.accepted)) return true;
    const best = Math.max(
      ...item.accepted.map((a) => calculatePronunciationScore(a, raw, passThreshold).similarityPercent),
    );
    return best >= passThreshold;
  };

  const advance = () => {
    const nextHits = hits + 1;
    setHits(nextHits);
    setSpoken('');
    setTyped('');
    setBad(false);
    if (idx >= items.length - 1) {
      onComplete(Math.round((nextHits / items.length) * 100));
    } else setIdx((i) => i + 1);
  };

  const check = () => {
    const raw = spoken.trim() || typed.trim();
    if (!raw) return;
    if (verify(raw)) advance();
    else {
      setBad(true);
      setTimeout(() => setBad(false), 700);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={lessonCard.instructions}>Ответьте вслух или введите фразу по-английски.</Text>
      <View style={[styles.situationCard, floatingShadow]}>
        <Text style={styles.situationText}>{item.contextRu}</Text>
      </View>
      <PronunciationPracticeBlock
        key={item.id}
        expectedText={item.accepted[0]}
        passThreshold={passThreshold}
        label="Голосовой ответ"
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
      {bad ? <Text style={styles.feedbackBad}>Попробуйте другую формулировку</Text> : null}
      <FloatingButton
        title="Проверить ответ"
        tone="green"
        onPress={check}
        disabled={!spoken.trim() && !typed.trim()}
      />
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson6MatchStep({
  titleRu,
  pairs,
  onComplete,
}: {
  titleRu: string;
  pairs: { id: string; en: string; ru: string }[];
  onComplete: (score: number) => void;
}) {
  const [left, setLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const rightEn = useMemo(
    () => shuffleArray(pairs.map((p) => ({ id: p.id, label: p.en })), pairs.map((p) => p.id).join(',')),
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
      <Text style={lessonCard.instructions}>Соедините русский перевод с английской фразой.</Text>
      <View style={styles.cols}>
        <View style={styles.col}>
          {pairs.map((p) => (
            <Pressable
              key={p.id}
              disabled={matched.has(p.id)}
              onPress={() => setLeft(p.id)}
              style={[styles.tileRu, floatingShadow, matched.has(p.id) && styles.tileOkRu, left === p.id && styles.tileOn]}
            >
              <Text style={styles.tileTextRu}>{p.ru}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.col}>
          {rightEn.map((r) => (
            <Pressable
              key={r.id}
              disabled={matched.has(r.id)}
              onPress={() => tryRight(r.id)}
              style={[styles.tile, floatingShadow, matched.has(r.id) && styles.tileOk]}
            >
              <Text style={styles.tileText}>{r.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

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
  situationCard: {
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.blueDark,
    padding: spacing.md,
  },
  situationText: { fontSize: 15, fontWeight: '600', lineHeight: 22, color: colors.textPrimary },
  feedbackOk: { fontSize: 15, fontWeight: '800', color: colors.greenDark, textAlign: 'center' },
  feedbackBad: { fontSize: 15, fontWeight: '800', color: '#C62828', textAlign: 'center' },
  cols: { flexDirection: 'row', gap: spacing.md },
  col: { flex: 1, gap: spacing.sm },
  tile: {
    borderWidth: 2,
    borderColor: colors.blueDark,
    borderRadius: radii.md,
    padding: spacing.sm,
    backgroundColor: colors.blue,
  },
  tileRu: {
    borderWidth: 2,
    borderColor: colors.greenDark,
    borderRadius: radii.md,
    padding: spacing.sm,
    backgroundColor: colors.backgroundAlt,
  },
  tileText: { fontWeight: '800', color: colors.textOnBrand, fontSize: 12 },
  tileTextRu: { fontWeight: '700', color: colors.textPrimary, fontSize: 12 },
  tileOk: { backgroundColor: colors.mastery.good, borderColor: colors.mastery.goodBorder },
  tileOkRu: { backgroundColor: colors.mastery.good, borderColor: colors.mastery.goodBorder },
  tileOn: { borderColor: colors.black, borderWidth: 3 },
});