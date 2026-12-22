import { DEV_UNLOCK_ALL_LESSONS } from '@/config/devFlags';
import type { ZeroLevelLesson } from '@/types/lesson';

export function isLessonLockedForGuest(
  isGuest: boolean,
  lesson: Pick<ZeroLevelLesson, 'isLockedForGuest'>,
): boolean {
  if (DEV_UNLOCK_ALL_LESSONS) return false;
  return Boolean(isGuest && lesson.isLockedForGuest);
}