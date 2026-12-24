import { calculatePronunciationScore, normalizePhrase } from '@/utils/levenshtein';

const ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];

const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** Число 0–120 прописью (en) для проверки ответов урока 8. */
export function numberToEnglishWords(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 120) return '';
  if (n < 20) return ONES[n];
  if (n < 100) {
    const t = Math.floor(n / 10);
    const r = n % 10;
    return r === 0 ? TENS[t] : `${TENS[t]} ${ONES[r]}`;
  }
  if (n === 100) return 'one hundred';
  if (n < 120) {
    const rem = n - 100;
    return rem ? `one hundred ${numberToEnglishWords(rem)}` : 'one hundred';
  }
  return 'one hundred twenty';
}

export function speakEnglishNumber(n: number): string {
  return numberToEnglishWords(n).replace(/-/g, ' ');
}

function normNumWords(s: string): string {
  return normalizePhrase(s).replace(/-/g, ' ');
}

/** Варианты «I am 25» / «I'm twenty five» для возраста. */
export function buildIamAgeAcceptedForms(age: number): string[] {
  const w = numberToEnglishWords(age);
  const hyphen = w.replace(/ /g, '-');
  const forms = new Set<string>();
  for (const p of ['i am', 'i am', "i'm", 'im']) {
    forms.add(`${p} ${w}`);
    forms.add(`${p} ${hyphen}`);
    forms.add(`${p} ${age}`);
  }
  return [...forms];
}

export function validateIamAgeAnswer(text: string, age: number, passThreshold = 70): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  const accepted = buildIamAgeAcceptedForms(age);
  const n = normNumWords(trimmed);
  if (accepted.some((a) => normNumWords(a) === n)) return true;
  const best = Math.max(
    ...accepted.map((a) => calculatePronunciationScore(a, trimmed, passThreshold).similarityPercent),
  );
  return best >= passThreshold;
}

export function validatePronounAgeAnswer(
  text: string,
  pronoun: 'she' | 'he' | 'it' | 'they',
  age: number,
  passThreshold = 70,
): boolean {
  const w = numberToEnglishWords(age);
  const helpers: Record<typeof pronoun, string[]> = {
    she: ['she is', "she's"],
    he: ['he is', "he's"],
    it: ['it is', "it's"],
    they: ['they are', "they're"],
  };
  const accepted: string[] = [];
  for (const h of helpers[pronoun]) {
    accepted.push(`${h} ${w}`, `${h} ${age}`);
  }
  const n = normNumWords(text);
  if (accepted.some((a) => normNumWords(a) === n)) return true;
  const best = Math.max(
    ...accepted.map((a) => calculatePronunciationScore(a, text, passThreshold).similarityPercent),
  );
  return best >= passThreshold;
}

/** Письменный ответ без цифр (только слова). */
export function typedAnswerUsesWordsOnly(text: string): boolean {
  return !/\d/.test(text);
}