import { Link } from 'react-router-dom'
import {
  CheckSquare,
  Clock,
  BookOpen,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react'
import StatCard from '../components/StatCard'
import { useStudy } from '../context/StudyContext'
import { formatDate, isToday, isOverdue, PRIORITY_LABELS } from '../utils/helpers'

export default function Dashboard() {
  const { subjects, tasks, sessions, goals, stats } = useStudy()

  const todayTasks = tasks.filter((t) => !t.completed && isToday(t.dueDate))
  const upcomingTasks = tasks
    .filter((t) => !t.completed && t.dueDate && !isToday(t.dueDate))
    .slice(0, 5)

  const getSubject = (id) => subjects.find((s) => s.id === id)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={CheckSquare}
          label="Tasks Completed"
          value={`${stats.completedTasks}/${stats.totalTasks}`}
          subtext={`${stats.completionRate}% completion rate`}
          color="green"
        />
        <StatCard
          icon={Clock}
          label="Weekly Study Hours"
          value={`${stats.totalWeeklyHours.toFixed(1)}h`}
          subtext="From scheduled sessions"
          color="blue"
        />
        <StatCard
          icon={BookOpen}
          label="Active Subjects"
          value={subjects.length}
          subtext="Subjects you're tracking"
          color="purple"
        />
        <StatCard
          icon={AlertTriangle}
          label="Overdue Tasks"
          value={stats.overdueTasks.length}
          subtext="Need your attention"
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800 dark:text-white">Today&apos;s Tasks</h2>
            <Link
              to="/tasks"
              className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {todayTasks.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400 dark:text-slate-500">
              No tasks due today. Great job!
            </p>
          ) : (
            <ul className="space-y-2">
              {todayTasks.map((task) => {
                const subject = getSubject(task.subjectId)
                return (
                  <li
                    key={task.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-700 p-3"
                  >
                    <div
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: subject?.color || '#94a3b8' }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">
                        {task.title}
                      </p>
                      {subject && (
                        <p className="text-xs text-slate-400 dark:text-slate-500">{subject.name}</p>
                      )}
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_LABELS[task.priority]?.class}`}
                    >
                      {PRIORITY_LABELS[task.priority]?.label}
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800 dark:text-white">Study Goals</h2>
            <Link
              to="/goals"
              className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="space-y-4">
            {goals.slice(0, 3).map((goal) => (
              <li key={goal.id}>
                <div className="mb-1.5 flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {goal.title}
                  </p>
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {goal.progress}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800 dark:text-white">Upcoming Tasks</h2>
            <Link
              to="/tasks"
              className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {upcomingTasks.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400 dark:text-slate-500">
              No upcoming tasks scheduled.
            </p>
          ) : (
            <ul className="space-y-2">
              {upcomingTasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-700 p-3"
                >
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {task.title}
                  </p>
                  <span
                    className={`text-xs ${isOverdue(task.dueDate) ? 'font-medium text-red-500' : 'text-slate-400 dark:text-slate-500'}`}
                  >
                    {formatDate(task.dueDate)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800 dark:text-white">Weekly Schedule</h2>
            <Link
              to="/schedule"
              className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {sessions.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400 dark:text-slate-500">
              No study sessions scheduled yet.
            </p>
          ) : (
            <ul className="space-y-2">
              {sessions.slice(0, 4).map((session) => {
                const subject = getSubject(session.subjectId)
                return (
                  <li
                    key={session.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-700 p-3"
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
                      style={{ backgroundColor: subject?.color || '#94a3b8' }}
                    >
                      {session.day}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {subject?.name || 'Unknown'}
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">
                        {session.startTime} · {session.duration} min
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
