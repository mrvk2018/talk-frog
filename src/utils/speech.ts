import { Platform } from 'react-native';

export const SPEECH_LOCALE_GB = 'en-GB';

let expoSpeech: typeof import('expo-speech') | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  expoSpeech = require('expo-speech') as typeof import('expo-speech');
} catch {
  expoSpeech = null;
}

const UK_VOICE_HINTS = [/google uk english female/i, /daniel/i, /\bkate\b/i, /uk english/i, /en-gb/i];

function pickBritishVoice(): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  const ukVoices = voices.filter((v) => v.lang === 'en-GB' || v.lang.startsWith('en-GB'));
  for (const hint of UK_VOICE_HINTS) {
    const match = ukVoices.find((v) => hint.test(v.name));
    if (match) return match;
  }
  return (
    ukVoices[0] ??
    voices.find((v) => v.lang.startsWith('en-GB')) ??
    voices.find((v) => v.lang.startsWith('en'))
  );
}

export type SpeakOptions = {
  rate?: number;
  pitch?: number;
  language?: string;
  /** Не вызывать speechSynthesis.cancel() перед фразой (для цепочки реплик). */
  skipCancel?: boolean;
};

const SHORT_PRONOUN_WORDS = new Set(['i', 'they', 'it']);

function delayMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function prepareBritishPhrase(text: string): { phrase: string; rate: number; leadInMs: number } {
  const trimmed = text.trim();
  if (!trimmed) return { phrase: '', rate: 0.92, leadInMs: 0 };

  const core = trimmed.replace(/[.!?]+$/, '');
  const isSinglePronoun =
    !trimmed.includes(' ') && SHORT_PRONOUN_WORDS.has(core.toLowerCase());

  if (isSinglePronoun) {
    return { phrase: `${core}.`, rate: 0.85, leadInMs: 120 };
  }
  return { phrase: trimmed, rate: 0.92, leadInMs: 0 };
}

/** Озвучка с приоритетом en-GB (Web: speechSynthesis, native: expo-speech). */
export function speakText(text: string, options?: SpeakOptions): void {
  const phrase = text.trim();
  if (!phrase) return;

  const lang = options?.language ?? SPEECH_LOCALE_GB;
  const rate = options?.rate ?? 0.92;
  const pitch = options?.pitch ?? 1;

  if (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (!options?.skipCancel) window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = pitch;
    const voice = pickBritishVoice();
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
    return;
  }

  if (expoSpeech) {
    if (!options?.skipCancel) expoSpeech.stop();
    expoSpeech.speak(phrase, { language: lang, rate, pitch });
    return;
  }
}

/** Дождаться окончания одной фразы (для поочерёдных реплик). */
export function speakTextAsync(text: string, options?: SpeakOptions): Promise<void> {
  const phrase = text.trim();
  if (!phrase) return Promise.resolve();

  const lang = options?.language ?? SPEECH_LOCALE_GB;
  const rate = options?.rate ?? 0.92;
  const pitch = options?.pitch ?? 1;

  if (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (!options?.skipCancel) window.speechSynthesis.cancel();
    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.pitch = pitch;
      const voice = pickBritishVoice();
      if (voice) utterance.voice = voice;
      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      window.speechSynthesis.speak(utterance);
    });
  }

  if (expoSpeech) {
    if (!options?.skipCancel) expoSpeech.stop();
    return new Promise((resolve) => {
      expoSpeech!.speak(phrase, {
        language: lang,
        rate,
        pitch,
        onDone: () => resolve(),
        onStopped: () => resolve(),
        onError: () => resolve(),
      });
    });
  }

  return Promise.resolve();
}

export type DialogUtterance = { text: string; pitch?: number };

/** Реплики подряд с паузой (диалоги урока 4). */
export async function speakBritishDialogSequence(
  utterances: DialogUtterance[],
  options?: { pauseMs?: number; rate?: number },
): Promise<void> {
  const pauseMs = options?.pauseMs ?? 650;
  const rate = options?.rate ?? 0.92;
  if (!utterances.length) return;

  if (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  } else if (expoSpeech) {
    expoSpeech.stop();
  }

  for (let i = 0; i < utterances.length; i++) {
    const u = utterances[i];
    await speakTextAsync(u.text, { rate, pitch: u.pitch ?? 1, skipCancel: true });
    if (i < utterances.length - 1) await delayMs(pauseMs);
  }
}

/** Телефон: «plus,7,9,…» — слово plus целиком, цифры по одной. */
export function speakPhoneCommaAudio(raw: string, options?: { rate?: number }): void {
  const tokens = raw
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
  if (!tokens.length) return;

  const phrase = tokens
    .map((t) => {
      if (/^plus$/i.test(t)) return 'plus';
      if (/^\d$/.test(t)) return t;
      if (t === '+') return 'plus';
      return t;
    })
    .join(', ');

  speakText(phrase, { rate: options?.rate ?? 0.85 });
}

/** Посимвольное чтение (+ → plus, цифры; не разбивает слово plus на буквы). */
export function spellOutText(text: string, options?: { rate?: number }): void {
  const trimmed = text.trim();
  if (!trimmed) return;

  if (/^plus,/i.test(trimmed.replace(/\s+/g, '')) || (trimmed.includes(',') && /^plus$/i.test(trimmed.split(',')[0]?.trim()))) {
    speakPhoneCommaAudio(trimmed, options);
    return;
  }

  const raw = trimmed.toUpperCase();
  const parts = raw.split('').filter((ch) => /[A-Z0-9+ ]/.test(ch));
  const spelled = parts
    .map((ch) => {
      if (ch === '+') return 'plus';
      if (ch === ' ') return '';
      if (/\d/.test(ch)) return ch;
      return ch;
    })
    .filter(Boolean)
    .join(', ');

  speakText(spelled, { rate: options?.rate ?? 0.85 });
}

/** Британская озвучка (en-GB; для одиночных I/they/it — замедление, точка, пауза перед стартом). */
export function speakBritish(text: string, options?: { rate?: number }): void {
  const prepared = prepareBritishPhrase(text);
  const rate = options?.rate ?? prepared.rate;

  const run = () => speakText(prepared.phrase, { language: SPEECH_LOCALE_GB, rate });

  if (prepared.leadInMs > 0) setTimeout(run, prepared.leadInMs);
  else run();
}

export const speech = {
  speakText,
  spellOutText,
  speakBritish,
};