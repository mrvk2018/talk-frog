import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { lessonStructuredContentService } from '@/services/LessonStructuredContentService';
import type { Lesson3StructuredContent, LessonCardsStructuredContent, StructuredLessonId } from '@/types/lessonStructured';
import { speakBritish } from '@/utils/speech';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';

const LESSON_TITLES: Record<StructuredLessonId, string> = {
  z1: 'Урок 1 — ABC',
  z2: 'Урок 2 — 123',
  z3: 'Урок 3 — Hello?',
  z4: 'Урок 4 — My name.',
  z5: 'Урок 5 — I & U',
  z6: 'Урок 6 — Thanks',
  z7: "Урок 7 — I'm OK",
  z8: "Урок 8 — I'm 20",
};

type Props = {
  visible: boolean;
  lessonId: StructuredLessonId;
  adminLogin: string;
  initial: LessonCardsStructuredContent | Lesson3StructuredContent;
  onClose: () => void;
  onSaved: () => void;
};

export function LessonStructuredEditor({ visible, lessonId, adminLogin, initial, onClose, onSaved }: Props) {
  const [draft, setDraft] = useState(initial);
  const [msg, setMsg] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setDraft(initial);
      setMsg('');
    }
  }, [visible, initial, lessonId]);

  const updatePhrase = (index: number, field: keyof (typeof draft.phrases)[0], value: string) => {
    setDraft((d) => ({
      ...d,
      phrases: d.phrases.map((p, i) => (i === index ? { ...p, [field]: value } : p)),
    }));
  };

  const updateRule = (index: number, field: 'title' | 'bodyRu', value: string) => {
    setDraft((d) => ({
      ...d,
      teacherRules: d.teacherRules.map((r, i) => (i === index ? { ...r, [field]: value } : r)),
    }));
  };

  const save = async () => {
    setSaving(true);
    const res = await lessonStructuredContentService.saveLessonToCloud({ ...draft, lessonId }, adminLogin);
    setSaving(false);
    setMsg(res.ok ? 'Сохранено в базу ✓' : res.error ?? 'Ошибка');
    if (res.ok) onSaved();
  };

  const resetDefaults = () => {
    const def = lessonStructuredContentService.getDefaultLesson(lessonId);
    setDraft(JSON.parse(JSON.stringify(def)) as typeof def);
    setMsg('Черновик сброшен к дефолтам (нажмите «Сохранить», чтобы записать в базу)');
  };

  const isZ3 = lessonId === 'z3';

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.shell}>
        <Pressable onPress={onClose} style={styles.close}>
          <Text style={styles.closeText}>✕ Закрыть</Text>
        </Pressable>
        <Text style={styles.h1}>{LESSON_TITLES[lessonId]} — карточки и Teacher Rules</Text>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.h2}>Карточки / фразы ({draft.phrases.length})</Text>
          {draft.phrases.map((p, i) => (
            <View key={p.id} style={[styles.card, floatingShadow]}>
              <Text style={styles.label}>{p.id}</Text>
              <View style={styles.row}>
                <TextInput
                  style={[styles.input, styles.flex]}
                  value={p.english}
                  onChangeText={(t) => updatePhrase(i, 'english', t)}
                  placeholder="English"
                />
                <FloatingButton title="🔊 UK" tone="blue" onPress={() => speakBritish(p.english)} />
              </View>
              <TextInput
                style={styles.input}
                value={p.ipa}
                onChangeText={(t) => updatePhrase(i, 'ipa', t)}
                placeholder="IPA"
              />
              <TextInput
                style={styles.input}
                value={p.translationRu}
                onChangeText={(t) => updatePhrase(i, 'translationRu', t)}
                placeholder="Перевод RU"
              />
              {isZ3 ? (
                <TextInput
                  style={styles.input}
                  value={(p as Lesson3StructuredContent['phrases'][0]).imageFile ?? ''}
                  onChangeText={(t) => updatePhrase(i, 'imageFile', t)}
                  placeholder="hello.webp"
                />
              ) : null}
            </View>
          ))}

          <Text style={styles.h2}>Teacher Rules ({draft.teacherRules.length})</Text>
          {draft.teacherRules.map((r, i) => (
            <View key={r.id} style={[styles.card, floatingShadow]}>
              <Text style={styles.label}>{r.id}</Text>
              <TextInput style={styles.input} value={r.title} onChangeText={(t) => updateRule(i, 'title', t)} />
              <TextInput
                style={styles.multiline}
                multiline
                value={r.bodyRu}
                onChangeText={(t) => updateRule(i, 'bodyRu', t)}
              />
            </View>
          ))}
        </ScrollView>
        {msg ? <Text style={styles.msg}>{msg}</Text> : null}
        <FloatingButton title="Сбросить к дефолтам из кода" tone="blue" onPress={resetDefaults} />
        <FloatingButton title={saving ? 'Сохраняю…' : 'Сохранить в базу'} tone="green" onPress={save} disabled={saving} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, gap: spacing.sm },
  close: { alignSelf: 'flex-start' },
  closeText: { fontWeight: '800', color: colors.blueDark, fontSize: 16 },
  h1: { fontSize: 20, fontWeight: '900', color: colors.greenDark },
  h2: { fontSize: 16, fontWeight: '800', marginTop: spacing.sm },
  scroll: { gap: spacing.sm, paddingBottom: spacing.xl },
  card: {
    backgroundColor: colors.backgroundAlt,
    borderRadius: radii.lg,
    borderWidth: 2,
    borderColor: colors.greenDark,
    padding: spacing.md,
    gap: spacing.xs,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
  label: { fontWeight: '800', color: colors.textSecondary },
  input: {
    borderWidth: 2,
    borderColor: colors.blueDark,
    borderRadius: radii.md,
    padding: spacing.sm,
    backgroundColor: colors.background,
    color: colors.textPrimary,
  },
  multiline: {
    minHeight: 80,
    borderWidth: 2,
    borderColor: colors.blueDark,
    borderRadius: radii.md,
    padding: spacing.sm,
    backgroundColor: colors.background,
    color: colors.textPrimary,
    textAlignVertical: 'top',
  },
  msg: { textAlign: 'center', fontWeight: '700', color: colors.greenDark },
});