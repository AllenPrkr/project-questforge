import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Loader } from './Loader'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute() {
  const { currentUser, isLoading } = useAuth()
  const location = useLocation()
  if (isLoading) return <Loader />
  return currentUser ? <Outlet /> : <Navigate to="/signin" replace state={{ from: location.pathname }} />
}
