import { LessonStructuredEditor } from '@/components/admin/LessonStructuredEditor';
import type { Lesson3StructuredContent } from '@/types/lessonStructured';

type Props = {
  visible: boolean;
  adminLogin: string;
  initial: Lesson3StructuredContent;
  onClose: () => void;
  onSaved: () => void;
};

/** @deprecated Используйте LessonStructuredEditor с lessonId="z3" */
export function Lesson3StructuredEditor(props: Props) {
  return <LessonStructuredEditor {...props} lessonId="z3" />;
}