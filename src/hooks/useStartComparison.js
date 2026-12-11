import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { COMPARISON_STEP, comparisonSteps } from '../routes/comparisonFlow.js'
import { validateProducts } from '../services/comparisonService.js'
import { useComparisonStore } from '../stores/comparisonStore.js'
import { MAX_COMPARISON_PRODUCTS } from '../utils/constants.js'

export function useStartComparison(ids) {
  const navigate = useNavigate()
  const { mutate, isPending, error, reset } = useMutation({ mutationFn: validateProducts })
  const disabled = ids.length < 2 || ids.length > MAX_COMPARISON_PRODUCTS || isPending

  function start() {
    if (disabled) return
    mutate({ productIds: ids }, {
      onSuccess: (_, { productIds }) => {
        const { selectedProductIds, unlockNextStep } = useComparisonStore.getState()
        if (selectedProductIds.join(',') === productIds.join(',') && unlockNextStep(COMPARISON_STEP)) {
          navigate(comparisonSteps[COMPARISON_STEP].path)
        }
      },
    })
  }

  return { start, disabled, isPending, error, reset }
}
