import { create } from 'zustand'
import { MAX_COMPARISON_PRODUCTS } from '../utils/constants.js'
import { mysqlIdSchema } from '../utils/validators.js'
import { SELECTION_STEP, comparisonSteps } from '../routes/comparisonFlow.js'

const selectionState = (selectedProducts) => ({
  selectedProducts,
  selectedProductIds: selectedProducts.map(({ id }) => id),
})

const initialFlow = {
  step: null,
  reached: SELECTION_STEP,
  returnable: [],
  selectionUrl: comparisonSteps[SELECTION_STEP].path,
  draft: null,
}

function canSelectGroup(product, first) {
  return typeof product?.product_group === 'string' && (!first || product.product_group === first.product_group)
}

function updateSelection(state, products) {
  const selection = selectionState(products)
  const changed = selection.selectedProductIds.join(',') !== state.selectedProductIds.join(',')
  if (!changed) return selection

  const { flow } = state
  return {
    ...selection,
    flow: {
      ...flow,
      reached: SELECTION_STEP,
      returnable: flow.returnable.filter((step) => step <= SELECTION_STEP),
      draft: null,
    },
  }
}

export const useComparisonStore = create((set, get) => ({
  ...selectionState([]),
  flow: initialFlow,
  restartFlow: () => set({ flow: initialFlow }),
  resetComparison: () => set({ ...selectionState([]), searchKeyword: '', flow: initialFlow }),
  enterFlowStep: (step, selectionUrl) => {
    const { flow } = get()
    const url = selectionUrl ?? flow.selectionUrl
    if (step === flow.step && url === flow.selectionUrl) return

    const previousStep = Math.min(flow.step ?? step, flow.reached)
    let returnable = flow.returnable
    if (step < previousStep) {
      const stepsToRevisit = Array.from({ length: previousStep - step }, (_, index) => step + index + 1)
      returnable = [...new Set([...returnable, ...stepsToRevisit])]
    }
    set({ flow: { ...flow, step, selectionUrl: url, returnable } })
  },
  unlockNextStep: (next) => {
    const { flow, selectedProductIds } = get()
    if (flow.step !== next - 1 || selectedProductIds.length < 2) return false
    set({ flow: { ...flow, reached: Math.max(flow.reached, next) } })
    return true
  },
  setDecisionDraft: (draft) => set((state) => ({ flow: { ...state.flow, draft } })),
  searchKeyword: '',
  setSearchKeyword: (keyword, { restart = false } = {}) => {
    const searchKeyword = keyword.trim().normalize('NFC')
    if (restart || searchKeyword !== get().searchKeyword) {
      set((state) => ({ searchKeyword, ...updateSelection(state, []) }))
    }
  },
  addProduct: (product) => {
    const id = mysqlIdSchema.safeParse(product?.id)
    const { selectedProducts, selectedProductIds } = get()
    if (!id.success || !canSelectGroup(product, selectedProducts[0]) || selectedProducts.length >= MAX_COMPARISON_PRODUCTS
      || selectedProductIds.includes(id.data)) return false

    set((state) => updateSelection(state, [...selectedProducts, { ...product, id: id.data }]))
    return true
  },
  removeProduct: (productId) => {
    const id = mysqlIdSchema.safeParse(productId)
    if (!id.success) return
    set((state) => updateSelection(state, state.selectedProducts.filter((product) => product.id !== id.data)))
  },
  clearProducts: () => set((state) => updateSelection(state, [])),
  setProducts: (products) => {
    const selection = new Map()
    let first
    for (const product of products) {
      const id = mysqlIdSchema.safeParse(product?.id)
      if (id.success && canSelectGroup(product, first) && !selection.has(id.data)) {
        first ??= product
        selection.set(id.data, { ...product, id: id.data })
      }
      if (selection.size === MAX_COMPARISON_PRODUCTS) break
    }
    set((state) => updateSelection(state, [...selection.values()]))
  },
}))
