export const SEARCH_STEP = 0
export const SELECTION_STEP = 1
export const COMPARISON_STEP = 2
export const DECISION_STEP = 3

export const newSearchState = { resetComparison: true }

export const comparisonSteps = [
  { label: 'Tìm kiếm', path: '/' },
  { label: 'Chọn lọc', path: '/compare/select' },
  { label: 'So sánh', path: '/compare' },
  { label: 'Đề xuất', path: '/recommendation' },
]

const productListPath = /^\/(?:compare\/select|products)\/?(?:[?#]|$)/i

export function getProductListUrl({ pathname, search, hash, state }) {
  const currentUrl = pathname + search + hash
  return [currentUrl, state?.from].find(
    (url) => typeof url === 'string' && productListPath.test(url),
  )
}

export function getComparisonStep({ pathname }) {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/'
  if (normalized === '/products' || normalized.startsWith('/products/')) return SELECTION_STEP

  const step = comparisonSteps.findIndex(({ path }) => path === normalized)
  return step < 0 ? null : step
}

export function comparisonStepPath(step, flow) {
  return step === SELECTION_STEP ? flow.selectionUrl : comparisonSteps[step].path
}

function canRevisitStep(step, flow) {
  return step <= flow.reached && flow.returnable.includes(step)
}

export function getComparisonStepLink(current, target, flow) {
  if (target === SEARCH_STEP) return comparisonSteps[SEARCH_STEP].path
  if (current === null) return null
  const isPrevious = target < current
  const isReturn = target > current && canRevisitStep(target, flow)
  return isPrevious || isReturn ? comparisonStepPath(target, flow) : null
}

export function getComparisonRouteRedirect(step, flow) {
  if (step === null || step === SEARCH_STEP) return null

  const current = Math.min(flow.step ?? SELECTION_STEP, flow.reached)
  if ((step <= flow.reached && step <= current + 1) || canRevisitStep(step, flow)) return null
  return comparisonStepPath(current, flow)
}
