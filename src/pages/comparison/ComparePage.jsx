import { useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button.jsx'
import QueryContent from '../../components/common/QueryContent.jsx'
import BackLink from '../../components/layout/BackLink.jsx'
import { BrandLogo } from '../../components/layout/SiteHeader.jsx'
import ProductImage from '../../components/product/ProductImage.jsx'
import { useComparisonProducts, useProductDetails } from '../../hooks/useComparisonProducts.js'
import { DECISION_STEP, comparisonSteps } from '../../routes/comparisonFlow.js'
import { useComparisonStore } from '../../stores/comparisonStore.js'
import { formatPrice, formatSalesCount } from '../../utils/formatters.js'
import { displaySpecification, specificationEntries } from '../../utils/productPresentation.js'

const reviewCountFormatter = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })

function formatRating(rating) {
  const count = Number(rating?.total_reviews)
  const average = Number(rating?.average_rating)
  if (!Number.isFinite(count) || count <= 0 || rating?.average_rating == null || !Number.isFinite(average)) {
    return 'Chưa có đánh giá'
  }

  const formattedCount = reviewCountFormatter.format(count).replace('K', 'k')
  
  return <span className="comparison-table__rating">{average.toFixed(1)} ★ ({formattedCount})</span>
}

function ComparisonTable({ items }) {
  const products = useProductDetails(items)
  const specifications = products.map((product) => new Map(specificationEntries(product)))
  const attributes = [...new Set(specifications.flatMap((spec) => [...spec.keys()]))]
  const rows = [
    { label: 'Thương hiệu', values: products.map((product) => product.brand?.name ?? '—') },
    { label: 'Đánh giá', values: products.map((product) => formatRating(product.productRating)) },
    ...attributes.map((label) => ({
      label, values: specifications.map((spec) => displaySpecification(spec.get(label))),
    })),
    { label: 'Tổng số lượt bán', values: products.map((product) => formatSalesCount(product.sales_count, 'k') ?? 'Chưa có dữ liệu') },
    { label: 'Giá bán', values: products.map((product) => formatPrice(product.price)) },
  ]

  return (
    <div className="comparison-table" role="region" aria-label="Bảng so sánh chi tiết, có thể cuộn ngang" tabIndex={0}>
      <table style={{ '--comparison-columns': products.length + 1 }}>
        <thead>
          <tr>
            <th scope="col" aria-label="Tiêu chí so sánh"><BrandLogo /></th>
            {products.map((product) => (
              <th key={product.id} scope="col">
                <ProductImage product={product} />
                {product.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{rows.map(({ label, values }, index) => (
          <tr key={index}>
            <th scope="row">{label}</th>
            {values.map((value, index) => (
              <td key={products[index].id}>{value}</td>
            ))}
          </tr>
        ))}</tbody>
      </table>
    </div>
  )
}

export default function ComparePage() {
  const ids = useComparisonStore((state) => state.selectedProductIds)
  const selectionUrl = useComparisonStore((state) => state.flow.selectionUrl)
  const unlockNextStep = useComparisonStore((state) => state.unlockNextStep)
  const navigate = useNavigate()
  const comparison = useComparisonProducts(ids)

  function openDecision() {
    if (unlockNextStep(DECISION_STEP)) navigate(comparisonSteps[DECISION_STEP].path)
  }
  return (
    <div className="site-container comparison-page">
      <BackLink to={selectionUrl}>Quay lại bước Chọn lọc</BackLink>
      <h1>Bảng So Sánh Chi Tiết</h1>
      {ids.length < 2 ? <p className="ui-status">Chọn ít nhất 2 sản phẩm để so sánh.</p> : (
        <QueryContent query={comparison}>
          {({ products }) => <>
            <ComparisonTable items={products} />
            <div className="workflow-actions">
              <Button onClick={openDecision}>Giúp tôi quyết định</Button>
            </div>
          </>}
        </QueryContent>
      )}
    </div>
  )
}
