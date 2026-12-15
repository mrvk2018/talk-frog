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

/** Озвучка с приоритетом en-GB (Web: speechSynthesis, native: expo-speech). */
export function speakText(text: string, options?: { rate?: number; language?: string }): void {
  const phrase = text.trim();
  if (!phrase) return;

  const lang = options?.language ?? SPEECH_LOCALE_GB;
  const rate = options?.rate ?? 0.92;

  if (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = lang;
    utterance.rate = rate;
    const voice = pickBritishVoice();
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
    return;
  }

  if (expoSpeech) {
    expoSpeech.speak(phrase, { language: lang, rate });
    return;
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

/** Британская озвучка (en-GB, ~0.92). */
export function speakBritish(text: string, options?: { rate?: number }): void {
  speakText(text, { language: SPEECH_LOCALE_GB, rate: options?.rate ?? 0.92 });
}

export const speech = {
  speakText,
  spellOutText,
  speakBritish,
};