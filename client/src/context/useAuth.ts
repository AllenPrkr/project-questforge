import { useContext } from 'react'
import { CurrentUserContext } from './CurrentUserContext'
import type { AuthContextValue } from './CurrentUserContext'

export function useAuth(): AuthContextValue {
  const context = useContext(CurrentUserContext)
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider.')
  return context
}
