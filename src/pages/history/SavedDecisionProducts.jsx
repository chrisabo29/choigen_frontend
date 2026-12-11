import DecisionCards from '../../components/product/DecisionCards.jsx'
import { useProductDetails } from '../../hooks/useComparisonProducts.js'

export function SavedDecisionProducts({ record }) {
  const products = useProductDetails(record.products)
  return <>
    <DecisionCards products={products} />
  </>
}
