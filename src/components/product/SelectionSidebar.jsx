import { X } from 'lucide-react'
import { useStartComparison } from '../../hooks/useStartComparison.js'
import { useComparisonStore } from '../../stores/comparisonStore.js'
import { MAX_COMPARISON_PRODUCTS } from '../../utils/constants.js'
import { formatPrice } from '../../utils/formatters.js'
import Button from '../common/Button.jsx'
import ProductImage from './ProductImage.jsx'

export default function SelectionSidebar() {
  const selected = useComparisonStore((state) => state.selectedProducts)
  const ids = useComparisonStore((state) => state.selectedProductIds)
  const remove = useComparisonStore((state) => state.removeProduct)
  const comparison = useStartComparison(ids)

  return (
    <section className="selection-panel" aria-labelledby="selection-title">
      <header><h2 id="selection-title">Sản phẩm đã chọn</h2><span aria-live="polite">{ids.length}/{MAX_COMPARISON_PRODUCTS}</span></header>
      <div className="selection-panel__body" style={{ '--selection-slots': MAX_COMPARISON_PRODUCTS }}>
        {selected.length > 0 ? (
          <ul className="selection-panel__items">
            {selected.map((product) => {
              const price = formatPrice(product.price)
              return (
                <li key={product.id}>
                  <ProductImage product={product} />
                  <div className="selection-panel__product">
                    <span className="selection-panel__name" title={product.name}>{product.name}</span>
                    <strong title={price}>{price}</strong>
                  </div>
                  <button type="button" className="ui-button--remove" aria-label={`Bỏ chọn ${product.name}`} onClick={() => { comparison.reset(); remove(product.id) }}>
                    <X size={18} aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>
        ) : <p className="selection-panel__empty">Chọn tối thiểu 2 sản phẩm để mở khóa tính năng so sánh.</p>}
      </div>
      {comparison.error && <p className="ui-error" role="alert">{comparison.error.message}</p>}
      <Button type="button" className="selection-panel__submit" disabled={comparison.disabled} aria-busy={comparison.isPending} onClick={comparison.start}>
        {comparison.isPending ? 'Đang kiểm tra…' : 'So sánh ngay'}
      </Button>
    </section>
  )
}
