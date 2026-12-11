import { Outlet } from 'react-router-dom'
import AuthIntroduction from '../components/auth/AuthIntroduction.jsx'
import SiteShell from '../components/layout/SiteShell.jsx'

export default function AuthLayout() {
  return (
    <SiteShell auth footer={false}>
      <main className="auth-layout site-container">
        <AuthIntroduction />
        <Outlet />
      </main>
    </SiteShell>
  )
}
