export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'

export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  thumbnailUrl: string
  duration: number   // minutes
  level: CourseLevel
  tags: string[]
  rating: number
  studentsCount: number
  lessonsCount: number
  price: number      // 0 = free
}

export interface EnrolledCourse {
  courseId: string
  enrolledAt: string
  completedLessons: string[]  // lesson ids
  progress: number            // 0-100
}
