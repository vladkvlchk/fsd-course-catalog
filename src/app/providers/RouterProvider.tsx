import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { CatalogPage } from '@/pages/catalog'
import { CourseDetailsPage } from '@/pages/course-details'

export function RouterProvider() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                   element={<CatalogPage />} />
        <Route path="/courses/:courseId"  element={<CourseDetailsPage />} />
        <Route path="*"                   element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
