import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Button from '../components/common/Button.jsx'
import { useAuthStore } from '../stores/authStore.js'

export default function ProtectedRoute({ children }) {
  const location = useLocation()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const isInitializing = useAuthStore((state) => state.isInitializing)
  const error = useAuthStore((state) => state.initializationError)
  const initializeAuth = useAuthStore((state) => state.initializeAuth)

  if (isInitializing) return <p className="ui-status" role="status">Đang khôi phục phiên đăng nhập…</p>
  if (error) {
    return (
      <div className="ui-status" role="alert">
        <p>{error.message}</p>
        <Button variant="outline" onClick={initializeAuth}>Thử lại</Button>
      </div>
    )
  }
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />

  return children ?? <Outlet />
}
