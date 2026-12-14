import { useQueries, useQuery } from '@tanstack/react-query'
import { queryKeys } from '../query/queryKeys.js'
import { compareProducts, recommendProducts } from '../services/comparisonService.js'
import { getProductById } from '../services/productService.js'

export function useComparisonProducts(productIds) {
  return useQuery({
    queryKey: ['comparison', productIds],
    queryFn: () => compareProducts({ productIds }),
    enabled: productIds.length >= 2,
    retry: false,
  })
}

export function useProductRecommendation(productIds, { staleTime = Infinity } = {}) {
  return useQuery({
    queryKey: ['recommendation', productIds],
    queryFn: ({ signal }) => recommendProducts({ productIds }, signal),
    enabled: productIds.length >= 2,
    staleTime,
    retry: false,
  })
}

export function useProductDetails(products) {
  const results = useQueries({
    queries: products.map(({ id }) => ({
      queryKey: queryKeys.product(id),
      queryFn: ({ signal }) => getProductById(id, signal),
    })),
  })
  return products.map((product, index) => ({ ...results[index]?.data, ...product }))
}
