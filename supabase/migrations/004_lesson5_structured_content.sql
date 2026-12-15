-- Сид структурированного контента урока 5 (местоимения, правила редактирования в админке)
INSERT INTO public.lesson_structured_content (lesson_id, content, updated_by)
VALUES (
  'z5',
  '{
    "lessonId": "z5",
    "version": 1,
    "phrases": [
      {"id": "i", "english": "I", "ipa": "/aɪ/", "translationRu": "Я"},
      {"id": "you", "english": "You", "ipa": "/juː/", "translationRu": "Ты / Вы"},
      {"id": "we", "english": "We", "ipa": "/wiː/", "translationRu": "Мы"},
      {"id": "they", "english": "They", "ipa": "/ðeɪ/", "translationRu": "Они"},
      {"id": "he", "english": "He", "ipa": "/hiː/", "translationRu": "Он"},
      {"id": "she", "english": "She", "ipa": "/ʃiː/", "translationRu": "Она"},
      {"id": "it", "english": "It", "ipa": "/ɪt/", "translationRu": "Оно / Это"},
      {"id": "student", "english": "student", "ipa": "/ˈstjuːdnt/", "translationRu": "ученик"},
      {"id": "girl", "english": "girl", "ipa": "/ɡɜːl/", "translationRu": "девочка"},
      {"id": "boy", "english": "boy", "ipa": "/bɔɪ/", "translationRu": "мальчик"}
    ],
    "teacherRules": [
      {"id": "rule1", "title": "Teacher Rule 1", "bodyRu": "В английском языке, так же как и в русском, есть местоимения…"},
      {"id": "rule2", "title": "Teacher Rule 2", "bodyRu": "Слово You является универсальным…"},
      {"id": "rule3", "title": "Teacher Rule 3", "bodyRu": "В английском все не-люди в единственном числе — it…"},
      {"id": "rule4", "title": "Teacher Rule 4", "bodyRu": "Помните I am Jen…"},
      {"id": "rule5", "title": "Teacher Rule 5", "bodyRu": "Перед фразами полезно знать student, girl, boy…"}
    ]
  }'::jsonb,
  'seed'
)
ON CONFLICT (lesson_id) DO NOTHING;