-- Урок 3: отдельная иллюстрация bye.webp (исправление лишней руки на карточке Bye)
UPDATE public.lesson_structured_content
SET content = jsonb_set(
  jsonb_set(
    content,
    '{version}',
    '2'::jsonb
  ),
  '{phrases}',
  (
    SELECT coalesce(
      jsonb_agg(
        CASE
          WHEN elem->>'id' = 'bye' THEN jsonb_set(elem, '{imageFile}', '"bye.webp"'::jsonb)
          ELSE elem
        END
      ),
      content->'phrases'
    )
    FROM jsonb_array_elements(content->'phrases') AS elem
  )
)
WHERE lesson_id = 'z3';