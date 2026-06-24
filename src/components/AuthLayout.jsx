import { BookOpenCheck } from 'lucide-react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ThemeToggle from './ThemeToggle'

export default function AuthLayout() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-4 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-2.5">
            <BookOpenCheck className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
            <span className="text-3xl font-bold text-slate-800 dark:text-white">
              PlanDot
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your personal study planner
          </p>
        </div>
        <Outlet />
        <div className="mt-6">
          <ThemeToggle />
        </div>
      </div>
    </div>
  )
}
