import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { lessonCard } from '@/components/lesson/lessonStyles';
import { PronunciationPracticeBlock } from '@/components/lesson/PronunciationPracticeBlock';
import { Lesson3TeacherRule } from '@/components/lesson3/Lesson3TeacherRule';
import { speakBritish, speakBritishDialogSequence } from '@/utils/speech';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';
import type { Lesson4DialogLine } from '@/data/lesson4Content';
import { shuffleArray } from '@/components/lesson3/lesson3Utils';
import { Lesson4WordOrderBuild, type WordOrderTask } from './Lesson4WordOrderBuild';

export function Lesson4DialogStep({
  titleRu,
  lines,
  onComplete,
}: {
  titleRu: string;
  lines: Lesson4DialogLine[];
  onComplete: (score: number) => void;
}) {
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  const dialogPitchForLine = (line: Lesson4DialogLine): number => {
    if (line.id === 'd4') return 0.94;
    if (line.id === 'd5') return 1.06;
    if (line.id === 'd1' || line.id === 'd3') return 1.02;
    return 0.98;
  };

  const playAll = () => {
    void speakBritishDialogSequence(
      lines.map((l) => ({ text: l.english, pitch: dialogPitchForLine(l) })),
      { pauseMs: 650, rate: 0.92 },
    );
  };

  const toggleRu = (id: string) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <FloatingButton title="🔊 Прослушать весь диалог" tone="blue" size="lg" onPress={playAll} />
      {lines.map((line) => (
        <View key={line.id} style={[styles.lineCard, floatingShadow]}>
          <Text style={styles.lineEn}>{line.english}</Text>
          {line.ipa ? <Text style={styles.ipa}>{line.ipa}</Text> : null}
          {revealed.has(line.id) ? <Text style={styles.lineRu}>{line.russian}</Text> : null}
          <View style={styles.row}>
            <FloatingButton title="🔊 UK" tone="blue" onPress={() => speakBritish(line.english)} />
            <FloatingButton title="Перевод" tone="green" onPress={() => toggleRu(line.id)} />
          </View>
        </View>
      ))}
      <FloatingButton title="Далее" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson4LexiconStep({
  titleRu,
  lines,
  onComplete,
}: {
  titleRu: string;
  lines: Lesson4DialogLine[];
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      {lines.map((line) => (
        <View key={line.id} style={[styles.lineCard, floatingShadow]}>
          <Text style={styles.lineEn}>{line.english}</Text>
          {line.ipa ? <Text style={styles.ipa}>{line.ipa}</Text> : null}
          <Text style={styles.lineRu}>{line.russian}</Text>
          <FloatingButton title="🔊 UK" tone="blue" onPress={() => speakBritish(line.english)} />
        </View>
      ))}
      <FloatingButton title="Далее" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson4RuleListenStep({
  titleRu,
  ruleRu,
  phrases,
  onComplete,
}: {
  titleRu: string;
  ruleRu: string;
  phrases: string[];
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Lesson3TeacherRule title="Teacher Rule" bodyRu={ruleRu} />
      {phrases.map((p) => (
        <FloatingButton key={p} title={`🔊 ${p}`} tone="blue" onPress={() => speakBritish(p)} />
      ))}
      <FloatingButton title="Далее" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson4WordOrderSequenceStep({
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
    setScores(next);
    if (idx >= tasks.length - 1) {
      onComplete(Math.round(next.reduce((a, b) => a + b, 0) / next.length));
    } else setIdx((i) => i + 1);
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

export function Lesson4MultiSpeakStep({
  titleRu,
  teacherRuleRu,
  phrases,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  teacherRuleRu?: string;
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
      {teacherRuleRu ? <Lesson3TeacherRule title="Teacher Rule" bodyRu={teacherRuleRu} /> : null}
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

export function Lesson4MatchStep({
  titleRu,
  teacherRuleRu,
  pairs,
  onComplete,
}: {
  titleRu: string;
  teacherRuleRu?: string;
  pairs: { id: string; en: string; ru: string }[];
  onComplete: (score: number) => void;
}) {
  const [left, setLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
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
      if (n.size >= pairs.length) setTimeout(() => onComplete(100), 400);
    } else setLeft(null);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      {teacherRuleRu ? <Lesson3TeacherRule title="Teacher Rule" bodyRu={teacherRuleRu} /> : null}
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
    </View>
  );
}

export function Lesson4DialogOrderStep({
  titleRu,
  fixedLine,
  lines,
  onComplete,
}: {
  titleRu: string;
  fixedLine: string;
  lines: string[];
  onComplete: (score: number) => void;
}) {
  const [pool, setPool] = useState(() => shuffleArray(lines, fixedLine));
  const [ordered, setOrdered] = useState<string[]>([]);

  const pick = (line: string, index: number) => {
    setOrdered((o) => [...o, line]);
    setPool((p) => p.filter((_, i) => i !== index));
  };

  const remove = (index: number) => {
    const line = ordered[index];
    setOrdered((o) => o.filter((_, i) => i !== index));
    setPool((p) => [...p, line]);
  };

  const verify = () => {
    const ok = lines.every((l, i) => ordered[i] === l);
    if (ok) onComplete(100);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={lessonCard.instructions}>Первая реплика закреплена. Расставьте остальные по порядку.</Text>
      <View style={[styles.fixedLine, floatingShadow]}>
        <Text style={styles.lineEn}>{fixedLine}</Text>
      </View>
      <Text style={lessonCard.title}>Ваш порядок</Text>
      {ordered.map((line, i) => (
        <Pressable key={line + i} onPress={() => remove(i)} style={[styles.orderLine, floatingShadow]}>
          <Text style={styles.tileTextDark}>{line}</Text>
        </Pressable>
      ))}
      <Text style={lessonCard.title}>Банк реплик</Text>
      {pool.map((line, i) => (
        <Pressable key={line + i} onPress={() => pick(line, i)} style={[styles.orderLine, floatingShadow]}>
          <Text style={styles.tileTextDark}>{line}</Text>
        </Pressable>
      ))}
      <FloatingButton title="Проверить" tone="green" disabled={pool.length > 0} onPress={verify} />
    </View>
  );
}

export function Lesson4AudioTestStep({
  titleRu,
  taskInstructionRu,
  items,
  onComplete,
}: {
  titleRu: string;
  taskInstructionRu?: string;
  items: { id: string; speak: string; choices: string[]; correct: number }[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [result, setResult] = useState<'idle' | 'ok' | 'bad'>('idle');
  const item = items[idx];

  const pick = (choiceIndex: number) => {
    if (result === 'ok') return;
    const hit = choiceIndex === item.correct;
    if (hit) {
      setResult('ok');
      const nextCorrect = correctCount + 1;
      setCorrectCount(nextCorrect);
      setTimeout(() => {
        if (idx >= items.length - 1) {
          onComplete(Math.round((nextCorrect / items.length) * 100));
        } else {
          setIdx((i) => i + 1);
          setResult('idle');
        }
      }, 600);
    } else {
      setResult('bad');
      setTimeout(() => setResult('idle'), 600);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      {taskInstructionRu ? (
        <View style={styles.instructionCallout}>
          <Text style={styles.instructionCalloutText}>{taskInstructionRu}</Text>
        </View>
      ) : null}
      <Text style={lessonCard.hint}>
        Вопрос {idx + 1} / {items.length} — текст скрыт, только аудио
      </Text>
      <FloatingButton title="🔊 Прослушать" tone="blue" size="hero" onPress={() => speakBritish(item.speak)} />
      {item.choices.map((c, i) => (
        <FloatingButton key={c} title={c} tone="green" onPress={() => pick(i)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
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
  row: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  cols: { flexDirection: 'row', gap: spacing.md },
  col: { flex: 1, gap: spacing.sm },
  tile: {
    borderWidth: 2,
    borderColor: colors.blueDark,
    borderRadius: radii.md,
    padding: spacing.sm,
    backgroundColor: colors.blue,
  },
  tileText: { fontWeight: '800', color: colors.textOnBrand, fontSize: 13 },
  tileTextDark: { fontWeight: '700', color: colors.textPrimary, fontSize: 14 },
  tileOk: { backgroundColor: colors.mastery.good, borderColor: colors.mastery.goodBorder },
  tileOn: { borderColor: colors.black, borderWidth: 3 },
  fixedLine: {
    padding: spacing.md,
    backgroundColor: colors.backgroundAlt,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.blueDark,
  },
  orderLine: {
    padding: spacing.md,
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.greenDark,
    marginBottom: spacing.xs,
  },
  instructionCallout: {
    backgroundColor: colors.blue,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.blueDarker,
    padding: spacing.sm,
  },
  instructionCalloutText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textOnBrand,
    lineHeight: 21,
  },
});