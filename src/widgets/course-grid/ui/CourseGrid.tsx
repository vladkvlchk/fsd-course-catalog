import { AlertCircle } from 'lucide-react'
import { CourseCardSkeleton } from '@/shared/ui'
import { CourseCard, useCourses } from '@/entities/course'
import { EnrollButton } from '@/features/enroll-course'
import { CourseSearchInput, useSearchStore } from '@/features/course-search'
import { useDebounce } from '@/shared/lib'
import { useAuthStore } from '@/entities/user'
import { useEnrolledCourses } from '@/entities/course'

/**
 * CourseGrid widget:
 * - Owns the search input placement (CourseSearch feature)
 * - Fetches course list (Entity api via debounced search)
 * - Renders CourseCard (Entity ui) with EnrollButton (Feature) as actionSlot
 * - Knows about enrollment state to pass to the card's progress bar
 */
export function CourseGrid() {
  const rawQuery = useSearchStore(s => s.query)
  const query    = useDebounce(rawQuery, 350)

  const { data: courses = [], isLoading, isError } = useCourses(query || undefined)

  const user   = useAuthStore(s => s.user)
  const userId = user?.id ?? ''
  const { data: enrollments = [] } = useEnrolledCourses(userId)

  return (
    <section className="space-y-6">
      {/* Search bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <CourseSearchInput />
        <p className="text-sm text-slate-500 shrink-0">
          {isLoading ? 'Loading…' : `${courses.length} course${courses.length !== 1 ? 's' : ''}`}
        </p>
      </div>

      {/* Error state */}
      {isError && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={16} />
          Failed to load courses. Please try again.
        </div>
      )}

      {/* Skeleton loading */}
      {isLoading && (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <li key={i}>
              <CourseCardSkeleton />
            </li>
          ))}
        </ul>
      )}

      {/* Empty state */}
      {!isLoading && !isError && courses.length === 0 && (
        <div className="py-20 text-center text-slate-500">
          <p className="text-lg font-medium">No courses found</p>
          <p className="text-sm mt-1">Try a different search term.</p>
        </div>
      )}

      {/* Course grid */}
      {!isLoading && courses.length > 0 && (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map(course => {
            const enrollment = enrollments.find(e => e.courseId === course.id)
            return (
              <li key={course.id}>
                <CourseCard
                  course={course}
                  enrollment={enrollment}
                  actionSlot={<EnrollButton courseId={course.id} size="sm" />}
                />
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
