import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import Modal from '../components/Modal'
import { useStudy } from '../context/StudyContext'
import { DAYS } from '../utils/helpers'

export default function Schedule() {
  const { subjects, sessions, addSession, updateSession, deleteSession } =
    useStudy()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    subjectId: '',
    day: 'Mon',
    startTime: '09:00',
    duration: 60,
  })

  const openAdd = () => {
    setEditing(null)
    setForm({
      subjectId: subjects[0]?.id || '',
      day: 'Mon',
      startTime: '09:00',
      duration: 60,
    })
    setModalOpen(true)
  }

  const openEdit = (session) => {
    setEditing(session)
    setForm({
      subjectId: session.subjectId,
      day: session.day,
      startTime: session.startTime,
      duration: session.duration,
    })
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.subjectId) return
    if (editing) {
      updateSession(editing.id, form)
    } else {
      addSession(form)
    }
    setModalOpen(false)
  }

  const getSubject = (id) => subjects.find((s) => s.id === id)

  const sessionsByDay = DAYS.reduce((acc, day) => {
    acc[day] = sessions
      .filter((s) => s.day === day)
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
    return acc
  }, {})

  const totalWeeklyMinutes = sessions.reduce((sum, s) => sum + s.duration, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-500">
          Total weekly study time:{' '}
          <span className="font-semibold text-indigo-600">
            {(totalWeeklyMinutes / 60).toFixed(1)} hours
          </span>
        </p>
        <button
          type="button"
          onClick={openAdd}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          Add Session
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3">
        {DAYS.map((day) => (
          <div
            key={day}
            className="card p-4 shadow-sm"
          >
            <h3 className="mb-3 font-semibold text-slate-800 dark:text-white">{day}</h3>
            {sessionsByDay[day].length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400 dark:text-slate-500">
                No sessions
              </p>
            ) : (
              <ul className="space-y-2">
                {sessionsByDay[day].map((session) => {
                  const subject = getSubject(session.subjectId)
                  return (
                    <li
                      key={session.id}
                      className="group relative rounded-xl border border-slate-100 dark:border-slate-700 p-3"
                      style={{
                        borderLeftWidth: '3px',
                        borderLeftColor: subject?.color || '#94a3b8',
                      }}
                    >
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {subject?.name || 'Unknown'}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                        {session.startTime} · {session.duration} min
                      </p>
                      <div className="absolute right-2 top-2 flex gap-0.5 opacity-0 transition group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => openEdit(session)}
                          className="rounded p-1 text-slate-400 dark:text-slate-500 hover:text-indigo-600"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSession(session.id)}
                          className="rounded p-1 text-slate-400 dark:text-slate-500 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        ))}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Session' : 'Add Session'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Subject
            </label>
            <select
              value={form.subjectId}
              onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
              className="input-field"
              required
            >
              <option value="">Select subject</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Day
            </label>
            <select
              value={form.day}
              onChange={(e) => setForm({ ...form, day: e.target.value })}
              className="input-field"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Start Time
              </label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) =>
                  setForm({ ...form, startTime: e.target.value })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Duration (min)
              </label>
              <input
                type="number"
                min="15"
                step="15"
                value={form.duration}
                onChange={(e) =>
                  setForm({ ...form, duration: Number(e.target.value) })
                }
                className="input-field"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            {editing ? 'Save Changes' : 'Add Session'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
