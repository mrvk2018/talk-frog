import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FloatingButton } from '@/components/ui/FloatingButton';
import { lessonCard } from '@/components/lesson/lessonStyles';
import { PronunciationPracticeBlock } from '@/components/lesson/PronunciationPracticeBlock';
import { Lesson4WordOrderBuild, type WordOrderTask } from '@/components/lesson4/Lesson4WordOrderBuild';
import { Lesson3TeacherRule } from '@/components/lesson3/Lesson3TeacherRule';
import { Lesson6MatchStep } from '@/components/lesson6/Lesson6StepViews';
import type { HowOldChoice, Lesson8Phrase } from '@/data/lesson8Content';
import {
  lesson8AcceptHowAreYou,
  lesson8AcceptIamAge,
  lesson8AcceptQuestion,
  L8_FINAL_LESSON7_PROMPT_RU,
} from '@/data/lesson8Content';
import { speakBritish } from '@/utils/speech';
import { typedAnswerUsesWordsOnly } from '@/utils/englishNumberWords';
import { colors, floatingShadow, radii, spacing } from '@/theme/theme';

const HOW_OLD_OPTIONS: HowOldChoice[] = [
  'How old is she?',
  'How old is he?',
  'How old is it?',
  'How old are they?',
];

export function Lesson8IntroCardStep({
  titleRu,
  introRu,
  card,
  onComplete,
}: {
  titleRu: string;
  introRu?: string;
  card: Lesson8Phrase;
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
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson8CardsRulesStep({
  titleRu,
  cards,
  rules,
  onComplete,
}: {
  titleRu: string;
  cards: Lesson8Phrase[];
  rules: string[];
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
      {rules.map((r, i) => (
        <Lesson3TeacherRule key={i} title="Teacher Rule" bodyRu={r} />
      ))}
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson8WordOrderStep({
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

export function Lesson8QuestionSpeakStep({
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
  const [spoken, setSpoken] = useState('');
  const [typed, setTyped] = useState('');

  const check = () => {
    const raw = spoken.trim() || typed.trim();
    if (lesson8AcceptQuestion(raw, phrase)) onComplete(100);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <FloatingButton title="🔊 Эталон UK" tone="blue" onPress={() => speakBritish(phrase)} />
      <PronunciationPracticeBlock
        expectedText={phrase}
        passThreshold={passThreshold}
        onSpokenTextChange={setSpoken}
      />
      <TextInput
        value={typed}
        onChangeText={setTyped}
        placeholder="Или введите вопрос…"
        style={lessonCard.input}
        autoCapitalize="none"
      />
      <FloatingButton title="Проверить" tone="green" onPress={check} disabled={!spoken.trim() && !typed.trim()} />
    </View>
  );
}

export function Lesson8NumberRecapStep({
  titleRu,
  sections,
  onComplete,
}: {
  titleRu: string;
  sections: { titleRu: string; items: { word: string }[] }[];
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      {sections.map((sec) => (
        <View key={sec.titleRu} style={styles.section}>
          <Text style={styles.sectionTitle}>{sec.titleRu}</Text>
          <View style={styles.chipRow}>
            {sec.items.map((it) => (
              <FloatingButton
                key={it.word}
                title={`🔊 ${it.word}`}
                tone="blue"
                size="md"
                onPress={() => speakBritish(it.word)}
              />
            ))}
          </View>
        </View>
      ))}
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson8DigitWordMatchStep({
  titleRu,
  pairs,
  onComplete,
}: {
  titleRu: string;
  pairs: { id: string; digit: string; word: string }[];
  onComplete: (score: number) => void;
}) {
  const matchPairs = pairs.map((p) => ({ id: p.id, ru: p.digit, en: p.word }));
  return <Lesson6MatchStep titleRu={titleRu} pairs={matchPairs} onComplete={onComplete} />;
}

export function Lesson8CompoundRuleStep({
  titleRu,
  ruleRu,
  examples,
  onComplete,
}: {
  titleRu: string;
  ruleRu: string;
  examples: { digits: string; speak: string }[];
  onComplete: (score: number) => void;
}) {
  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Lesson3TeacherRule title="Teacher Rule" bodyRu={ruleRu} />
      {examples.map((ex) => (
        <Pressable key={ex.digits} style={[styles.exampleRow, floatingShadow]} onPress={() => speakBritish(ex.speak)}>
          <Text style={styles.exampleDigits}>{ex.digits}</Text>
          <Text style={styles.exampleSpeak}>— {ex.speak}</Text>
          <Text style={styles.playHint}>🔊</Text>
        </Pressable>
      ))}
      <FloatingButton title="Далее →" tone="green" size="lg" onPress={() => onComplete(100)} />
    </View>
  );
}

export function Lesson8DigitAudioQuizStep({
  titleRu,
  items,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; speak: string; options: string[]; correct: string }[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const item = items[idx];

  const pick = (opt: string) => {
    const hit = opt === item.correct;
    const next = correct + (hit ? 1 : 0);
    setCorrect(next);
    if (idx >= items.length - 1) onComplete(Math.round((next / items.length) * 100));
    else setIdx((i) => i + 1);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <FloatingButton title="🔊 Прослушать" tone="blue" size="hero" onPress={() => speakBritish(item.speak)} />
      {item.options.map((o) => (
        <FloatingButton key={o} title={o} tone="green" onPress={() => pick(o)} />
      ))}
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson8IamAgeSequenceStep({
  titleRu,
  items,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; ru: string; age: number }[];
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [hits, setHits] = useState(0);
  const [spoken, setSpoken] = useState('');
  const [typed, setTyped] = useState('');
  const item = items[idx];

  const check = () => {
    const raw = spoken.trim() || typed.trim();
    if (lesson8AcceptIamAge(raw, item.age, passThreshold)) {
      const next = hits + 1;
      setHits(next);
      setSpoken('');
      setTyped('');
      if (idx >= items.length - 1) onComplete(Math.round((next / items.length) * 100));
      else setIdx((i) => i + 1);
    }
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={styles.quizRu}>{item.ru}</Text>
      <PronunciationPracticeBlock
        key={item.id}
        expectedText={`I am ${item.age}`}
        passThreshold={passThreshold}
        onSpokenTextChange={setSpoken}
      />
      <TextInput value={typed} onChangeText={setTyped} placeholder="I am … / I'm …" style={lessonCard.input} />
      <FloatingButton title="Проверить" tone="green" onPress={check} disabled={!spoken.trim() && !typed.trim()} />
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson8OwnAgeStep({
  titleRu,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [phase, setPhase] = useState<'digit' | 'answer'>('digit');
  const [age, setAge] = useState('');
  const [spoken, setSpoken] = useState('');
  const [typed, setTyped] = useState('');
  const [warn, setWarn] = useState('');

  const ageNum = parseInt(age, 10);

  const goAnswer = () => {
    if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
      setWarn('Введите целое число от 1 до 120');
      return;
    }
    setWarn('');
    setPhase('answer');
  };

  const checkAnswer = () => {
    if (!Number.isInteger(ageNum)) return;
    const raw = spoken.trim() || typed.trim();
    if (typed.trim() && !typedAnswerUsesWordsOnly(typed)) {
      setWarn('В письменном ответе используйте слова, не цифры (например: I am twenty).');
      return;
    }
    if (lesson8AcceptIamAge(raw, ageNum, passThreshold)) onComplete(100);
    else setWarn('Попробуйте: I am … / I\'m … + возраст словами или цифрой (в голосе).');
  };

  if (phase === 'digit') {
    return (
      <View style={lessonCard.card}>
        <Text style={lessonCard.title}>{titleRu} — шаг A</Text>
        <Text style={lessonCard.instructions}>Введите свой возраст цифрой (1–120).</Text>
        <TextInput
          value={age}
          onChangeText={setAge}
          keyboardType="number-pad"
          placeholder="Возраст"
          style={lessonCard.input}
        />
        {warn ? <Text style={styles.warn}>{warn}</Text> : null}
        <FloatingButton title="Далее →" tone="green" onPress={goAnswer} />
      </View>
    );
  }

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu} — шаг B</Text>
      <FloatingButton title="🔊 How old are you?" tone="blue" size="hero" onPress={() => speakBritish('How old are you?')} />
      <Text style={lessonCard.instructions}>
        Ответьте о возрасте {ageNum}. В тексте — только словами; голосом можно и цифрой.
      </Text>
      <PronunciationPracticeBlock
        expectedText={`I am ${ageNum}`}
        passThreshold={passThreshold}
        onSpokenTextChange={setSpoken}
      />
      <TextInput value={typed} onChangeText={setTyped} placeholder="I am twenty…" style={lessonCard.input} />
      {warn ? <Text style={styles.warn}>{warn}</Text> : null}
      <FloatingButton title="Проверить ответ" tone="green" onPress={checkAnswer} disabled={!spoken.trim() && !typed.trim()} />
    </View>
  );
}

export function Lesson8HowOldSituationsStep({
  titleRu,
  items,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; contextRu: string; correct: HowOldChoice; noteRu?: string }[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [hits, setHits] = useState(0);
  const [note, setNote] = useState('');
  const item = items[idx];

  const pick = (choice: HowOldChoice) => {
    if (choice !== item.correct) return;
    speakBritish(choice);
    if (item.noteRu) setNote(item.noteRu);
    const next = hits + 1;
    setTimeout(() => {
      setNote('');
      setHits(next);
      if (idx >= items.length - 1) onComplete(Math.round((next / items.length) * 100));
      else setIdx((i) => i + 1);
    }, item.noteRu ? 1200 : 500);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <View style={[styles.situationCard, floatingShadow]}>
        <Text style={styles.situationText}>{item.contextRu}</Text>
      </View>
      {note ? <Text style={styles.note}>{note}</Text> : null}
      {HOW_OLD_OPTIONS.map((c) => (
        <FloatingButton key={c} title={c} tone="blue" size="md" onPress={() => pick(c)} />
      ))}
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export function Lesson8HowAreYouRecallStep({
  titleRu,
  passThreshold,
  onComplete,
}: {
  titleRu: string;
  passThreshold: number;
  onComplete: (score: number) => void;
}) {
  const [spoken, setSpoken] = useState('');
  const [typed, setTyped] = useState('');

  const check = () => {
    const raw = spoken.trim() || typed.trim();
    if (lesson8AcceptHowAreYou(raw)) onComplete(100);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <Text style={lessonCard.instructions}>Повторение урока 7: скажите или напишите вопрос по-английски.</Text>
      <Text style={styles.quizRu}>{L8_FINAL_LESSON7_PROMPT_RU}</Text>
      <PronunciationPracticeBlock
        expectedText="How are you?"
        passThreshold={passThreshold}
        onSpokenTextChange={setSpoken}
      />
      <TextInput
        value={typed}
        onChangeText={setTyped}
        placeholder="How are you"
        style={lessonCard.input}
        autoCapitalize="none"
      />
      <FloatingButton title="Проверить" tone="green" onPress={check} disabled={!spoken.trim() && !typed.trim()} />
    </View>
  );
}

export function Lesson8AnswerChoiceSituationsStep({
  titleRu,
  items,
  onComplete,
}: {
  titleRu: string;
  items: { id: string; contextRu: string; choices: string[]; correct: string; noteRu?: string }[];
  onComplete: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [hits, setHits] = useState(0);
  const [note, setNote] = useState('');
  const item = items[idx];

  const pick = (c: string) => {
    if (c !== item.correct) return;
    speakBritish(c);
    if (item.noteRu) setNote(item.noteRu);
    const next = hits + 1;
    setTimeout(() => {
      setNote('');
      setHits(next);
      if (idx >= items.length - 1) onComplete(Math.round((next / items.length) * 100));
      else setIdx((i) => i + 1);
    }, item.noteRu ? 1200 : 500);
  };

  return (
    <View style={lessonCard.card}>
      <Text style={lessonCard.title}>{titleRu}</Text>
      <View style={[styles.situationCard, floatingShadow]}>
        <Text style={styles.situationText}>{item.contextRu}</Text>
      </View>
      {note ? <Text style={styles.note}>{note}</Text> : null}
      {item.choices.map((c) => (
        <FloatingButton key={c} title={c} tone="green" onPress={() => pick(c)} />
      ))}
      <Text style={lessonCard.hint}>
        {idx + 1} / {items.length}
      </Text>
    </View>
  );
}

export { Lesson6MatchStep as Lesson8MatchStep };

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
  section: { gap: spacing.xs },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: colors.greenDark },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.blueDark,
    backgroundColor: colors.backgroundAlt,
  },
  exampleDigits: { fontSize: 22, fontWeight: '900', color: colors.textPrimary },
  exampleSpeak: { flex: 1, fontSize: 15, fontWeight: '700', color: colors.blueDark },
  playHint: { fontSize: 18 },
  quizRu: { fontSize: 18, fontWeight: '800', textAlign: 'center', color: colors.textPrimary },
  situationCard: {
    backgroundColor: colors.background,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: colors.blueDark,
    padding: spacing.md,
  },
  situationText: { fontSize: 15, fontWeight: '600', lineHeight: 22 },
  note: { fontSize: 14, fontWeight: '700', color: colors.greenDark, textAlign: 'center' },
  warn: { fontSize: 14, fontWeight: '700', color: '#C62828', textAlign: 'center' },
});