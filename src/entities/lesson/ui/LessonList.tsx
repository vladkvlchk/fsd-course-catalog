import { PlayCircle, FileText, HelpCircle, CheckCircle2, Lock } from 'lucide-react'
import type { Lesson } from '../model/types'

interface LessonListProps {
  lessons: Lesson[]
  activeLessonId?: string
  completedLessonIds?: string[]
  /** Slot injected by features (e.g. MarkLessonComplete checkbox). */
  actionSlot?: (lesson: Lesson) => React.ReactNode
  onSelect?: (lesson: Lesson) => void
}

const typeIcon = {
  video:   <PlayCircle size={16} className="text-indigo-500" />,
  article: <FileText  size={16} className="text-sky-500"    />,
  quiz:    <HelpCircle size={16} className="text-amber-500" />,
}

export function LessonList({
  lessons,
  activeLessonId,
  completedLessonIds = [],
  actionSlot,
  onSelect,
}: LessonListProps) {
  return (
    <ol className="space-y-1">
      {lessons.map((lesson, idx) => {
        const isActive    = lesson.id === activeLessonId
        const isCompleted = completedLessonIds.includes(lesson.id)
        const isLocked    = idx > 0 && !completedLessonIds.includes(lessons[idx - 1].id)

        return (
          <li
            key={lesson.id}
            role="button"
            tabIndex={isLocked ? -1 : 0}
            onClick={() => !isLocked && onSelect?.(lesson)}
            onKeyDown={e => e.key === 'Enter' && !isLocked && onSelect?.(lesson)}
            className={[
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
              isActive  ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-700',
              isLocked  ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-50',
            ].join(' ')}
          >
            {/* Order / completion indicator */}
            <span className="shrink-0 w-5 text-center">
              {isCompleted
                ? <CheckCircle2 size={16} className="text-green-500" />
                : isLocked
                  ? <Lock size={14} className="text-slate-400" />
                  : <span className="text-xs text-slate-400">{lesson.order}</span>}
            </span>

            {typeIcon[lesson.type]}

            <span className="flex-1 truncate">{lesson.title}</span>

            <span className="shrink-0 text-xs text-slate-400">{lesson.durationMinutes}m</span>

            {actionSlot && !isLocked && (
              <span onClick={e => e.stopPropagation()}>
                {actionSlot(lesson)}
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
