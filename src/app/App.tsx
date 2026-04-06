import { QueryProvider, RouterProvider } from './providers'

export function App() {
  return (
    <QueryProvider>
      <RouterProvider />
    </QueryProvider>
  )
}
