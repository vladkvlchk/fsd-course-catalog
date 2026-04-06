import { BookOpen, TrendingUp } from 'lucide-react'
import { Skeleton } from '@/shared/ui'
import { LessonList } from '@/entities/lesson'
import { useCourseLessons, type Lesson } from '@/entities/lesson'
import { useEnrolledCourses } from '@/entities/course'
import { useAuthStore } from '@/entities/user'
import { LessonCompleteCheckbox } from '@/features/mark-lesson-complete'

interface LessonSidebarProps {
  courseId:        string
  activeLessonId?: string
  onLessonSelect:  (lesson: Lesson) => void
}

export function LessonSidebar({ courseId, activeLessonId, onLessonSelect }: LessonSidebarProps) {
  const user   = useAuthStore(s => s.user)
  const userId = user?.id ?? ''

  const { data: lessons = [], isLoading } = useCourseLessons(courseId)
  const { data: enrollments = [] }        = useEnrolledCourses(userId)

  const enrollment       = enrollments.find(e => e.courseId === courseId)
  const completedIds     = enrollment?.completedLessons ?? []
  const progress         = enrollment?.progress ?? 0

  if (isLoading) {
    return (
      <aside className="w-72 shrink-0 space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-10" />
        ))}
      </aside>
    )
  }

  return (
    <aside className="w-72 shrink-0 rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Header */}
      <div className="border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <BookOpen size={16} />
          Course Content
        </div>
        <span className="text-xs text-slate-400">{lessons.length} lessons</span>
      </div>

      {/* Progress bar (only for enrolled users) */}
      {enrollment && (
        <div className="px-4 py-2 border-b border-slate-100 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <TrendingUp size={12} />
              Progress
            </span>
            <span className="font-medium text-indigo-600">{progress}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Lesson list */}
      <div className="p-2 max-h-[calc(100vh-240px)] overflow-y-auto">
        <LessonList
          lessons={lessons}
          activeLessonId={activeLessonId}
          completedLessonIds={completedIds}
          onSelect={onLessonSelect}
          actionSlot={lesson => (
            <LessonCompleteCheckbox
              courseId={courseId}
              lessonId={lesson.id}
              isCompleted={completedIds.includes(lesson.id)}
            />
          )}
        />
      </div>
    </aside>
  )
}
