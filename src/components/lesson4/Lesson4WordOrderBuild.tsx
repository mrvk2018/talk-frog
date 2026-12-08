import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { speakBritish } from '@/utils/speech';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';
import { shuffleArray } from '@/components/lesson3/lesson3Utils';

export type WordOrderTask = {
  promptRu: string;
  /** Слова в банке — строчные */
  words: string[];
  fixedEnd?: string;
  /** Эталон для проверки и озвучки */
  canonical: string;
};

type Props = {
  titleRu: string;
  task: WordOrderTask;
  onComplete: (scorePercent: number) => void;
};

function normalizeSentence(s: string): string {
  return s.replace(/\s+/g, ' ').trim().toLowerCase();
}

export function Lesson4WordOrderBuild({ titleRu, task, onComplete }: Props) {
  const resetKey = task.canonical;
  const [picked, setPicked] = useState<string[]>([]);
  const [bank, setBank] = useState<string[]>(() => shuffleArray(task.words, task.canonical));
  const [ok, setOk] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    setPicked([]);
    setBank(shuffleArray(task.words, task.canonical));
    setOk(false);
  }, [resetKey, task.words, task.canonical]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const pickWord = (word: string, index: number) => {
    if (ok) return;
    setPicked((p) => [...p, word]);
    setBank((b) => b.filter((_, i) => i !== index));
  };

  const unpick = (index: number) => {
    if (ok) return;
    const word = picked[index];
    setPicked((p) => p.filter((_, i) => i !== index));
    setBank((b) => [...b, word]);
  };

  const built = `${picked.join(' ')}${task.fixedEnd ?? ''}`.trim();
  const builtNorm = normalizeSentence(built);
  const targetNorm = normalizeSentence(task.canonical);

  const check = () => {
    if (ok) return;
    if (builtNorm === targetNorm) {
      setOk(true);
      speakBritish(task.canonical);
      timer.current = setTimeout(() => onComplete(100), 700);
    }
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{titleRu}</Text>
      <Text style={styles.prompt}>{task.promptRu}</Text>
      <View style={styles.slots}>
        {picked.map((w, i) => (
          <Pressable key={`${resetKey}-p-${i}`} onPress={() => unpick(i)} style={[styles.slot, ok && styles.slotOk]}>
            <Text style={styles.slotText}>{w}</Text>
          </Pressable>
        ))}
        {task.fixedEnd ? (
          <View style={[styles.slot, styles.slotFixed]}>
            <Text style={styles.slotText}>{task.fixedEnd}</Text>
          </View>
        ) : null}
      </View>
      {ok ? <Text style={styles.canonical}>{task.canonical}</Text> : null}
      <View style={styles.bank}>
        {bank.map((w, i) => (
          <Pressable key={`${resetKey}-b-${w}-${i}`} onPress={() => pickWord(w, i)} style={[styles.tile, floatingShadow]}>
            <Text style={styles.tileText}>{w}</Text>
          </Pressable>
        ))}
      </View>
      <FloatingButton
        title={ok ? 'Верно ✓' : 'Проверить'}
        tone="green"
        onPress={check}
        disabled={bank.length > 0 || picked.length === 0 || ok}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  title: { fontSize: 17, fontWeight: '800', color: colors.textPrimary },
  prompt: { fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
  slots: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center', minHeight: 48 },
  slot: {
    borderWidth: 2,
    borderColor: colors.blueDark,
    borderRadius: radii.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.background,
  },
  slotFixed: { backgroundColor: colors.mastery.locked, borderColor: colors.mastery.lockedBorder },
  slotOk: { backgroundColor: colors.mastery.good, borderColor: colors.mastery.goodBorder },
  slotText: { fontWeight: '800', fontSize: 16, color: colors.textPrimary },
  canonical: { textAlign: 'center', fontWeight: '900', fontSize: 18, color: colors.greenDark },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
  tile: {
    borderWidth: 2,
    borderColor: colors.greenDark,
    backgroundColor: colors.green,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  tileText: { fontWeight: '800', color: colors.textOnBrand, fontSize: 15 },
});