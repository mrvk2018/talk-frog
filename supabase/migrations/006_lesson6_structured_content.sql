-- Сид структурированного контента урока 6 (Thanks — вежливые фразы)
INSERT INTO public.lesson_structured_content (lesson_id, content, updated_by)
VALUES (
  'z6',
  '{
    "lessonId": "z6",
    "version": 1,
    "phrases": [
      {"id": "thank_you", "english": "Thank you", "ipa": "/ˈθæŋk juː/", "translationRu": "Спасибо"},
      {"id": "thanks", "english": "Thanks", "ipa": "/θæŋks/", "translationRu": "Спасибо (неформально)"},
      {"id": "you_are_welcome", "english": "You are welcome", "ipa": "/juː ɑː ˈwelkəm/", "translationRu": "Пожалуйста (в ответ на спасибо)"},
      {"id": "no_problem", "english": "No problem", "ipa": "/nəʊ ˈprɒbləm/", "translationRu": "Не за что / Без проблем"},
      {"id": "please", "english": "Please", "ipa": "/pliːz/", "translationRu": "Пожалуйста (просьба)"},
      {"id": "excuse_me", "english": "Excuse me", "ipa": "/ɪkˈskjuːz miː/", "translationRu": "Извините (обращение)"},
      {"id": "i_am_sorry", "english": "I am sorry", "ipa": "/aɪ æm ˈsɒri/", "translationRu": "Простите / Мне жаль"},
      {"id": "im_sorry", "english": "I''m sorry", "ipa": "/aɪm ˈsɒri/", "translationRu": "Простите / Мне жаль"},
      {"id": "sorry", "english": "Sorry", "ipa": "/ˈsɒri/", "translationRu": "Простите / Жаль"}
    ],
    "teacherRules": [
      {"id": "rule_thanks", "title": "Teacher Rule", "bodyRu": "Thank you — это наиболее распространённая и самая привычная версия “спасибо”, однако в разговорной речи часто можно услышать сокращённое “Thanks”. Thanks — это тоже “спасибо”, но его мы используем чаще с друзьями и знакомыми либо в неформальной обстановке."},
      {"id": "rule_welcome", "title": "Teacher Rule", "bodyRu": "Вариаций, как ответить на “Thank you” или “Thanks”, в английском очень много, но самые распространённые — You are welcome (Пожалуйста) и No problem, что дословно переводится как “Без проблем” и используется как русский вариант “Не за что”."},
      {"id": "rule_please", "title": "Teacher Rule", "bodyRu": "Добавив всего одно слово, вы уже будете звучать вежливо. Очень важно не путать его с You are welcome, которое тоже значит “пожалуйста”. Но please — это именно то слово, которое мы используем, когда что-то просим."},
      {"id": "rule_excuse_sorry", "title": "Teacher Rule", "bodyRu": "Excuse me используется чаще всего, когда мы хотим к кому-то обратиться, чтобы нас заметили. Мы не просим прощения, мы извиняемся за то, что побеспокоили кого-то своим вопросом. А вот I am sorry используется уже в значении “Простите” и “Мне жаль”. Его мы можем говорить как в ситуациях, когда мы хотим попросить прощения за что-то, так и в ситуациях, когда мы хотим выразить своё сожаление."},
      {"id": "rule_contractions", "title": "Teacher Rule", "bodyRu": "Все три варианта (I am sorry, I’m sorry, Sorry) означают одно и то же. Это просто сокращения, которые часто встречаются в этих фразах. С сокращением I’m вы уже знакомы с урока 4."}
    ]
  }'::jsonb,
  'seed'
)
ON CONFLICT (lesson_id) DO UPDATE SET
  content = EXCLUDED.content,
  updated_by = EXCLUDED.updated_by,
  updated_at = now();