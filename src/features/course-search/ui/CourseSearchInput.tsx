import { Search, X } from 'lucide-react'
import { useSearchStore } from '../model/useSearchStore'

export function CourseSearchInput() {
  const query    = useSearchStore(s => s.query)
  const setQuery = useSearchStore(s => s.setQuery)
  const reset    = useSearchStore(s => s.reset)

  return (
    <div className="relative w-full max-w-md">
      <Search
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        type="search"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search courses…"
        className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-9
                   text-sm text-slate-900 placeholder:text-slate-400
                   focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      />
      {query && (
        <button
          onClick={reset}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
