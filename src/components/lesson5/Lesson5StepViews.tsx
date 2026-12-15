import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { lessonCard } from '@/components/lesson/lessonStyles';
import { PronunciationPracticeBlock } from '@/components/lesson/PronunciationPracticeBlock';
import { Lesson3TeacherRule } from '@/components/lesson3/Lesson3TeacherRule';
import { shuffleArray } from '@/components/lesson3/lesson3Utils';
import type { Lesson5Pronoun } from '@/data/lesson5Content';
import { normalizePhrase } from '@/utils/levenshtein';
import { speakBritish } from '@/utils/speech';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';
import { Lesson5Illustration } from './Lesson5Illustrations';

export function Lesson5IntroRuleStep({
  titleRu,
  ruleRu,
  onComplete,
}: {
  titleRu: string;
  ruleRu: string;
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Lesson3TeacherRule title="Teacher Rule 1" bodyRu={ruleRu} />
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson5PronounCardsStep({
  titleRu,
  pronouns,
  rule2,
  rule3,
  onComplete,
}: {
  titleRu: string;
  pronouns: Lesson5Pronoun[];
  rule2: string;
  rule3: string;
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      {pronouns.map((p) => (
        <View key={p.id}>
          <View style={[styles.lineCard, floatingShadow]}>
            <Text style={styles.lineEn}>{p.english}</Text>
            <Text style={styles.ipa}>{p.ipa}</Text>
            <Text style={styles.lineRu}>{p.russian}</Text>
            <FloatingButton title="🔊 UK" tone="blue" onPress={() => speakBritish(p.speak)} />
          </View>
          {p.id === 'you' ? <Lesson3TeacherRule title="Teacher Rule 2" bodyRu={rule2} /> : null}
          {p.id === 'it' ? <Lesson3TeacherRule title="Teacher Rule 3" bodyRu={rule3} /> : null}
        </View>
      ))}
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson5MatchSpeakStep({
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
  const [done, setDone] = useState(false);
  const rights = useMemo(
    () => shuffleArray(pairs.map((p) => ({ id: p.id, label: p.ru })), pairs.map((p) => p.id).join(',')),
    [pairs],
  );

  const tryRight = (id: string) => {
    if (!left || matched.has(id)) return;
    if (left === id) {
      const n = new Set(matched);
      n.add(id);
      setMatched(n);
      setLeft(null);
      if (n.size >= pairs.length) setDone(true);
    } else setLeft(null);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <View style={styles.cols}>
        <View style={styles.col}>
          {pairs.map((p) => (
            <Pressable
              key={p.id}
              disabled={matched.has(p.id)}
              onPress={() => setLeft(p.id)}
              style={[styles.tile, floatingShadow, matched.has(p.id) && styles.tileOk, left === p.id && styles.tileOn]}
            >
              <Text style={styles.tileText}>{p.en}</Text>
              <Pressable onPress={() => speakBritish(p.en)} hitSlop={8}>
                <Text style={styles.play}>🔊</Text>
              </Pressable>
            </Pressable>
          ))}
        </View>
        <View style={styles.col}>
          {rights.map((r) => (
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
      {done ? <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} /> : null}
    </View>
  );
}

export function Lesson5AudioChoiceSequenceStep({
  titleRu,
  items,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; speak: string; choices: string[]; correctIndex: number }[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const item = items[idx];

  const pick = (i: number) => {
    const hit = i === item.correctIndex;
    const nextCorrect = correct + (hit ? 1 : 0);
    setCorrect(nextCorrect);
    if (idx >= items.length - 1) {
      onComplete(Math.round((nextCorrect / items.length) * 100));
    } else setIdx((n) => n + 1);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <FloatingButton title="🔊 Прослушать" tone="blue" size="hero" onPress={() => speakBritish(item.speak)} />
      <View style={lessonCard.choiceRow}>
        {item.choices.map((c, i) => (
          <FloatingButton key={c + i} title={c} tone="blue" onPress={() => pick(i)} />
        ))}
      </View>
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson5RuEnSequenceStep({
  titleRu,
  items,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; ru: string; en: string }[];
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const item = items[idx];

  const onScore = (pct: number) => {
    const next = [...scores, pct];
    if (idx >= items.length - 1) {
      onComplete(Math.round(next.reduce((a, b) => a + b, 0) / next.length));
    } else {
      setScores(next);
      setIdx((i) => i + 1);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={styles.quizQ}>{item.ru}</Text>
      <Text style={lessonCard.instructions}>Скажите вслух или введите по-английски.</Text>
      <PronunciationPracticeBlock
        key={item.id}
        expectedText={item.en}
        passThreshold={passThreshold}
        onScore={(s) => onScore(s.similarityPercent)}
      />
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson5ImageWordMatchStep({
  titleRu,
  items,
  wordChoices,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; imageKey: string; labelRu: string; answer: string }[];
  wordChoices: string[];
  onComplete: (score: number) => void;
}) {
  const [imgPick, setImgPick] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [done, setDone] = useState(false);
  const words = useMemo(() => shuffleArray(wordChoices.map((w) => ({ id: w, label: w })), titleRu), [titleRu, wordChoices]);

  const tryWord = (word: string) => {
    if (!imgPick || matched.has(imgPick)) return;
    const item = items.find((x) => x.id === imgPick);
    if (!item) return;
    if (word.toLowerCase() === item.answer.toLowerCase()) {
      const n = new Set(matched);
      n.add(imgPick);
      setMatched(n);
      setImgPick(null);
      if (n.size >= items.length) setDone(true);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <View style={styles.imgRow}>
        {items.map((it) => (
          <Pressable
            key={it.id}
            disabled={matched.has(it.id)}
            onPress={() => setImgPick(it.id)}
            style={[
              styles.imgTile,
              floatingShadow,
              imgPick === it.id && styles.tileOn,
              matched.has(it.id) && styles.tileOk,
            ]}
          >
            <Lesson5Illustration name={it.imageKey} />
            <Text style={styles.imgCap}>{it.labelRu}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.cardRow}>
        {words.map((w) => (
          <FloatingButton key={w.id} title={w.label} tone="blue" onPress={() => tryWord(w.label)} />
        ))}
      </View>
      {done ? <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} /> : null}
    </View>
  );
}

export function Lesson5BridgeStep({
  titleRu,
  rule4,
  rule5Intro,
  vocab,
  onComplete,
}: {
  titleRu: string;
  rule4: string;
  rule5Intro: string;
  vocab: { english: string; ipa: string; russian: string }[];
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Lesson3TeacherRule title="Teacher Rule 4" bodyRu={rule4} />
      <Lesson3TeacherRule title="Teacher Rule 5" bodyRu={rule5Intro} />
      {vocab.map((v) => (
        <View key={v.english} style={[styles.lineCard, floatingShadow]}>
          <Text style={styles.lineEn}>{v.english}</Text>
          <Text style={styles.ipa}>{v.ipa}</Text>
          <Text style={styles.lineRu}>{v.russian}</Text>
          <FloatingButton title="🔊 UK" tone="blue" onPress={() => speakBritish(v.english)} />
        </View>
      ))}
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson5PhraseImageMatchStep({
  titleRu,
  items,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; imageKey: string; phrase: string; labelRu: string }[];
  onComplete: (score: number) => void;
}) {
  const [imgPick, setImgPick] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [done, setDone] = useState(false);
  const phrases = useMemo(
    () => shuffleArray(items.map((p) => ({ id: p.id, label: p.phrase })), 'l5-phrases'),
    [items],
  );

  const tryPhrase = (id: string) => {
    if (!imgPick || matched.has(id)) return;
    if (imgPick === id) {
      const n = new Set(matched);
      n.add(id);
      setMatched(n);
      setImgPick(null);
      if (n.size >= items.length) setDone(true);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <View style={styles.imgRow}>
        {items.map((it) => (
          <Pressable
            key={it.id}
            disabled={matched.has(it.id)}
            onPress={() => setImgPick(it.id)}
            style={[
              styles.imgTile,
              floatingShadow,
              imgPick === it.id && styles.tileOn,
              matched.has(it.id) && styles.tileOk,
            ]}
          >
            <Lesson5Illustration name={it.imageKey} />
            <Text style={styles.imgCap}>{it.labelRu}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.phraseCol}>
        {phrases.map((p) => (
          <Pressable
            key={p.id}
            disabled={matched.has(p.id)}
            onPress={() => tryPhrase(p.id)}
            style={[styles.phraseTile, floatingShadow, matched.has(p.id) && styles.tileOk]}
          >
            <Text style={styles.tileText}>{p.label}</Text>
            <Pressable
              onPress={(e) => {
                e.stopPropagation?.();
                speakBritish(p.label);
              }}
            >
              <Text style={styles.play}>🔊</Text>
            </Pressable>
          </Pressable>
        ))}
      </View>
      {done ? <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} /> : null}
    </View>
  );
}

export function Lesson5DictationSequenceStep({
  titleRu,
  items,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; speak: string; answers: string[] }[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [typed, setTyped] = useState('');
  const item = items[idx];

  const check = () => {
    const norm = normalizePhrase(typed);
    const ok = item.answers.some((a) => normalizePhrase(a) === norm);
    const nextCorrect = correct + (ok ? 1 : 0);
    setCorrect(nextCorrect);
    setTyped('');
    if (idx >= items.length - 1) {
      onComplete(Math.round((nextCorrect / items.length) * 100));
    } else setIdx((i) => i + 1);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <FloatingButton title="🔊 Прослушать" tone="blue" size="hero" onPress={() => speakBritish(item.speak)} />
      <TextInput
        value={typed}
        onChangeText={setTyped}
        placeholder="Напишите местоимение…"
        style={lessonCard.input}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <FloatingButton title="Проверить" tone="green" onPress={check} disabled={!typed.trim()} />
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson5ImagePronounTestStep({
  titleRu,
  items,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  items: {
    id: string;
    imageKey: string;
    answers: string[];
    hintRu?: string;
    dualExplanation?: string;
  }[];
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [typed, setTyped] = useState('');
  const [msg, setMsg] = useState('');
  const item = items[idx];

  const checkTyped = () => {
    const norm = normalizePhrase(typed);
    const ok = item.answers.some((a) => normalizePhrase(a) === norm);
    const pct = ok ? 100 : 40;
    setMsg(
      ok
        ? item.dualExplanation
          ? `✓ ${item.dualExplanation}`
          : `✓ ${item.hintRu ?? 'Верно!'}`
        : `Попробуйте ещё. ${item.hintRu ?? ''}`,
    );
    if (ok) advance(pct);
  };

  const advance = (pct: number) => {
    const next = [...scores, pct];
    if (idx >= items.length - 1) {
      onComplete(Math.round(next.reduce((a, b) => a + b, 0) / next.length));
    } else {
      setScores(next);
      setIdx((i) => i + 1);
      setTyped('');
      setMsg('');
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Lesson5Illustration name={item.imageKey} style={styles.testImg} />
      <Text style={lessonCard.instructions}>Скажите или введите подходящее местоимение.</Text>
      <PronunciationPracticeBlock
        key={item.id}
        expectedText={item.answers[0]}
        passThreshold={passThreshold}
        label="Микрофон"
        onScore={(s) => {
          const norm = normalizePhrase(s.normalizedSpoken);
          const ok = item.answers.some((a) => normalizePhrase(a) === norm);
          const pct = ok ? Math.max(s.similarityPercent, 85) : s.similarityPercent;
          setMsg(
            ok
              ? item.dualExplanation
                ? `✓ ${item.dualExplanation}`
                : `✓ ${item.hintRu ?? 'Верно!'}`
              : 'Пока не совпало — попробуйте другое местоимение.',
          );
          if (ok) advance(pct);
        }}
      />
      <TextInput
        value={typed}
        onChangeText={setTyped}
        placeholder="или введите текстом…"
        style={lessonCard.input}
        autoCapitalize="none"
      />
      <FloatingButton title="Проверить текст" tone="blue" onPress={checkTyped} disabled={!typed.trim()} />
      {msg ? <Text style={styles.msg}>{msg}</Text> : null}
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  lineCard: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: radii.lg,
    borderWidth: 2,
    borderColor: colors.greenDark,
    padding: spacing.md,
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  lineEn: { fontSize: 22, fontWeight: '900', color: colors.textPrimary },
  ipa: { fontSize: 16, fontWeight: '700', color: colors.blueDark },
  lineRu: { fontSize: 15, fontWeight: '600', color: colors.textSecondary },
  cols: { flexDirection: 'row', gap: spacing.md },
  col: { flex: 1, gap: spacing.sm },
  tile: {
    borderWidth: 2,
    borderColor: colors.blueDark,
    borderRadius: radii.md,
    padding: spacing.sm,
    backgroundColor: colors.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tileText: { fontWeight: '800', color: colors.textOnBrand, fontSize: 15, flexShrink: 1 },
  play: { fontSize: 18, fontWeight: '800', color: colors.textOnBrand },
  tileOk: { backgroundColor: colors.mastery.good, borderColor: colors.mastery.goodBorder },
  tileOn: { borderColor: colors.black, borderWidth: 3 },
  quizQ: { fontSize: 22, fontWeight: '900', textAlign: 'center', color: colors.textPrimary },
  imgRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
  imgTile: {
    borderWidth: 2,
    borderColor: colors.greenDark,
    borderRadius: radii.lg,
    padding: spacing.xs,
    backgroundColor: colors.backgroundAlt,
    alignItems: 'center',
    maxWidth: '48%',
  },
  imgCap: { fontWeight: '700', fontSize: 12, marginTop: spacing.xs, textAlign: 'center' },
  cardRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
  phraseCol: { gap: spacing.sm },
  phraseTile: {
    borderWidth: 2,
    borderColor: colors.blueDark,
    borderRadius: radii.md,
    padding: spacing.md,
    backgroundColor: colors.blue,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  testImg: { alignSelf: 'center', marginVertical: spacing.sm },
  msg: { fontWeight: '700', color: colors.greenDark, lineHeight: 20 },
});