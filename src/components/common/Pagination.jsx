import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ pagination, onChange }) {
  if (!pagination || pagination.totalPages < 1) return null
  const { page, totalPages } = pagination
  const visibleCount = Math.min(totalPages, 5)
  const first = Math.max(0, Math.min(page - Math.floor(visibleCount / 2), totalPages - visibleCount))
  const pages = Array.from({ length: visibleCount }, (_, index) => first + index)
  const showDirections = totalPages > 4
  return (
    <nav className="pagination" aria-label="Phân trang">
      {showDirections && (
        <button type="button" aria-label="Trang trước" disabled={page <= 0} onClick={() => onChange(page - 1)}>
          <ChevronLeft className="mx-auto" size={20} aria-hidden="true" />
        </button>
      )}
      {pages.map((index) => (
        <button type="button" key={index} aria-current={page === index ? 'page' : undefined}
          aria-label={`Trang ${index + 1}`} onClick={() => onChange(index)}>{index + 1}</button>
      ))}
      {showDirections && (
        <button type="button" aria-label="Trang sau" disabled={page >= totalPages - 1} onClick={() => onChange(page + 1)}>
          <ChevronRight className="mx-auto" size={20} aria-hidden="true" />
        </button>
      )}
    </nav>
  )
}
