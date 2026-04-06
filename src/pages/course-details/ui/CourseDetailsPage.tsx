import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Play, FileText, HelpCircle } from 'lucide-react'
import { Header } from '@/widgets/header'
import { LessonSidebar } from '@/widgets/lesson-sidebar'
import { useCourse, useEnrolledCourses } from '@/entities/course'
import { useLesson, type Lesson } from '@/entities/lesson'
import { useAuthStore } from '@/entities/user'
import { EnrollButton } from '@/features/enroll-course'
import { Badge, Skeleton } from '@/shared/ui'

const typeIcon = {
  video:   <Play     size={20} className="text-indigo-500" />,
  article: <FileText size={20} className="text-sky-500" />,
  quiz:    <HelpCircle size={20} className="text-amber-500" />,
}

export function CourseDetailsPage() {
  const { courseId = '' } = useParams<{ courseId: string }>()
  const [activeLessonId, setActiveLessonId] = useState<string>('')

  const { data: course, isLoading: courseLoading } = useCourse(courseId)
  const { data: activeLesson }                     = useLesson(activeLessonId)

  const user       = useAuthStore(s => s.user)
  const userId     = user?.id ?? ''
  const { data: enrollments = [] } = useEnrolledCourses(userId)
  const isEnrolled = enrollments.some(e => e.courseId === courseId)

  const handleLessonSelect = (lesson: Lesson) => setActiveLessonId(lesson.id)

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        {/* Breadcrumb */}
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600">
          <ArrowLeft size={14} />
          Back to Catalog
        </Link>

        {/* Course header */}
        {courseLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        ) : course ? (
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{course.title}</h1>
              <p className="mt-1 text-slate-500 text-sm">by {course.instructor}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="default">{course.level}</Badge>
                {course.tags.map(t => <Badge key={t} variant="muted">{t}</Badge>)}
              </div>
            </div>
            <EnrollButton courseId={courseId} size="lg" />
          </div>
        ) : null}

        {/* Player + Sidebar */}
        <div className="flex gap-6 items-start">
          {/* Main player area */}
          <div className="flex-1 min-w-0 space-y-4">
            {/* Video player / lesson viewer */}
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              {activeLesson ? (
                <div>
                  {activeLesson.type === 'video' && activeLesson.videoUrl ? (
                    <div className="aspect-video bg-black">
                      <video
                        src={activeLesson.videoUrl}
                        controls
                        className="h-full w-full"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-indigo-50 to-slate-100">
                      <div className="text-center space-y-2">
                        {typeIcon[activeLesson.type]}
                        <p className="text-sm font-medium text-slate-700">
                          {activeLesson.type === 'article' ? 'Article lesson' : 'Quiz'}
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="p-5">
                    <h2 className="text-lg font-semibold text-slate-900">{activeLesson.title}</h2>
                    <p className="mt-2 text-sm text-slate-600">{activeLesson.description}</p>
                  </div>
                </div>
              ) : (
                <div className="aspect-video flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-slate-100 gap-3">
                  {isEnrolled ? (
                    <>
                      <Play size={40} className="text-indigo-300" />
                      <p className="text-slate-500 text-sm">Select a lesson to begin</p>
                    </>
                  ) : (
                    <>
                      <Play size={40} className="text-slate-300" />
                      <p className="text-slate-500 text-sm">Enroll to start watching</p>
                      <EnrollButton courseId={courseId} />
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Course description */}
            {course && (
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-800 mb-2">About this course</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{course.description}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <LessonSidebar
            courseId={courseId}
            activeLessonId={activeLessonId}
            onLessonSelect={handleLessonSelect}
          />
        </div>
      </main>
    </div>
  )
}
