import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { generateId } from '../utils/helpers'

const AuthContext = createContext(null)

const USERS_KEY = 'studyplanner-users'
const SESSION_KEY = 'studyplanner-session'

async function hashPassword(password) {
  const encoded = new TextEncoder().encode(password)
  const hash = await crypto.subtle.digest('SHA-256', encoded)
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorage(SESSION_KEY, null)

  const actions = useMemo(
    () => ({
      register: async ({ name, email, password }) => {
        const normalizedEmail = email.trim().toLowerCase()
        const users = getStoredUsers()

        if (users.some((u) => u.email === normalizedEmail)) {
          throw new Error('An account with this email already exists.')
        }

        const passwordHash = await hashPassword(password)
        const newUser = {
          id: generateId(),
          name: name.trim(),
          email: normalizedEmail,
          passwordHash,
        }

        users.push(newUser)
        saveUsers(users)

        const newSession = {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
        }
        setSession(newSession)
        return newSession
      },

      login: async ({ email, password }) => {
        const normalizedEmail = email.trim().toLowerCase()
        const users = getStoredUsers()
        const user = users.find((u) => u.email === normalizedEmail)

        if (!user) {
          throw new Error('No account found with this email.')
        }

        const passwordHash = await hashPassword(password)
        if (user.passwordHash !== passwordHash) {
          throw new Error('Incorrect password. Please try again.')
        }

        const newSession = {
          id: user.id,
          name: user.name,
          email: user.email,
        }
        setSession(newSession)
        return newSession
      },

      logout: () => setSession(null),
    }),
    [setSession]
  )

  const value = useMemo(
    () => ({
      user: session,
      isAuthenticated: !!session,
      ...actions,
    }),
    [session, actions]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
