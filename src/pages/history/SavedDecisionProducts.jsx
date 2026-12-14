import { Check } from 'lucide-react'
import DecisionCards from '../../components/product/DecisionCards.jsx'
import { useProductDetails, useProductRecommendation } from '../../hooks/useComparisonProducts.js'

export function SavedDecisionProducts({ record }) {
  const savedProducts = record.products
  const canScore = savedProducts.length >= 2
    && savedProducts.every(({ product_group }) => product_group === savedProducts[0].product_group)
  const productIds = canScore ? savedProducts.map(({ id }) => String(id)) : []
  const recommendation = useProductRecommendation(productIds, { staleTime: 0 })
  const scoresById = new Map(recommendation.data?.ranking.results.map(
    ({ productId, finalScore }) => [String(productId), finalScore],
  ))
  const products = useProductDetails(savedProducts.map((product) => ({
    ...product,
    finalScore: scoresById.get(String(product.id)),
  })))

  let scoreStatus
  if (!canScore) scoreStatus = 'Chỉ chấm điểm khi có ít nhất hai sản phẩm và tất cả cùng nhóm.'
  else if (recommendation.isError) scoreStatus = 'Chưa thể tính điểm tổng cho lần so sánh này.'
  else if (recommendation.isPending) scoreStatus = 'Đang tính điểm tổng…'

  return (
    <>
      {scoreStatus && <p className="ui-hint" role="status">{scoreStatus}</p>}
      <DecisionCards products={products} specificationIcon={Check} />
    </>
  )
}
