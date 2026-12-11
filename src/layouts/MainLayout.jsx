import { useLayoutEffect } from 'react'
import { Navigate, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import SiteShell from '../components/layout/SiteShell.jsx'
import { SEARCH_STEP, getComparisonRouteRedirect, getComparisonStep } from '../routes/comparisonFlow.js'
import { useComparisonStore } from '../stores/comparisonStore.js'

export default function MainLayout() {
  const location = useLocation()
  const { pathname, search, key } = location
  const navigationType = useNavigationType()
  const step = getComparisonStep(location)
  const flow = useComparisonStore((state) => state.flow)
  const enterStep = useComparisonStore((state) => state.enterFlowStep)
  const resetComparison = useComparisonStore((state) => state.resetComparison)
  const redirect = getComparisonRouteRedirect(step, flow)
  const selectionUrl = pathname === '/compare/select' || pathname === '/products' ? pathname + search : undefined
  const startsNewSearch = step === SEARCH_STEP && navigationType !== 'POP' && location.state?.resetComparison === true

  useLayoutEffect(() => {
    // Wait for the search route so the previous route guard cannot interrupt the reset.
    if (startsNewSearch) resetComparison()
    if (step !== null && !redirect) enterStep(step, selectionUrl)
  }, [enterStep, key, redirect, resetComparison, selectionUrl, startsNewSearch, step])

  if (redirect) return <Navigate to={redirect} replace />

  return (
    <SiteShell>
      <main className="site-main">
        <Outlet key={step === SEARCH_STEP ? key : undefined} />
      </main>
    </SiteShell>
  )
}
