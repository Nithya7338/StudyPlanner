import { useState } from 'react'
import { Plus, Pencil, Trash2, Check } from 'lucide-react'
import Modal from '../components/Modal'
import { useStudy } from '../context/StudyContext'
import {
  PRIORITY_LABELS,
  formatDate,
  isOverdue,
  getTodayString,
} from '../utils/helpers'

export default function Tasks() {
  const { subjects, tasks, addTask, updateTask, deleteTask, toggleTask } =
    useStudy()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [filter, setFilter] = useState('all')
  const [form, setForm] = useState({
    title: '',
    subjectId: '',
    dueDate: getTodayString(),
    priority: 'medium',
    notes: '',
  })

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'completed', label: 'Completed' },
  ]

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const openAdd = () => {
    setEditing(null)
    setForm({
      title: '',
      subjectId: subjects[0]?.id || '',
      dueDate: getTodayString(),
      priority: 'medium',
      notes: '',
    })
    setModalOpen(true)
  }

  const openEdit = (task) => {
    setEditing(task)
    setForm({
      title: task.title,
      subjectId: task.subjectId,
      dueDate: task.dueDate,
      priority: task.priority,
      notes: task.notes || '',
    })
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    if (editing) {
      updateTask(editing.id, form)
    } else {
      addTask(form)
    }
    setModalOpen(false)
  }

  const getSubject = (id) => subjects.find((s) => s.id === id)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                filter === key
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600 dark:hover:bg-slate-700 dark:hover:bg-slate-700/50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      <div className="card shadow-sm">
        {filteredTasks.length === 0 ? (
          <p className="py-16 text-center text-sm text-slate-400 dark:text-slate-500">
            No tasks found. Create one to get started!
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-700">
            {filteredTasks.map((task) => {
              const subject = getSubject(task.subjectId)
              return (
                <li
                  key={task.id}
                  className="flex items-center gap-4 p-4 transition hover:bg-slate-50 dark:hover:bg-slate-700/50"
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${
                      task.completed
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-slate-300 dark:border-slate-600 hover:border-indigo-400'
                    }`}
                  >
                    {task.completed && <Check className="h-3 w-3" />}
                  </button>

                  <div
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: subject?.color || '#94a3b8' }}
                  />

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-medium ${
                        task.completed
                          ? 'text-slate-400 dark:text-slate-500 line-through'
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {task.title}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                      {subject && <span>{subject.name}</span>}
                      {task.dueDate && (
                        <>
                          <span>·</span>
                          <span
                            className={
                              !task.completed && isOverdue(task.dueDate)
                                ? 'font-medium text-red-500'
                                : ''
                            }
                          >
                            {formatDate(task.dueDate)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <span
                    className={`hidden shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium sm:inline ${PRIORITY_LABELS[task.priority]?.class}`}
                  >
                    {PRIORITY_LABELS[task.priority]?.label}
                  </span>

                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(task)}
                      className="rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-indigo-600"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      className="rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Task' : 'Add Task'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Task Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="What do you need to do?"
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Subject
            </label>
            <select
              value={form.subjectId}
              onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
              className="input-field"
            >
              <option value="">No subject</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Due Date
              </label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Priority
              </label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="input-field"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Notes
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3}
              placeholder="Optional notes..."
              className="w-full resize-none input-field"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            {editing ? 'Save Changes' : 'Add Task'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
