-- Сид структурированного контента урока 7 (I'm OK — How are you?)
INSERT INTO public.lesson_structured_content (lesson_id, content, updated_by)
VALUES (
  'z7',
  '{
    "lessonId": "z7",
    "version": 1,
    "phrases": [
      {"id": "how_are_you", "english": "How are you?", "ipa": "/haʊ ɑː juː/", "translationRu": "Как ты? / Как дела?"},
      {"id": "and_you", "english": "And you?", "ipa": "/ænd juː/", "translationRu": "А ты? / А у тебя?"},
      {"id": "i_am_ok", "english": "I am OK", "ipa": "/aɪ æm ˌəʊˈkeɪ/", "translationRu": "Я в порядке"},
      {"id": "i_am_fine", "english": "I am fine", "ipa": "/aɪ æm faɪn/", "translationRu": "У меня всё нормально"},
      {"id": "i_am_great", "english": "I am great", "ipa": "/aɪ æm ɡreɪt/", "translationRu": "У меня всё замечательно"},
      {"id": "i_am_tired", "english": "I am tired", "ipa": "/aɪ æm ˈtaɪəd/", "translationRu": "Я устал"},
      {"id": "d1", "english": "I am tired. And you?", "ipa": "/aɪ æm ˈtaɪəd | ænd juː/", "translationRu": "Я устал. А у тебя?"},
      {"id": "d2", "english": "I am OK, thank you. And you?", "ipa": "/aɪ æm ˌəʊˈkeɪ | ˈθæŋk juː | ænd juː/", "translationRu": "Я в порядке, спасибо. А у тебя?"},
      {"id": "d3", "english": "I am fine, thank you. And you?", "ipa": "/aɪ æm faɪn | ˈθæŋk juː | ænd juː/", "translationRu": "У меня всё нормально, спасибо. А у тебя?"},
      {"id": "d4", "english": "I am great, thank you. And you?", "ipa": "/aɪ æm ɡreɪt | ˈθæŋk juː | ænd juː/", "translationRu": "У меня всё замечательно, спасибо. А у тебя?"}
    ],
    "teacherRules": [
      {"id": "rule_how", "title": "Teacher Rule", "bodyRu": "У вопроса “Как дела?” тоже есть множество вариаций…"},
      {"id": "rule_responses", "title": "Teacher Rule", "bodyRu": "Когда вы говорите, как у вас дела, вы начинаете с фразы “I am”…"},
      {"id": "rule_im", "title": "Teacher Rule", "bodyRu": "В этих фразах I am тоже можно сократить до I’m…"},
      {"id": "rule_and_you", "title": "Teacher Rule", "bodyRu": "Обычно мы благодарим человека за то, что он интересуется…"}
    ]
  }'::jsonb,
  'seed'
)
ON CONFLICT (lesson_id) DO UPDATE SET
  content = EXCLUDED.content,
  updated_by = EXCLUDED.updated_by,
  updated_at = now();