import { Link, useLocation, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { designAsset } from '../../assets/design.js'
import Button from '../../components/common/Button.jsx'
import QueryContent from '../../components/common/QueryContent.jsx'
import BackLink from '../../components/layout/BackLink.jsx'
import AdBanner from '../../components/product/AdBanner.jsx'
import CatalogCard from '../../components/product/CatalogCard.jsx'
import ProductImage from '../../components/product/ProductImage.jsx'
import RatingSummary from '../../components/product/RatingSummary.jsx'
import { queryKeys } from '../../query/queryKeys.js'
import { getProductById, getRelatedProducts } from '../../services/productService.js'
import { useProductSelection } from '../../hooks/useProductSelection.js'
import { useStartComparison } from '../../hooks/useStartComparison.js'
import { getProductListUrl } from '../../routes/comparisonFlow.js'
import { useComparisonStore } from '../../stores/comparisonStore.js'
import { MAX_COMPARISON_PRODUCTS } from '../../utils/constants.js'
import { formatPrice, formatSalesCount } from '../../utils/formatters.js'
import { displaySpecification, specificationEntries } from '../../utils/productPresentation.js'
import { mysqlIdSchema } from '../../utils/validators.js'

function RelatedProducts({ id, group, selection }) {
  const related = useQuery({
    queryKey: ['products', 'related', String(id)],
    queryFn: ({ signal }) => getRelatedProducts(id, signal),
  })
  const viewAll = '/compare/select?' + new URLSearchParams({ keyword: group })
  return (
    <section className="detail-related">
      <header><div><h2>Sản phẩm liên quan</h2><p>Khám phá thêm {group.toLowerCase()} để tìm lựa chọn phù hợp.</p></div>
        <Link to={viewAll} className="ui-link">Xem tất cả sản phẩm</Link>
      </header>
      <QueryContent query={related} empty="Chưa có sản phẩm liên quan.">
        {({ items }) => (
          <div className="detail-related__grid">
            {items.map((product) => <CatalogCard key={product.id} product={product} showBrandAndSales
              selected={selection.ids.includes(String(product.id))} locked={selection.locked}
              differentGroup={selection.isDifferentGroup(product)} onToggle={selection.toggle} />)}
          </div>
        )}
      </QueryContent>
    </section>
  )
}

function ProductDetail({ product }) {
  const selection = useProductSelection()
  const count = selection.ids.length
  const comparison = useStartComparison(selection.ids)
  const selected = selection.ids.includes(String(product.id))
  const differentGroup = selection.isDifferentGroup(product)
  const rating = product.productRating
  const average = Number(rating?.average_rating ?? 0)
  const brand = product.brand?.name
  const sales = formatSalesCount(product.sales_count)
  const specs = specificationEntries(product)
  const compareLabel = comparison.isPending ? 'Đang kiểm tra…' : 'So sánh ngay'

  function toggleProduct(item) {
    comparison.reset()
    selection.toggle(item)
  }

  return (
    <>
      <div className="detail-hero">
        <ProductImage product={product} className="detail-hero__image" />
        <section className="detail-product">
          {(brand || average > 0) && (
            <div className="detail-product__eyebrow">
              {brand && <span>{brand}</span>}
              {average > 0 && <span className="detail-product__rating">{average.toFixed(1)} <img src={designAsset('detail-rating.svg')} alt="sao" /></span>}
            </div>
          )}
          <h1>{product.name}</h1>
          {product.description && <p className="detail-product__description">{product.description}</p>}
          <p className="detail-product__price">Giá: <strong>{formatPrice(product.price)}</strong></p>
          {sales !== null && <p className="detail-product__sales">Tổng số lượt bán: <strong>{sales}</strong></p>}
          <div className="detail-product__actions">
            <Button variant={selected ? 'outline' : 'primary'} aria-pressed={selected}
              disabled={!selected && (selection.locked || differentGroup)} onClick={() => toggleProduct(product)}>
              {selected ? 'Bỏ chọn sản phẩm' : differentGroup ? 'Khác nhóm so sánh' : 'Chọn để so sánh'}
            </Button>
            <button type="button" className="detail-product__compare" title={compareLabel}
              aria-label={`${compareLabel} (${count}/${MAX_COMPARISON_PRODUCTS} sản phẩm đã chọn)`}
              disabled={comparison.disabled} aria-busy={comparison.isPending} onClick={comparison.start}>
              <span className="detail-product__compare-icon" aria-hidden="true" />
              <span className="detail-product__count" aria-hidden="true">{count}</span>
            </button>
          </div>
          {comparison.error && <p className="ui-error" role="alert">{comparison.error.message}</p>}
          <p className="ui-hint">Chọn từ 2 đến {MAX_COMPARISON_PRODUCTS} sản phẩm để so sánh.</p>
        </section>
      </div>
      <div className="detail-information">
        <section className="detail-specs">
          <h2>Thông số kỹ thuật</h2>
          {specs.length === 0 && !brand ? <p className="ui-status">Chưa có thông số kỹ thuật.</p> : (
            <div className="detail-specs__table">
              <table aria-label="Thông số kỹ thuật">
                <tbody>
                  {brand && <tr><th scope="row">Thương hiệu</th><td>{brand}</td></tr>}
                  {specs.map(([name, value]) => <tr key={name}><th scope="row">{name}</th><td>{displaySpecification(value)}</td></tr>)}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <div className="detail-information__side">
          <RatingSummary rating={rating} />
          <div className="detail-information__ad">
            <AdBanner placement="ProductDetailPage" />
          </div>
        </div>
      </div>
      {product.product_group && <RelatedProducts id={product.id} group={product.product_group}
        selection={{ ...selection, toggle: toggleProduct }} />}
    </>
  )
}

function ProductDetailsQuery({ id }) {
  const product = useQuery({
    queryKey: queryKeys.product(id),
    queryFn: ({ signal }) => getProductById(id, signal),
  })
  return <QueryContent query={product}>{(data) => <ProductDetail product={data} />}</QueryContent>
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const location = useLocation()
  const selectionUrl = useComparisonStore((state) => state.flow.selectionUrl)
  const productListUrl = getProductListUrl(location) ?? selectionUrl
  const product = mysqlIdSchema.safeParse(id)
  return (
    <div className="site-container detail-page">
      <BackLink to={productListUrl}>Danh sách sản phẩm</BackLink>
      {product.success ? <ProductDetailsQuery id={product.data} /> : <p className="ui-status">Mã sản phẩm không hợp lệ.</p>}
    </div>
  )
}
