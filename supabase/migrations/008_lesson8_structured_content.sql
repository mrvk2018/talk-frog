-- Сид структурированного контента урока 8 (I'm 20 — возраст)
INSERT INTO public.lesson_structured_content (lesson_id, content, updated_by)
VALUES (
  'z8',
  '{
    "lessonId": "z8",
    "version": 1,
    "phrases": [
      {"id": "how_old_you", "english": "How old are you?", "ipa": "/haʊ əʊld ɑː juː/", "translationRu": "Сколько вам лет? / Сколько тебе лет?"},
      {"id": "how_old_she", "english": "How old is she?", "ipa": "/haʊ əʊld ɪz ʃiː/", "translationRu": "Сколько ей лет?"},
      {"id": "how_old_he", "english": "How old is he?", "ipa": "/haʊ əʊld ɪz hiː/", "translationRu": "Сколько ему лет?"},
      {"id": "how_old_it", "english": "How old is it?", "ipa": "/haʊ əʊld ɪz ɪt/", "translationRu": "Сколько этому лет? (Вопрос про животное / предмет)"},
      {"id": "how_old_they", "english": "How old are they?", "ipa": "/haʊ əʊld ɑː ðeɪ/", "translationRu": "Сколько им лет?"},
      {"id": "i_am", "english": "I am…", "ipa": "/aɪ æm/", "translationRu": "Мне…"},
      {"id": "she_is", "english": "She is…", "ipa": "/ʃiː ɪz/", "translationRu": "Ей…"},
      {"id": "he_is", "english": "He is…", "ipa": "/hiː ɪz/", "translationRu": "Ему…"},
      {"id": "it_is", "english": "It is…", "ipa": "/ɪt ɪz/", "translationRu": "Этому… (про животное или предмет)"},
      {"id": "they_are", "english": "They are…", "ipa": "/ðeɪ ɑː/", "translationRu": "Им…"}
    ],
    "teacherRules": [
      {"id": "rule_compound", "title": "Teacher Rule", "bodyRu": "В английском, как и в русском, чтобы сказать, например, 25, нужно сначала сказать “двадцать” (twenty), а потом “пять” (five)…"},
      {"id": "rule_i_am_1", "title": "Teacher Rule", "bodyRu": "Помните, как на вопрос What’s your name? и How are you? мы начинали отвечать фразой “I am”? Так и здесь…"},
      {"id": "rule_i_am_2", "title": "Teacher Rule", "bodyRu": "И здесь вновь можно I am сократить до I’m!"},
      {"id": "rule_how_variants", "title": "Teacher Rule", "bodyRu": "В уроке 5 мы с вами проходили местоимения… How old остаётся неизменным."},
      {"id": "rule_pronoun_ans", "title": "Teacher Rule", "bodyRu": "…местоимения… is / are как слова-помощники."}
    ]
  }'::jsonb,
  'seed'
)
ON CONFLICT (lesson_id) DO UPDATE SET
  content = EXCLUDED.content,
  updated_by = EXCLUDED.updated_by,
  updated_at = now();