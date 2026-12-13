import { Info } from 'lucide-react'
import { designAsset } from '../../assets/design.js'
import { formatPrice, formatSalesCount } from '../../utils/formatters.js'
import { displaySpecification, sellerUrl, specificationEntries } from '../../utils/productPresentation.js'
import Button from '../common/Button.jsx'
import ProductImage from './ProductImage.jsx'
import Stars from './Stars.jsx'

const scoreFormatter = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 })

export default function DecisionCards({ products, specificationIcon: SpecificationIcon = Info }) {
  return (
    <ol className="decision-cards">
      {products.map((product, index) => {
        const rank = product.rank ?? index + 1
        const specifications = specificationEntries(product).slice(0, 3)
        const url = sellerUrl(product.product_url)
        const sales = formatSalesCount(product.sales_count)
        return (
          <li key={product.id} className={rank === 1 ? 'decision-card decision-card--first' : 'decision-card'}>
            <span className="decision-card__rank" aria-label={`Hạng ${rank}`}>#{rank}</span>
            <div className="decision-card__image"><ProductImage product={product} />
              <Stars rating={product.productRating?.average_rating} />
            </div>
            <div className="decision-card__product">
              {product.brand?.name && <small>{product.brand.name}</small>}
              <h2>{product.name}</h2>
              <p>Giá: {formatPrice(product.price)}</p>
              {Number.isFinite(product.finalScore) && <small>Điểm tổng: {scoreFormatter.format(product.finalScore)}/100</small>}
              {sales !== null && <small>Tổng số lượt bán: {sales}</small>}
            </div>
            <div className="decision-card__details">
              {specifications.length > 0 && (
                <>
                  <h3><span className="decision-card__bulb" aria-hidden="true" /> THÔNG SỐ NỔI BẬT</h3>
                  <ul>{specifications.map(([label, value]) => (
                    <li key={label}><SpecificationIcon size={18} strokeWidth={2.5} aria-hidden="true" />{label} · {displaySpecification(value)}</li>
                  ))}</ul>
                </>
              )}
            </div>
            <div className="decision-card__actions">
              {url && <Button href={url} target="_blank" rel="noopener noreferrer">
                <img src={designAsset('seller-cart.svg')} alt="" /> Đến nơi bán
              </Button>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
