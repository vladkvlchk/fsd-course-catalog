/**
 * Mock API — intercepts fetch calls and returns synthetic data with
 * a simulated network delay. Drop this file when connecting a real backend.
 *
 * Intercepted routes:
 *   GET  /api/courses                      → Course[]
 *   GET  /api/courses/:id                  → Course
 *   GET  /api/courses/:id/lessons          → Lesson[]
 *   GET  /api/lessons/:id                  → Lesson
 *   GET  /api/users/:id/enrollments        → EnrolledCourse[]
 *   POST /api/users/:id/enrollments        → EnrolledCourse
 *   PATCH /api/users/:id/enrollments/:cid/lessons/:lid → EnrolledCourse
 */

import type { Course, EnrolledCourse } from '@/entities/course'
import type { Lesson } from '@/entities/lesson'

// ─── Seed data ───────────────────────────────────────────────────────────────

const COURSES: Course[] = [
  {
    id:            'c1',
    title:         'React & TypeScript: The Complete Guide',
    description:   'Build type-safe React applications from scratch. Covers hooks, context, performance patterns, and advanced TypeScript generics.',
    instructor:    'Sarah Chen',
    thumbnailUrl:  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80',
    duration:      720,
    level:         'intermediate',
    tags:          ['React', 'TypeScript', 'Frontend'],
    rating:        4.8,
    studentsCount: 12540,
    lessonsCount:  42,
    price:         0,
  },
  {
    id:            'c2',
    title:         'Feature-Sliced Design in Practice',
    description:   'Learn the FSD architectural methodology for large-scale React apps. Real-world refactoring from chaos to clean layered structure.',
    instructor:    'Alex Ivanov',
    thumbnailUrl:  'https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=600&q=80',
    duration:      480,
    level:         'advanced',
    tags:          ['Architecture', 'React', 'FSD'],
    rating:        4.9,
    studentsCount: 3210,
    lessonsCount:  28,
    price:         49,
  },
  {
    id:            'c3',
    title:         'CSS Mastery: Tailwind & Design Systems',
    description:   'From utility-first fundamentals to building a full design system with Tailwind CSS, dark mode, and component theming.',
    instructor:    'Maria Santos',
    thumbnailUrl:  'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&q=80',
    duration:      360,
    level:         'beginner',
    tags:          ['CSS', 'Tailwind', 'Design'],
    rating:        4.6,
    studentsCount: 8920,
    lessonsCount:  24,
    price:         0,
  },
  {
    id:            'c4',
    title:         'State Management Deep Dive: Zustand & React Query',
    description:   'Comprehensive guide to modern React state management. Client state with Zustand, server state with TanStack Query, and when to use each.',
    instructor:    'David Park',
    thumbnailUrl:  'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80',
    duration:      540,
    level:         'intermediate',
    tags:          ['Zustand', 'React Query', 'State'],
    rating:        4.7,
    studentsCount: 5670,
    lessonsCount:  33,
    price:         39,
  },
  {
    id:            'c5',
    title:         'Node.js API Development with TypeScript',
    description:   'Build production-ready REST APIs with Node.js, Fastify, Zod validation, Prisma ORM and comprehensive testing.',
    instructor:    'Emma Wilson',
    thumbnailUrl:  'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&q=80',
    duration:      600,
    level:         'intermediate',
    tags:          ['Node.js', 'API', 'Backend'],
    rating:        4.5,
    studentsCount: 7830,
    lessonsCount:  38,
    price:         0,
  },
  {
    id:            'c6',
    title:         'Testing React Applications',
    description:   'Testing strategies from unit to e2e. Vitest, React Testing Library, Playwright, and TDD workflow for confident refactoring.',
    instructor:    'James Liu',
    thumbnailUrl:  'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=80',
    duration:      420,
    level:         'advanced',
    tags:          ['Testing', 'Vitest', 'Playwright'],
    rating:        4.8,
    studentsCount: 4120,
    lessonsCount:  26,
    price:         59,
  },
]

function makeLessons(courseId: string, count: number): Lesson[] {
  const types: Lesson['type'][] = ['video', 'article', 'quiz']
  return Array.from({ length: count }, (_, i) => ({
    id:              `${courseId}-l${i + 1}`,
    courseId,
    title:           `Lesson ${i + 1}: ${['Introduction', 'Core Concepts', 'Hands-on Practice', 'Advanced Patterns', 'Best Practices', 'Review'][i % 6]}`,
    description:     `In-depth exploration of topic ${i + 1}. Contains practical examples and exercises to reinforce learning.`,
    type:            types[i % 3],
    durationMinutes: 5 + (i % 4) * 5,
    videoUrl:        types[i % 3] === 'video' ? `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4` : undefined,
    order:           i + 1,
  }))
}

// Mutable enrollment store (per session)
const enrollmentStore: Map<string, EnrolledCourse[]> = new Map([
  ['user-1', []],
])

// ─── Router ──────────────────────────────────────────────────────────────────

type MockHandler = (
  url: URL,
  init: RequestInit,
) => Promise<unknown>

const routes: Array<{ method: string; pattern: RegExp; handler: MockHandler }> = [
  // GET /api/courses
  {
    method:  'GET',
    pattern: /^\/api\/courses$/,
    handler: async (url) => {
      const search = url.searchParams.get('search')?.toLowerCase() ?? ''
      return search
        ? COURSES.filter(
            c =>
              c.title.toLowerCase().includes(search) ||
              c.tags.some(t => t.toLowerCase().includes(search)) ||
              c.instructor.toLowerCase().includes(search),
          )
        : COURSES
    },
  },

  // GET /api/courses/:id
  {
    method:  'GET',
    pattern: /^\/api\/courses\/([^/]+)$/,
    handler: async (url) => {
      const id = url.pathname.split('/').pop()!
      const course = COURSES.find(c => c.id === id)
      if (!course) throw { status: 404, message: 'Course not found' }
      return course
    },
  },

  // GET /api/courses/:id/lessons
  {
    method:  'GET',
    pattern: /^\/api\/courses\/([^/]+)\/lessons$/,
    handler: async (url) => {
      const parts    = url.pathname.split('/')
      const courseId = parts[parts.length - 2]
      const course   = COURSES.find(c => c.id === courseId)
      if (!course) throw { status: 404, message: 'Course not found' }
      return makeLessons(courseId, course.lessonsCount)
    },
  },

  // GET /api/lessons/:id
  {
    method:  'GET',
    pattern: /^\/api\/lessons\/([^/]+)$/,
    handler: async (url) => {
      const lessonId = url.pathname.split('/').pop()!
      const courseId = lessonId.split('-l')[0]
      const idx      = parseInt(lessonId.split('-l')[1], 10) - 1
      const course   = COURSES.find(c => c.id === courseId)
      if (!course) throw { status: 404, message: 'Lesson not found' }
      return makeLessons(courseId, course.lessonsCount)[idx]
    },
  },

  // GET /api/users/:id/enrollments
  {
    method:  'GET',
    pattern: /^\/api\/users\/([^/]+)\/enrollments$/,
    handler: async (url) => {
      const userId = url.pathname.split('/')[3]
      return enrollmentStore.get(userId) ?? []
    },
  },

  // POST /api/users/:id/enrollments
  {
    method:  'POST',
    pattern: /^\/api\/users\/([^/]+)\/enrollments$/,
    handler: async (url, init) => {
      const userId  = url.pathname.split('/')[3]
      const body    = JSON.parse((init.body as string) ?? '{}')
      const { courseId } = body as { courseId: string }

      const existing = enrollmentStore.get(userId) ?? []
      if (existing.some(e => e.courseId === courseId)) {
        return existing.find(e => e.courseId === courseId)
      }

      const enrollment: EnrolledCourse = {
        courseId,
        enrolledAt:       new Date().toISOString(),
        completedLessons: [],
        progress:         0,
      }

      enrollmentStore.set(userId, [...existing, enrollment])
      return enrollment
    },
  },

  // PATCH /api/users/:uid/enrollments/:cid/lessons/:lid
  {
    method:  'PATCH',
    pattern: /^\/api\/users\/([^/]+)\/enrollments\/([^/]+)\/lessons\/([^/]+)$/,
    handler: async (url, init) => {
      const parts    = url.pathname.split('/')
      const userId   = parts[3]
      const courseId = parts[5]
      const lessonId = parts[7]
      const body     = JSON.parse((init.body as string) ?? '{}')
      const { completed } = body as { completed: boolean }

      const enrollments = enrollmentStore.get(userId) ?? []
      const enrollment  = enrollments.find(e => e.courseId === courseId)
      if (!enrollment) throw { status: 404, message: 'Enrollment not found' }

      const course = COURSES.find(c => c.id === courseId)!
      const completedLessons = completed
        ? [...new Set([...enrollment.completedLessons, lessonId])]
        : enrollment.completedLessons.filter(id => id !== lessonId)

      const progress = Math.round((completedLessons.length / course.lessonsCount) * 100)
      const updated  = { ...enrollment, completedLessons, progress }

      enrollmentStore.set(
        userId,
        enrollments.map(e => (e.courseId === courseId ? updated : e)),
      )
      return updated
    },
  },
]

// ─── Interceptor ─────────────────────────────────────────────────────────────

const DELAY_MS = 400

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const originalFetch = window.fetch.bind(window)

window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
  const request = typeof input === 'string' || input instanceof URL ? input : input.url
  const url     = new URL(request.toString(), window.location.origin)

  if (!url.pathname.startsWith('/api/')) {
    return originalFetch(input, init)
  }

  const method = (init?.method ?? 'GET').toUpperCase()

  const route = routes.find(
    r => r.method === method && r.pattern.test(url.pathname),
  )

  await delay(DELAY_MS)

  if (!route) {
    return new Response(JSON.stringify({ error: 'Not found' }), {
      status:  404,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const data = await route.handler(url, init ?? {})
    return new Response(JSON.stringify(data), {
      status:  200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    const e = err as { status?: number; message?: string }
    return new Response(JSON.stringify({ error: e.message ?? 'Server error' }), {
      status:  e.status ?? 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
