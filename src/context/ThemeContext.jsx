import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useCallback,
} from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const ThemeContext = createContext(null)

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function applyThemeToDocument(resolved) {
  const root = document.documentElement
  root.classList.toggle('dark', resolved === 'dark')
  root.style.colorScheme = resolved
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useLocalStorage('studyplanner-theme', 'system')
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  const resolved = theme === 'system' ? systemTheme : theme

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light')
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useLayoutEffect(() => {
    applyThemeToDocument(resolved)
  }, [resolved])

  const setTheme = useCallback(
    (value) => {
      const next = typeof value === 'function' ? value(theme) : value
      setThemeState(next)
      const nextResolved = next === 'system' ? getSystemTheme() : next
      applyThemeToDocument(nextResolved)
    },
    [theme, setThemeState]
  )

  const value = useMemo(
    () => ({ theme, setTheme, resolved }),
    [theme, setTheme, resolved]
  )

  return (
    <ThemeContext.Provider value={value}>
      <div className={resolved === 'dark' ? 'dark min-h-screen' : 'min-h-screen'}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
