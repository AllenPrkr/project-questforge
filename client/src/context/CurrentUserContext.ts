import { createContext } from 'react'
import type { User } from '../types'

export interface AuthContextValue {
  currentUser: User | null
  isLoading: boolean
  authenticate: (mode: 'signin' | 'signup', data: { name?: string; email: string; password: string }) => Promise<void>
  signOut: () => void
}

export const CurrentUserContext = createContext<AuthContextValue | null>(null)
