import { designAsset } from '../../assets/design.js'
import Stars from './Stars.jsx'

const breakdown = [[5, 'five_star'], [4, 'four_star'], [3, 'three_star'], [2, 'two_star'], [1, 'one_star']]
const count = new Intl.NumberFormat('vi-VN')

export default function RatingSummary({ rating }) {
  const total = Number(rating?.total_reviews ?? 0)
  const average = Number(rating?.average_rating ?? 0)
  return (
    <section className="summary" aria-labelledby="summary-title">
      <header><h2 id="summary-title">Đánh giá trung bình</h2>
        {total > 0 && <span>{average.toFixed(1)} / 5 <img src={designAsset('detail-rating.svg')} alt="sao" /></span>}
      </header>
      <div className="summary__body">
        <Stars rating={total > 0 ? rating.average_rating : undefined} detail />
        {total > 0 ? <>
          <p>({count.format(total)})</p>
          <ul>{breakdown.map(([level, field]) => (
            <li key={field}><span>{level} sao</span>
              <progress aria-label={`Tỷ lệ đánh giá ${level} sao`} value={Number(rating[field] ?? 0)} max={total} />
              <span>{count.format(rating[field] ?? 0)}</span></li>
          ))}</ul>
        </> : <p>Chưa có đánh giá.</p>}
      </div>
    </section>
  )
}
