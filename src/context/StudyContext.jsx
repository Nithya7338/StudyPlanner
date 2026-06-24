import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { generateId, getTodayString } from '../utils/helpers'

const StudyContext = createContext(null)

const defaultData = {
  subjects: [
    { id: '1', name: 'Mathematics', color: '#3b82f6', hoursGoal: 10 },
    { id: '2', name: 'Physics', color: '#8b5cf6', hoursGoal: 8 },
    { id: '3', name: 'Chemistry', color: '#10b981', hoursGoal: 6 },
  ],
  tasks: [
    {
      id: '1',
      title: 'Complete Chapter 5 exercises',
      subjectId: '1',
      dueDate: getTodayString(),
      priority: 'high',
      completed: false,
      notes: '',
    },
    {
      id: '2',
      title: 'Review thermodynamics notes',
      subjectId: '2',
      dueDate: getTodayString(),
      priority: 'medium',
      completed: false,
      notes: '',
    },
    {
      id: '3',
      title: 'Prepare lab report',
      subjectId: '3',
      dueDate: '',
      priority: 'low',
      completed: true,
      notes: '',
    },
  ],
  sessions: [
    { id: '1', subjectId: '1', day: 'Mon', startTime: '09:00', duration: 60 },
    { id: '2', subjectId: '2', day: 'Wed', startTime: '14:00', duration: 90 },
    { id: '3', subjectId: '3', day: 'Fri', startTime: '10:00', duration: 45 },
  ],
  goals: [
    {
      id: '1',
      title: 'Finish semester syllabus',
      targetDate: '',
      progress: 35,
      subjectId: '',
    },
    {
      id: '2',
      title: 'Score 90%+ in all subjects',
      targetDate: '',
      progress: 60,
      subjectId: '',
    },
  ],
  studyLogs: [],
}

export function StudyProvider({ children }) {
  const [data, setData] = useLocalStorage('studyplanner-data', defaultData)

  const actions = useMemo(
    () => ({
      addSubject: (subject) =>
        setData((prev) => ({
          ...prev,
          subjects: [...prev.subjects, { id: generateId(), ...subject }],
        })),

      updateSubject: (id, updates) =>
        setData((prev) => ({
          ...prev,
          subjects: prev.subjects.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        })),

      deleteSubject: (id) =>
        setData((prev) => ({
          ...prev,
          subjects: prev.subjects.filter((s) => s.id !== id),
          tasks: prev.tasks.filter((t) => t.subjectId !== id),
          sessions: prev.sessions.filter((s) => s.subjectId !== id),
        })),

      addTask: (task) =>
        setData((prev) => ({
          ...prev,
          tasks: [...prev.tasks, { id: generateId(), completed: false, ...task }],
        })),

      updateTask: (id, updates) =>
        setData((prev) => ({
          ...prev,
          tasks: prev.tasks.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTask: (id) =>
        setData((prev) => ({
          ...prev,
          tasks: prev.tasks.filter((t) => t.id !== id),
        })),

      toggleTask: (id) =>
        setData((prev) => ({
          ...prev,
          tasks: prev.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      addSession: (session) =>
        setData((prev) => ({
          ...prev,
          sessions: [...prev.sessions, { id: generateId(), ...session }],
        })),

      updateSession: (id, updates) =>
        setData((prev) => ({
          ...prev,
          sessions: prev.sessions.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        })),

      deleteSession: (id) =>
        setData((prev) => ({
          ...prev,
          sessions: prev.sessions.filter((s) => s.id !== id),
        })),

      addGoal: (goal) =>
        setData((prev) => ({
          ...prev,
          goals: [...prev.goals, { id: generateId(), progress: 0, ...goal }],
        })),

      updateGoal: (id, updates) =>
        setData((prev) => ({
          ...prev,
          goals: prev.goals.map((g) =>
            g.id === id ? { ...g, ...updates } : g
          ),
        })),

      deleteGoal: (id) =>
        setData((prev) => ({
          ...prev,
          goals: prev.goals.filter((g) => g.id !== id),
        })),

      logStudyTime: (subjectId, minutes) =>
        setData((prev) => ({
          ...prev,
          studyLogs: [
            ...prev.studyLogs,
            {
              id: generateId(),
              subjectId,
              minutes,
              date: getTodayString(),
            },
          ],
        })),
    }),
    [setData]
  )

  const stats = useMemo(() => {
    const totalTasks = data.tasks.length
    const completedTasks = data.tasks.filter((t) => t.completed).length
    const todayTasks = data.tasks.filter((t) => !t.completed)
    const overdueTasks = data.tasks.filter(
      (t) => !t.completed && t.dueDate && new Date(t.dueDate + 'T00:00:00') < new Date(new Date().toDateString())
    )
    const totalWeeklyHours = data.sessions.reduce((sum, s) => sum + s.duration, 0) / 60

    return {
      totalTasks,
      completedTasks,
      pendingTasks: totalTasks - completedTasks,
      todayTasks,
      overdueTasks,
      totalWeeklyHours,
      completionRate: totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0,
    }
  }, [data])

  const value = useMemo(
    () => ({ ...data, ...actions, stats }),
    [data, actions, stats]
  )

  return (
    <StudyContext.Provider value={value}>{children}</StudyContext.Provider>
  )
}

export function useStudy() {
  const context = useContext(StudyContext)
  if (!context) {
    throw new Error('useStudy must be used within StudyProvider')
  }
  return context
}
