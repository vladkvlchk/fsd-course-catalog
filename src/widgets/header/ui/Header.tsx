import { GraduationCap, LogIn, LogOut, User } from 'lucide-react'
import { Button } from '@/shared/ui'
import { useAuthStore } from '@/entities/user'

/** Demo login — in production, replace with real auth flow. */
const DEMO_USER = {
  id:        'user-1',
  name:      'Alex Johnson',
  email:     'alex@example.com',
  avatarUrl: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Alex',
  role:      'student' as const,
}

export function Header() {
  const { user, isAuthenticated, login, logout } = useAuthStore()

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-bold text-indigo-600 text-lg">
          <GraduationCap size={24} />
          LearnHub
        </a>

        {/* Nav */}
        <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-600">
          <a href="/"         className="hover:text-indigo-600 transition-colors">Catalog</a>
          {isAuthenticated && (
            <a href="/my-courses" className="hover:text-indigo-600 transition-colors">My Courses</a>
          )}
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-7 w-7 rounded-full border border-slate-200"
                  />
                ) : (
                  <User size={18} />
                )}
                <span className="hidden sm:inline font-medium">{user.name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut size={14} />
                Sign out
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={() => login(DEMO_USER)}>
              <LogIn size={14} />
              Sign in (Demo)
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
