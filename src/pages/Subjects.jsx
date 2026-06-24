import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import Modal from '../components/Modal'
import { useStudy } from '../context/StudyContext'
import { SUBJECT_COLORS } from '../utils/helpers'

export default function Subjects() {
  const { subjects, tasks, addSubject, updateSubject, deleteSubject } =
    useStudy()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', color: SUBJECT_COLORS[0], hoursGoal: 5 })

  const openAdd = () => {
    setEditing(null)
    setForm({ name: '', color: SUBJECT_COLORS[0], hoursGoal: 5 })
    setModalOpen(true)
  }

  const openEdit = (subject) => {
    setEditing(subject)
    setForm({
      name: subject.name,
      color: subject.color,
      hoursGoal: subject.hoursGoal,
    })
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    if (editing) {
      updateSubject(editing.id, form)
    } else {
      addSubject(form)
    }
    setModalOpen(false)
  }

  const getTaskCount = (subjectId) =>
    tasks.filter((t) => t.subjectId === subjectId).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-500">
          Manage your subjects and weekly study hour goals.
        </p>
        <button
          type="button"
          onClick={openAdd}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          Add Subject
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="group card p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="mb-4 flex items-start justify-between">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white"
                style={{ backgroundColor: subject.color }}
              >
                {subject.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => openEdit(subject)}
                  className="rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-indigo-600"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteSubject(subject.id)}
                  className="rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-white">{subject.name}</h3>
            <div className="mt-3 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 dark:text-slate-500">
              <span>{getTaskCount(subject.id)} tasks</span>
              <span>{subject.hoursGoal}h / week goal</span>
            </div>
          </div>
        ))}
      </div>

      {subjects.length === 0 && (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 py-16 text-center">
          <p className="text-slate-400 dark:text-slate-500">No subjects yet. Add your first one!</p>
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Subject' : 'Add Subject'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Subject Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Mathematics"
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Weekly Hours Goal
            </label>
            <input
              type="number"
              min="1"
              max="40"
              value={form.hoursGoal}
              onChange={(e) =>
                setForm({ ...form, hoursGoal: Number(e.target.value) })
              }
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Color
            </label>
            <div className="flex flex-wrap gap-2">
              {SUBJECT_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setForm({ ...form, color })}
                  className={`h-8 w-8 rounded-full transition ${
                    form.color === color
                      ? 'ring-2 ring-offset-2 ring-indigo-500'
                      : ''
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            {editing ? 'Save Changes' : 'Add Subject'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
