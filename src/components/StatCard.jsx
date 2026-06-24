export default function StatCard({ icon: Icon, label, value, subtext, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400',
    green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400',
    purple: 'bg-violet-50 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400',
    red: 'bg-red-50 text-red-600 dark:bg-red-900/40 dark:text-red-400',
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p className="mt-1 text-3xl font-bold text-slate-800 dark:text-white">
            {value}
          </p>
          {subtext && (
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              {subtext}
            </p>
          )}
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}
