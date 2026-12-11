import { useQuery } from '@tanstack/react-query'
import { Info, Star } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { queryKeys } from '../../query/queryKeys.js'
import { getProductListUrl } from '../../routes/comparisonFlow.js'
import { getProductById } from '../../services/productService.js'
import { formatPrice } from '../../utils/formatters.js'
import { specificationEntries } from '../../utils/productPresentation.js'
import Button from '../common/Button.jsx'
import ProductImage from './ProductImage.jsx'

export default function CatalogCard({ product, selected, locked, onToggle }) {
  const location = useLocation()
  const specs = product.specifications ?? product.productSpec?.specifications
  const rating = product.average_rating ?? product.productRating?.average_rating
  const { data: details } = useQuery({
    queryKey: queryKeys.product(product.id),
    queryFn: ({ signal }) => getProductById(product.id, signal),
    enabled: specs == null || rating == null,
  })
  const features = specificationEntries({ specifications: specs ?? details?.productSpec?.specifications })
    .filter(([, value]) => typeof value === 'number' || (typeof value === 'string' && value.trim()))
    .slice(0, 2)
  const score = Number(rating ?? details?.productRating?.average_rating)
  return (
    <article className="catalog-card catalog-card--selection" data-selected={selected}>
      <Link to={`/products/${product.id}`} state={{ from: getProductListUrl(location) }}
        className="catalog-card__link" title={product.name}>
        <div className="catalog-card__title">
          <ProductImage product={product} />
          <div className="catalog-card__info">
            <h2>{product.name}</h2>
            <div className="catalog-card__metrics">
              <strong>{formatPrice(product.price)}</strong>
              {Number.isFinite(score) && score > 0 && (
                <span className="catalog-card__rating" aria-label={`${score} sao`}>
                  <span className="catalog-card__rating-score">{score.toFixed(1)}</span>{' '}
                  <Star fill="currentColor" aria-hidden="true" />
                </span>
              )}
            </div>
          </div>
        </div>
        <ul className="catalog-card__features" aria-hidden={features.length === 0 ? true : undefined}>
          {features.map(([label, value]) => {
            const content = typeof value === 'number' ? `${label} · ${value}` : value
            return (
              <li key={label}>
                <Info strokeWidth={2.5} aria-hidden="true" />
                <span title={content}>{content}</span>
              </li>
            )
          })}
        </ul>
      </Link>
      <Button variant={selected ? 'outline' : 'primary'} aria-pressed={selected} disabled={locked && !selected}
        onClick={() => onToggle(product)} className="catalog-card__button">
        {selected ? 'Bỏ chọn sản phẩm' : 'Chọn để so sánh'}
      </Button>
    </article>
  )
}
