const starPositions = [0, 1, 2, 3, 4]

export default function Stars({ rating, detail = false }) {
  const value = Number(rating)
  const hasRating = rating != null && Number.isFinite(value)
  const normalized = hasRating ? Math.max(0, Math.min(value, 5)) : 0
  return (
    <span className={`rating-stars${detail ? ' rating-stars--detail' : ''}`} role="img"
      aria-label={hasRating ? `${normalized} trên 5 sao` : 'Chưa có đánh giá'}>
      {starPositions.map((position) => {
        const fill = Math.max(0, Math.min(normalized - position, 1))
        return <span key={position} className="rating-stars__star" aria-hidden="true" style={{ '--star-fill': `${fill * 100}%` }} />
      })}
    </span>
  )
}
