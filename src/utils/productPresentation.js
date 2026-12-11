export function specificationEntries(product) {
  const specs = product.specifications ?? product.productSpec?.specifications
  return specs && typeof specs === 'object' && !Array.isArray(specs) ? Object.entries(specs) : []
}

export function displaySpecification(value) {
  if (value == null || value === '') return '—'
  if (Array.isArray(value)) return value.map(displaySpecification).join(', ')
  if (typeof value === 'object') {
    return Object.entries(value).map(([key, item]) => key + ': ' + displaySpecification(item)).join(' · ')
  }
  if (typeof value === 'boolean') return value ? 'Có' : 'Không'
  return String(value)
}

export function sellerUrl(value) {
  if (typeof value !== 'string') return undefined
  try {
    const url = new URL(value)
    if (['http:', 'https:'].includes(url.protocol)) return url.href
  } catch {
    return undefined
  }
}
