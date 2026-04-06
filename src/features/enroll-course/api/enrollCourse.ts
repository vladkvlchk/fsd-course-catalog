import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiInstance } from '@/shared/api'
import { courseKeys, type EnrolledCourse } from '@/entities/course'

interface EnrollPayload {
  userId:   string
  courseId: string
}

async function enrollInCourse(payload: EnrollPayload): Promise<EnrolledCourse> {
  return apiInstance.post<EnrolledCourse>(`/users/${payload.userId}/enrollments`, {
    courseId: payload.courseId,
  })
}

/**
 * Mutation with optimistic update:
 * 1. Immediately add a skeleton enrollment to the cache.
 * 2. On success, replace with the real server response.
 * 3. On error, roll back to the previous state.
 */
export function useEnrollCourse(userId: string) {
  const queryClient = useQueryClient()
  const queryKey    = courseKeys.enrolled(userId)

  return useMutation({
    mutationFn: enrollInCourse,

    onMutate: async ({ courseId }) => {
      // Cancel in-flight refetches to avoid overwriting our optimistic update
      await queryClient.cancelQueries({ queryKey })

      const previous = queryClient.getQueryData<EnrolledCourse[]>(queryKey)

      // Optimistically append the new enrollment
      const optimistic: EnrolledCourse = {
        courseId,
        enrolledAt:        new Date().toISOString(),
        completedLessons:  [],
        progress:          0,
      }

      queryClient.setQueryData<EnrolledCourse[]>(queryKey, (old = []) => [
        ...old,
        optimistic,
      ])

      return { previous }
    },

    onError: (_err, _vars, context) => {
      // Roll back
      if (context?.previous !== undefined) {
        queryClient.setQueryData(queryKey, context.previous)
      }
    },

    onSettled: () => {
      // Always sync with the server after mutation settles
      queryClient.invalidateQueries({ queryKey })
    },
  })
}
