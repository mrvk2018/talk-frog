import {
  isSingleLatinLetter,
  letterSpeakPhraseForTts,
  speakAlphabetLetterTts,
  spellOutLessonText,
} from '@/utils/letterTtsEnGb';
import { speakPhoneCommaAudio, speakText as speakEnGb, spellOutText } from '@/utils/speech';

/** Озвучка шага: слово, буква или посимвольно (аббревиатуры, телефоны). */
export function playLessonAudio(textToSpeak: string, opts?: { forceSpellOut?: boolean }): void {
  const raw = textToSpeak.trim();
  if (!raw) return;

  const isLetterCommaList =
    raw.includes(',') && raw.split(',').every((p) => isSingleLatinLetter(p.trim()) || !p.trim());

  if (isSingleLatinLetter(raw) || isLetterCommaList) {
    speakAlphabetLetterTts(raw);
    return;
  }

  const spell =
    opts?.forceSpellOut ||
    (/^plus[\d,]/i.test(raw) || (raw.includes('plus') && /\d/.test(raw)));

  if (spell) {
    if (/^plus,/i.test(raw.replace(/\s+/g, '')) || (raw.includes('plus') && /\d/.test(raw))) {
      speakPhoneCommaAudio(raw);
      return;
    }
    const compact = raw.replace(/\s+/g, '').replace(/,/g, '');
    if (/^\+?[\d,]+$/.test(compact)) {
      spellOutText(compact);
    } else {
      spellOutLessonText(compact);
    }
    return;
  }

  if (raw.includes(',')) {
    speakEnGb(letterSpeakPhraseForTts(raw));
    return;
  }

  speakEnGb(raw);
}