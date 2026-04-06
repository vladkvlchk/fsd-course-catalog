import { Header } from '@/widgets/header'
import { CourseGrid } from '@/widgets/course-grid'

export function CatalogPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Course Catalog</h1>
          <p className="mt-1 text-slate-500">
            Expand your skills with our curated courses.
          </p>
        </div>
        <CourseGrid />
      </main>
    </div>
  )
}
