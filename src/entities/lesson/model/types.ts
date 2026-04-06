export type LessonType = 'video' | 'article' | 'quiz'

export interface Lesson {
  id: string
  courseId: string
  title: string
  description: string
  type: LessonType
  durationMinutes: number
  videoUrl?: string
  order: number
}
