import { useQuery } from '@tanstack/react-query'
import { apiInstance } from '@/shared/api'
import type { Lesson } from '../model/types'

export const lessonKeys = {
  byCourse: (courseId: string) => ['lessons', 'byCourse', courseId] as const,
  detail:   (id: string)       => ['lessons', 'detail', id]         as const,
}

export function useCourseLessons(courseId: string) {
  return useQuery({
    queryKey: lessonKeys.byCourse(courseId),
    queryFn:  () => apiInstance.get<Lesson[]>(`/courses/${courseId}/lessons`),
    enabled:  Boolean(courseId),
  })
}

export function useLesson(id: string) {
  return useQuery({
    queryKey: lessonKeys.detail(id),
    queryFn:  () => apiInstance.get<Lesson>(`/lessons/${id}`),
    enabled:  Boolean(id),
  })
}
