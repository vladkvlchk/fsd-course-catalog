import { BookmarkPlus, CheckCheck } from 'lucide-react'
import { Button } from '@/shared/ui'
import { useAuthStore } from '@/entities/user'
import { useEnrolledCourses } from '@/entities/course'
import { useEnrollCourse } from '../api/enrollCourse'

interface EnrollButtonProps {
  courseId: string
  size?: 'sm' | 'md' | 'lg'
}

export function EnrollButton({ courseId, size = 'md' }: EnrollButtonProps) {
  const user       = useAuthStore(s => s.user)
  const userId     = user?.id ?? ''

  const { data: enrollments = [] } = useEnrolledCourses(userId)
  const isEnrolled = enrollments.some(e => e.courseId === courseId)

  const { mutate: enroll, isPending } = useEnrollCourse(userId)

  if (!user) return null

  if (isEnrolled) {
    return (
      <Button variant="secondary" size={size} disabled>
        <CheckCheck size={14} />
        Enrolled
      </Button>
    )
  }

  return (
    <Button
      size={size}
      isLoading={isPending}
      onClick={() => enroll({ userId, courseId })}
    >
      <BookmarkPlus size={14} />
      Enroll
    </Button>
  )
}
