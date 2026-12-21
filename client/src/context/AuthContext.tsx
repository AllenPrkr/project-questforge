import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { clearToken, getCurrentUser, getToken, signIn, signUp } from '../utils/api'
import type { User } from '../types'

interface AuthContextValue {
  currentUser: User | null
  isLoading: boolean
  authenticate: (mode: 'signin' | 'signup', data: { name?: string; email: string; password: string }) => Promise<void>
  signOut: () => void
}

export const CurrentUserContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) { setIsLoading(false); return }
    getCurrentUser().then(setCurrentUser).catch(() => { clearToken(); setCurrentUser(null) }).finally(() => setIsLoading(false))
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    currentUser,
    isLoading,
    authenticate: async (mode, data) => {
      const result = mode === 'signup'
        ? await signUp(data.name || '', data.email, data.password)
        : await signIn(data.email, data.password)
      setCurrentUser(result.user)
    },
    signOut: () => { clearToken(); setCurrentUser(null) },
  }), [currentUser, isLoading])

  return <CurrentUserContext.Provider value={value}>{children}</CurrentUserContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(CurrentUserContext)
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider.')
  return context
}
