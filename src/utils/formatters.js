const priceFormatter = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 2,
})
const salesFormatter = new Intl.NumberFormat('vi-VN')
const decimalThousandsFormatter = new Intl.NumberFormat('vi-VN', {
  maximumFractionDigits: 1,
})

export function formatPrice(price) {
  if (price == null || (typeof price === 'string' && price.trim() === '')) return 'Chưa có giá'
  const amount = Number(price)
  return Number.isFinite(amount) ? `${priceFormatter.format(amount)} đ` : 'Chưa có giá'
}

export function formatSalesCount(count, suffix = 'k') {
  if (count == null || (typeof count === 'string' && count.trim() === '')) return null
  const sales = Number(count)
  if (!Number.isFinite(sales)) return null
  if (sales < 1_000) return salesFormatter.format(sales)
  if (sales < 10_000) return `${decimalThousandsFormatter.format(Math.floor(sales / 100) / 10)}${suffix}`
  return `${Math.floor(sales / 1_000)}${suffix}`
}
