import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { clearToken, getCurrentUser, getToken, signIn, signUp } from '../utils/api'
import type { User } from '../types'

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  authenticate: (mode: 'signin' | 'signup', data: { name?: string; email: string; password: string }) => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) { setIsLoading(false); return }
    getCurrentUser().then(setUser).catch(() => { clearToken(); setUser(null) }).finally(() => setIsLoading(false))
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isLoading,
    authenticate: async (mode, data) => {
      const result = mode === 'signup'
        ? await signUp(data.name || '', data.email, data.password)
        : await signIn(data.email, data.password)
      setUser(result.user)
    },
    signOut: () => { clearToken(); setUser(null) },
  }), [user, isLoading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider.')
  return context
}

