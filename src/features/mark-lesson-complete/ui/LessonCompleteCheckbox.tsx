import { useAuthStore } from '@/entities/user'
import { useMarkLessonComplete } from '../api/markLessonComplete'

interface LessonCompleteCheckboxProps {
  courseId:    string
  lessonId:    string
  isCompleted: boolean
}

export function LessonCompleteCheckbox({
  courseId,
  lessonId,
  isCompleted,
}: LessonCompleteCheckboxProps) {
  const user   = useAuthStore(s => s.user)
  const userId = user?.id ?? ''

  const { mutate: mark, isPending } = useMarkLessonComplete(userId)

  if (!user) return null

  return (
    <input
      type="checkbox"
      aria-label="Mark lesson complete"
      checked={isCompleted}
      disabled={isPending}
      onChange={e =>
        mark({ userId, courseId, lessonId, done: e.target.checked })
      }
      className="h-4 w-4 rounded border-slate-300 text-indigo-600 cursor-pointer
                 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 disabled:opacity-50"
    />
  )
}
