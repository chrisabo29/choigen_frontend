import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes.jsx'
import { useAuthStore } from './stores/authStore.js'

function App() {
  const location = useLocation()
  const initializeAuth = useAuthStore((state) => state.initializeAuth)
  const redirectToLogin = useAuthStore((state) => state.shouldRedirectToLogin)
  const acknowledgeLoginRedirect = useAuthStore((state) => state.acknowledgeLoginRedirect)

  useEffect(() => {
    void initializeAuth()
  }, [initializeAuth])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    if (redirectToLogin && location.pathname === '/login') acknowledgeLoginRedirect()
  }, [acknowledgeLoginRedirect, location.pathname, redirectToLogin])

  if (redirectToLogin && location.pathname !== '/login') {
    const state = location.pathname === '/forgot-password' ? location.state : { from: location }
    return <Navigate to="/login" replace state={state} />
  }

  return <AppRoutes />
}

export default App
