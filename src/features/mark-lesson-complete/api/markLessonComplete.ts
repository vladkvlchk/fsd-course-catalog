import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiInstance } from '@/shared/api'
import { courseKeys, type EnrolledCourse } from '@/entities/course'
import { lessonKeys } from '@/entities/lesson'

interface MarkPayload {
  userId:   string
  courseId: string
  lessonId: string
  done:     boolean
}

async function markLesson(payload: MarkPayload): Promise<EnrolledCourse> {
  return apiInstance.patch<EnrolledCourse>(
    `/users/${payload.userId}/enrollments/${payload.courseId}/lessons/${payload.lessonId}`,
    { completed: payload.done },
  )
}

export function useMarkLessonComplete(userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: markLesson,

    onMutate: async ({ courseId, lessonId, done }) => {
      const enrollKey = courseKeys.enrolled(userId)
      await queryClient.cancelQueries({ queryKey: enrollKey })

      const previous = queryClient.getQueryData<EnrolledCourse[]>(enrollKey)

      // Optimistically toggle completion
      queryClient.setQueryData<EnrolledCourse[]>(enrollKey, (old = []) =>
        old.map(e => {
          if (e.courseId !== courseId) return e
          const completed = done
            ? [...new Set([...e.completedLessons, lessonId])]
            : e.completedLessons.filter(id => id !== lessonId)
          return { ...e, completedLessons: completed }
        }),
      )

      return { previous, enrollKey }
    },

    onError: (_err, _vars, context) => {
      if (context) {
        queryClient.setQueryData(context.enrollKey, context.previous)
      }
    },

    onSettled: (_data, _err, { courseId }) => {
      queryClient.invalidateQueries({ queryKey: courseKeys.enrolled(userId) })
      queryClient.invalidateQueries({ queryKey: lessonKeys.byCourse(courseId) })
    },
  })
}
