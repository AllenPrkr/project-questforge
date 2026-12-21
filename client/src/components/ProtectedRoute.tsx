import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Loader } from './Loader'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute() {
  const { user, isLoading } = useAuth()
  const location = useLocation()
  if (isLoading) return <Loader />
  return user ? <Outlet /> : <Navigate to="/signin" replace state={{ from: location.pathname }} />
}

