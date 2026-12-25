import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { DASHBOARD_BY_ROLE } from '../constants/auth.js'

export default function ProtectedRoute({ roles }) {
  const { user, loading } = useAuth()

  if (loading) return <div style={{ padding: 24 }}>Loading…</div>

  if (!user) return <Navigate to="/login" replace />

  if (roles && !roles.includes(user.role)) {
    const home = DASHBOARD_BY_ROLE[user.role] || '/'
    console.warn('[ProtectedRoute] role mismatch, sending to', home)
    return <Navigate to={home} replace />
  }

  return <Outlet />
}