import { useComparisonStore } from '../stores/comparisonStore.js'
import { MAX_COMPARISON_PRODUCTS } from '../utils/constants.js'

export function useProductSelection() {
  const ids = useComparisonStore((state) => state.selectedProductIds)
  const selectedGroup = useComparisonStore((state) => state.selectedProducts[0]?.product_group)
  const add = useComparisonStore((state) => state.addProduct)
  const remove = useComparisonStore((state) => state.removeProduct)
  return {
    ids,
    locked: ids.length >= MAX_COMPARISON_PRODUCTS,
    isDifferentGroup: (product) => selectedGroup !== undefined && product.product_group !== selectedGroup,
    toggle: (product) => ids.includes(String(product.id)) ? remove(product.id) : add(product),
  }
}
