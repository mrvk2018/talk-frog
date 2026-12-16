-- Урок 3: отдельная иллюстрация see-you.webp (исправление лишней руки на карточке See you)
UPDATE public.lesson_structured_content
SET content = jsonb_set(
  jsonb_set(
    content,
    '{version}',
    '3'::jsonb
  ),
  '{phrases}',
  (
    SELECT coalesce(
      jsonb_agg(
        CASE
          WHEN elem->>'id' = 'see-you' THEN jsonb_set(elem, '{imageFile}', '"see-you.webp"'::jsonb)
          ELSE elem
        END
      ),
      content->'phrases'
    )
    FROM jsonb_array_elements(content->'phrases') AS elem
  )
)
WHERE lesson_id = 'z3';