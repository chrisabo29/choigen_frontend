import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Link, matchPath, useLocation, useMatch } from 'react-router-dom'
import { designAsset } from '../../assets/design.js'
import { SEARCH_STEP, comparisonSteps, getComparisonStep, getComparisonStepLink, newSearchState } from '../../routes/comparisonFlow.js'
import { useAuthStore } from '../../stores/authStore.js'
import { useComparisonStore } from '../../stores/comparisonStore.js'

const accountRoutes = ['/profile', '/login', '/register', '/forgot-password']

export function BrandLogo() {
  return <span className="brand-logo"><img src={designAsset('choigen-logo.png')} alt="ChoiGen" /></span>
}

export default function SiteHeader() {
  const location = useLocation()
  const active = getComparisonStep(location)
  const historyActive = useMatch('/history/*')
  const accountActive = accountRoutes.some((path) => matchPath(path, location.pathname))
  const flow = useComparisonStore((state) => state.flow)
  const authenticated = useAuthStore((state) => state.isAuthenticated)
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')

  function toggleTheme() {
    const nextTheme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = nextTheme
    setLight(!light)
    try {
      localStorage.setItem('choigen-theme', nextTheme)
    } catch {
      // The choice still applies to this page when storage is unavailable.
    }
  }

  return (
    <header className="site-header site-container">
      <Link to={comparisonSteps[SEARCH_STEP].path} state={newSearchState} className="site-header__logo"
        aria-label="ChoiGen · Trang chủ"><BrandLogo /></Link>
      <nav className="step-navigation" aria-label="Các bước chọn sản phẩm">
        {comparisonSteps.map(({ path, label }, index) => {
          const to = getComparisonStepLink(active, index, flow)
          const content = <>
            <span>{label}</span>
            <span className="step-navigation__track">
              {to && active !== index ? <span className="step-navigation__dot" aria-hidden="true" /> : (
                <img alt="" src={designAsset(active === index ? 'step-active.svg'
                  : index < 2 ? 'step-idle.svg' : 'step-secondary.svg')} />
              )}
            </span>
          </>
          return to ? (
            <Link key={path} to={to} state={index === SEARCH_STEP ? newSearchState : undefined}
              aria-current={active === index ? 'step' : undefined}>{content}</Link>
          ) : (
            <span key={path} aria-current={active === index ? 'step' : undefined}
              aria-disabled={active !== index ? true : undefined}>{content}</span>
          )
        })}
      </nav>
      <div className="site-header__actions">
        <button type="button" className="theme-toggle" aria-label="Chế độ sáng" aria-pressed={light}
          title={light ? 'Chuyển sang chế độ tối' : 'Chuyển sang chế độ sáng'} onClick={toggleTheme}>
          {light ? <Moon size={20} strokeWidth={1.7} aria-hidden="true" /> : <Sun size={20} strokeWidth={1.7} aria-hidden="true" />}
        </button>
        <Link to="/history" className="ui-button-action" aria-label="Lịch sử so sánh" aria-current={historyActive ? 'page' : undefined}>
          <span className="site-header__icon site-header__icon--history" aria-hidden="true" />
        </Link>
        <Link to={authenticated ? '/profile' : '/login'} className="ui-button-action" aria-label={authenticated ? 'Hồ sơ' : 'Đăng nhập'}
          aria-current={accountActive ? 'location' : undefined}>
          <span className="site-header__icon site-header__icon--account" aria-hidden="true" />
        </Link>
      </div>
    </header>
  )
}
