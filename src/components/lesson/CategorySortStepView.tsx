import { useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import type { CategorySortStep } from '@/types/lessonSteps';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';
import { MethodologyNotice } from './MethodologyNotice';
import { lessonCard } from './lessonStyles';

type Props = {
  step: CategorySortStep;
  onComplete: (scorePercent: number) => void;
};

export function CategorySortStepView({ step, onComplete }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [wrongLetters, setWrongLetters] = useState<Set<string>>(new Set());
  const shake = useRef(new Animated.Value(0)).current;

  const pool = useMemo(
    () => step.poolLetters.filter((letter) => !(letter in placed)),
    [step.poolLetters, placed],
  );

  const allPlaced = pool.length === 0;

  const runShake = () => {
    shake.setValue(0);
    Animated.sequence([
      Animated.timing(shake, { toValue: 8, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -8, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 4, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const tryPlace = (categoryId: string) => {
    if (!selected) return;
    const cat = step.categories.find((c) => c.id === categoryId);
    if (!cat) return;

    setWrongLetters(new Set());
    const nextPlaced = { ...placed, [selected]: categoryId };
    setPlaced(nextPlaced);
    setSelected(null);
  };

  const returnLetterToPool = (letter: string) => {
    setPlaced((prev) => {
      const next = { ...prev };
      delete next[letter];
      return next;
    });
    setWrongLetters(new Set());
  };

  const verify = () => {
    if (!allPlaced) return;

    const wrong = new Set<string>();
    for (const [letter, categoryId] of Object.entries(placed)) {
      const cat = step.categories.find((c) => c.id === categoryId);
      if (!cat?.letters.includes(letter)) {
        wrong.add(letter);
      }
    }

    if (wrong.size > 0) {
      setWrongLetters(wrong);
      runShake();
      return;
    }

    onComplete(100);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{step.titleRu}</Text>
      {step.instructionsRu ? <Text style={lessonCard.instructions}>{step.instructionsRu}</Text> : null}
      <MethodologyNotice
        title="Рифма"
        text="Буквы с похожим звучанием попадают в одну колонку — как рифма в стишке."
      />

      <View style={styles.columns}>
        {step.categories.map((cat) => (
          <Pressable key={cat.id} onPress={() => tryPlace(cat.id)} style={styles.column}>
            <Text style={styles.colTitle}>{cat.labelRu}</Text>
            <Text style={styles.colIpa}>{cat.ipaLabel}</Text>
            <View style={styles.chips}>
              {cat.prefilled.map((l) => (
                <View key={`pf-${l}`} style={[styles.chip, styles.chipLocked]}>
                  <Text style={styles.chipText}>{l}</Text>
                </View>
              ))}
              {Object.entries(placed)
                .filter(([, cid]) => cid === cat.id)
                .map(([letter]) => (
                  <Pressable
                    key={letter}
                    onPress={() => returnLetterToPool(letter)}
                    style={[
                      styles.chip,
                      styles.chipOk,
                      wrongLetters.has(letter) && styles.chipWrong,
                    ]}
                  >
                    <Text style={styles.chipText}>{letter}</Text>
                  </Pressable>
                ))}
            </View>
          </Pressable>
        ))}
      </View>

      <Animated.View style={[styles.pool, { transform: [{ translateX: shake }] }]}>
        <Text style={lessonCard.title}>Банк букв</Text>
        <View style={styles.chips}>
          {pool.map((l) => (
            <Pressable
              key={l}
              onPress={() => setSelected(l)}
              style={[styles.chip, selected === l && styles.chipSelected]}
            >
              <Text style={styles.chipText}>{l}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={lessonCard.hint}>
          {selected ? `Выбрано: ${selected}. Нажмите колонку.` : 'Нажмите букву, затем колонку. Букву в колонке можно вернуть в банк.'}
        </Text>
      </Animated.View>

      {allPlaced ? (
        <FloatingButton title="Проверить" tone="green" size="lg" onPress={verify} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  columns: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'space-between' },
  column: {
    flex: 1,
    minWidth: 100,
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.blueDark,
    padding: spacing.sm,
    gap: spacing.xs,
    ...floatingShadow,
  },
  colTitle: { fontWeight: '800', fontSize: 13, color: colors.textPrimary, textAlign: 'center' },
  colIpa: { fontWeight: '700', fontSize: 12, color: colors.blueDark, textAlign: 'center' },
  pool: { gap: spacing.sm, marginTop: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, justifyContent: 'center' },
  chip: {
    borderWidth: 2,
    borderColor: colors.greenDark,
    borderRadius: radii.md,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.green,
    minWidth: 36,
    alignItems: 'center',
  },
  chipLocked: { backgroundColor: colors.mastery.locked, borderColor: colors.mastery.lockedBorder },
  chipOk: { backgroundColor: colors.mastery.good, borderColor: colors.mastery.goodBorder },
  chipWrong: { backgroundColor: '#FFCDD2', borderColor: '#C62828' },
  chipSelected: { borderColor: colors.black, borderWidth: 3, transform: [{ scale: 1.05 }] },
  chipText: { fontWeight: '900', fontSize: 16, color: colors.textPrimary },
});