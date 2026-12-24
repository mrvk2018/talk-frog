import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { DEFAULT_LESSON1_CONTENT } from '@/data/lesson1DefaultContent';
import { DEFAULT_LESSON2_CONTENT } from '@/data/lesson2DefaultContent';
import { DEFAULT_LESSON3_CONTENT } from '@/data/lesson3DefaultContent';
import { DEFAULT_LESSON4_CONTENT } from '@/data/lesson4DefaultStructuredContent';
import { DEFAULT_LESSON5_CONTENT } from '@/data/lesson5DefaultStructuredContent';
import { DEFAULT_LESSON6_CONTENT } from '@/data/lesson6DefaultStructuredContent';
import { DEFAULT_LESSON7_CONTENT } from '@/data/lesson7DefaultStructuredContent';
import { DEFAULT_LESSON8_CONTENT } from '@/data/lesson8DefaultStructuredContent';
import type {
  Lesson3StructuredContent,
  LessonCardsStructuredContent,
  StructuredLessonId,
} from '@/types/lessonStructured';

const CACHE_KEY = '@talkfrog/lesson_structured_v2';
const CLOUD_LESSON_IDS: StructuredLessonId[] = ['z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'z7', 'z8'];

const defaults: Record<StructuredLessonId, LessonCardsStructuredContent | Lesson3StructuredContent> = {
  z1: DEFAULT_LESSON1_CONTENT,
  z2: DEFAULT_LESSON2_CONTENT,
  z3: DEFAULT_LESSON3_CONTENT,
  z4: DEFAULT_LESSON4_CONTENT,
  z5: DEFAULT_LESSON5_CONTENT,
  z6: DEFAULT_LESSON6_CONTENT,
  z7: DEFAULT_LESSON7_CONTENT,
  z8: DEFAULT_LESSON8_CONTENT,
};

let cache: Record<string, LessonCardsStructuredContent | Lesson3StructuredContent> = { ...defaults };
let hydrated = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

function mergeWithDefault<T extends LessonCardsStructuredContent>(parsed: Partial<T>, def: T): T {
  return {
    ...def,
    ...parsed,
    lessonId: def.lessonId,
    phrases: parsed.phrases?.length ? parsed.phrases : def.phrases,
    teacherRules: parsed.teacherRules?.length ? parsed.teacherRules : def.teacherRules,
  };
}

function parseLessonContent(lessonId: StructuredLessonId, raw: unknown): LessonCardsStructuredContent | null {
  if (!raw || typeof raw !== 'object') return null;
  const c = raw as LessonCardsStructuredContent;
  if (c.lessonId !== lessonId || !Array.isArray(c.phrases)) return null;

  if (lessonId === 'z3') {
    const z3 = raw as Lesson3StructuredContent;
    if (!Array.isArray(z3.scenarios) || !Array.isArray(z3.quizQuestions)) return null;
    return mergeWithDefault(z3, DEFAULT_LESSON3_CONTENT);
  }

  return mergeWithDefault(c, defaults[lessonId]);
}

export const lessonStructuredContentService = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  getLesson(lessonId: StructuredLessonId): LessonCardsStructuredContent | Lesson3StructuredContent {
    return (cache[lessonId] as LessonCardsStructuredContent | Lesson3StructuredContent) ?? defaults[lessonId];
  },

  getLesson3(): Lesson3StructuredContent {
    return (cache.z3 as Lesson3StructuredContent) ?? DEFAULT_LESSON3_CONTENT;
  },

  getDefaultLesson(lessonId: StructuredLessonId): LessonCardsStructuredContent | Lesson3StructuredContent {
    return defaults[lessonId];
  },

  getDefaultLesson3(): Lesson3StructuredContent {
    return DEFAULT_LESSON3_CONTENT;
  },

  async hydrate(): Promise<void> {
    if (hydrated) return;
    try {
      const raw = await AsyncStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, LessonCardsStructuredContent>;
        for (const id of CLOUD_LESSON_IDS) {
          if (parsed[id]) {
            const merged = parseLessonContent(id, { ...parsed[id], lessonId: id });
            if (merged) cache[id] = merged;
          }
        }
      }
    } catch {
      cache = { ...defaults };
    }

    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('lesson_structured_content')
        .select('lesson_id, content')
        .in('lesson_id', CLOUD_LESSON_IDS);

      if (!error && data) {
        for (const row of data) {
          const id = row.lesson_id as StructuredLessonId;
          if (!CLOUD_LESSON_IDS.includes(id)) continue;
          const merged = parseLessonContent(id, row.content);
          if (merged) cache[id] = merged;
        }
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cache));
      }
    }

    hydrated = true;
    notify();
  },

  async refreshFromCloud(): Promise<void> {
    hydrated = false;
    await this.hydrate();
  },

  async saveLessonToCloud(
    content: LessonCardsStructuredContent | Lesson3StructuredContent,
    adminLogin: string,
  ): Promise<{ ok: boolean; error?: string }> {
    const lessonId = content.lessonId;
    cache[lessonId] = content;
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    notify();

    const supabase = getSupabaseClient();
    if (!supabase || !isSupabaseConfigured) {
      return { ok: true, error: 'Сохранено локально (Supabase не настроен)' };
    }

    const { data, error } = await supabase.rpc('save_lesson_structured_content', {
      p_admin_login: adminLogin,
      p_lesson_id: lessonId,
      p_content: content,
    });

    if (error) return { ok: false, error: error.message };
    if (data !== true) return { ok: false, error: 'Нет прав администратора для записи' };
    return { ok: true };
  },

  async saveLesson3ToCloud(
    content: Lesson3StructuredContent,
    adminLogin: string,
  ): Promise<{ ok: boolean; error?: string }> {
    return this.saveLessonToCloud(content, adminLogin);
  },
};