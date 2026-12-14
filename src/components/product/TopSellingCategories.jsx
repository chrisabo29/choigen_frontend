import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { queryKeys } from '../../query/queryKeys.js'
import { getTopSellingCategories, getTopSellingProductByCategory } from '../../services/productService.js'
import { useComparisonStore } from '../../stores/comparisonStore.js'
import QueryContent from '../common/QueryContent.jsx'
import ProductImage from './ProductImage.jsx'

function TopSellingProduct({ query, product }) {
  if (query.isPending) return <p role="status">Đang tải sản phẩm…</p>
  if (query.isError && query.error.status !== 404) {
    return (
      <div className="top-selling-card__status" role="alert">
        <p>{query.error.message}</p>
        <button className="ui-link" type="button" disabled={query.isFetching} aria-busy={query.isFetching}
          onClick={() => void query.refetch()}>
          Thử lại
        </button>
      </div>
    )
  }

  if (!product) {
    return <p>Chưa có sản phẩm đại diện.</p>
  }

  return <ProductImage product={product} />
}

function TopSellingCard({ category, compact }) {
  const setSearchKeyword = useComparisonStore((state) => state.setSearchKeyword)
  const query = useQuery({
    queryKey: queryKeys.topSellingProduct(category),
    queryFn: ({ signal }) => getTopSellingProductByCategory(category, signal),
  })
  const product = !query.isError && query.data?.product_group === category ? query.data : null
  const catalogUrl = '/compare/select?' + new URLSearchParams({ keyword: category })
  const label = compact ? product?.name ?? category : category
  const link = <Link className="top-selling-card__group" to={catalogUrl} title={compact ? label : undefined}
      onClick={(event) => {
        if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
          setSearchKeyword(category, { restart: true })
        }
      }}>
    {compact ? <span className="top-selling-card__name">{label}</span> : label}
  </Link>

  return (
    <article className="category-card top-selling-card">
      <TopSellingProduct query={query} product={product} />
      {compact ? link : <h2>{link}</h2>}
    </article>
  )
}

export default function TopSellingCategories({ compact = false }) {
  const categories = useQuery({
    queryKey: queryKeys.topSellingCategories,
    queryFn: ({ signal }) => getTopSellingCategories(signal),
  })

  return (
    <section className={compact ? 'auth-intro__top-selling' : 'top-selling-section'}
      aria-label={compact ? 'Sản phẩm bán chạy' : 'Nhóm sản phẩm bán chạy'}>
      <QueryContent query={categories} empty="Chưa có nhóm sản phẩm bán chạy.">
        {({ items }) => (
          <ul className={compact ? 'category-grid category-grid--compact' : 'category-grid'}>
            {items.slice(0, compact ? 3 : 5).map(({ product_group: category }) => (
              <li key={category}><TopSellingCard category={category} compact={compact} /></li>
            ))}
          </ul>
        )}
      </QueryContent>
    </section>
  )
}
