import { useQuery } from '@tanstack/react-query'
import { apiInstance } from '@/shared/api'
import type { Course, EnrolledCourse } from '../model/types'

// ─── Query keys ─────────────────────────────────────────────────────────────

export const courseKeys = {
  all:      ['courses']                              as const,
  list:     (search?: string) => ['courses', 'list', { search }] as const,
  detail:   (id: string)      => ['courses', 'detail', id]       as const,
  enrolled: (userId: string)  => ['courses', 'enrolled', userId] as const,
}

// ─── Hooks ──────────────────────────────────────────────────────────────────

export function useCourses(search?: string) {
  return useQuery({
    queryKey: courseKeys.list(search),
    queryFn:  () =>
      apiInstance.get<Course[]>('/courses', search ? { params: { search } } : {}),
  })
}

export function useCourse(id: string) {
  return useQuery({
    queryKey: courseKeys.detail(id),
    queryFn:  () => apiInstance.get<Course>(`/courses/${id}`),
    enabled:  Boolean(id),
  })
}

export function useEnrolledCourses(userId: string) {
  return useQuery({
    queryKey: courseKeys.enrolled(userId),
    queryFn:  () => apiInstance.get<EnrolledCourse[]>(`/users/${userId}/enrollments`),
    enabled:  Boolean(userId),
  })
}
