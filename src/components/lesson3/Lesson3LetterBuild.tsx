import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';
import {
  isAnswerCorrect,
  shuffleArray,
  SPACE_TILE,
  targetToTiles,
  tilesToAnswer,
} from './lesson3Utils';

type Props = {
  titleRu: string;
  promptRu: string;
  target: string;
  withSpaces?: boolean;
  onComplete: (scorePercent: number) => void;
};

function initialStateForTarget(target: string, withSpaces?: boolean) {
  const pool = shuffleArray(targetToTiles(target, Boolean(withSpaces)), target);
  return {
    slots: Array(target.length).fill('') as string[],
    poolLeft: pool,
    ok: false,
  };
}

export function Lesson3LetterBuild({ titleRu, promptRu, target, withSpaces, onComplete }: Props) {
  const resetKey = `${target}|${Boolean(withSpaces)}`;

  const [slots, setSlots] = useState<string[]>(() => Array(target.length).fill(''));
  const [poolLeft, setPoolLeft] = useState<string[]>(() =>
    shuffleArray(targetToTiles(target, Boolean(withSpaces)), target),
  );
  const [ok, setOk] = useState(false);
  const completeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (completeTimer.current) {
      clearTimeout(completeTimer.current);
      completeTimer.current = null;
    }
    const next = initialStateForTarget(target, withSpaces);
    setSlots(next.slots);
    setPoolLeft(next.poolLeft);
    setOk(false);
  }, [resetKey, target, withSpaces]);

  useEffect(
    () => () => {
      if (completeTimer.current) clearTimeout(completeTimer.current);
    },
    [],
  );

  const pickTile = (tile: string, index: number) => {
    if (ok) return;
    const emptyIdx = slots.findIndex((s) => !s);
    if (emptyIdx < 0) return;
    const nextSlots = [...slots];
    nextSlots[emptyIdx] = tile;
    setSlots(nextSlots);
    setPoolLeft((p) => p.filter((_, i) => i !== index));
  };

  const clearSlot = (idx: number) => {
    if (ok) return;
    const tile = slots[idx];
    if (!tile) return;
    const next = [...slots];
    next[idx] = '';
    setSlots(next);
    setPoolLeft((p) => [...p, tile]);
  };

  const check = () => {
    if (ok) return;
    if (isAnswerCorrect(target, slots)) {
      setOk(true);
      completeTimer.current = setTimeout(() => {
        completeTimer.current = null;
        onComplete(100);
      }, 500);
    }
  };

  const slotsFilled = slots.every((s) => Boolean(s));

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{titleRu}</Text>
      <Text style={styles.prompt}>{promptRu}</Text>
      <View style={styles.slots}>
        {slots.map((ch, i) => (
          <Pressable
            key={`slot-${resetKey}-${i}`}
            onPress={() => clearSlot(i)}
            style={[styles.slot, ok && styles.slotOk]}
          >
            <Text style={styles.slotText}>{ch === SPACE_TILE ? '␣' : ch || '·'}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.preview}>{tilesToAnswer(slots) || '—'}</Text>
      <View style={styles.pool}>
        {poolLeft.map((tile, i) => (
          <Pressable
            key={`${resetKey}-${tile}-${i}`}
            onPress={() => pickTile(tile, i)}
            style={[styles.tile, floatingShadow]}
          >
            <Text style={styles.tileText}>{tile === SPACE_TILE ? '␣' : tile}</Text>
          </Pressable>
        ))}
      </View>
      <FloatingButton
        title={ok ? 'Верно ✓' : 'Проверить'}
        tone="green"
        onPress={check}
        disabled={!slotsFilled || ok}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  title: { fontSize: 17, fontWeight: '800', color: colors.textPrimary },
  prompt: { fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
  slots: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
  slot: {
    minWidth: 44,
    minHeight: 48,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.blueDark,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  slotOk: { borderColor: colors.greenDark, backgroundColor: colors.mastery.good },
  slotText: { fontSize: 20, fontWeight: '900', color: colors.textPrimary },
  preview: { textAlign: 'center', fontWeight: '700', color: colors.textSecondary },
  pool: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
  tile: {
    borderWidth: 2,
    borderColor: colors.greenDark,
    backgroundColor: colors.green,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  tileText: { fontSize: 18, fontWeight: '900', color: colors.textOnBrand },
});