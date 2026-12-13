import { Check } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { designAsset } from '../../assets/design.js'
import Button from '../../components/common/Button.jsx'
import QueryContent from '../../components/common/QueryContent.jsx'
import BackLink from '../../components/layout/BackLink.jsx'
import DecisionCards from '../../components/product/DecisionCards.jsx'
import { useSaveDecision } from '../../hooks/useComparisonHistory.js'
import { useProductDetails, useProductRecommendation } from '../../hooks/useComparisonProducts.js'
import { COMPARISON_STEP, SEARCH_STEP, comparisonSteps, newSearchState } from '../../routes/comparisonFlow.js'
import { useAuthStore } from '../../stores/authStore.js'
import { useComparisonStore } from '../../stores/comparisonStore.js'
import { utf8ByteLength } from '../../utils/validators.js'

function ChooseAnotherProduct() {
  return (
    <div className="workflow-actions decision-page__restart">
      <Button to={comparisonSteps[SEARCH_STEP].path} state={newSearchState} variant="outline">
        <img src={designAsset('decision-reset.svg')} alt="" /> Tìm kiếm sản phẩm khác
      </Button>
    </div>
  )
}

function DraftDecision({ products, ranking }) {
  const productsById = new Map(products.map((product) => [String(product.id), product]))
  const rankedProducts = useProductDetails(ranking.results.map(({ productId, rank, finalScore }) => ({
    ...productsById.get(String(productId)), id: productId, rank, finalScore,
  })))
  const location = useLocation()
  const navigate = useNavigate()
  const authenticated = useAuthStore((state) => state.isAuthenticated)
  const draft = useComparisonStore((state) => state.flow.draft)
  const setDraft = useComparisonStore((state) => state.setDecisionDraft)
  const note = draft?.note ?? ''
  const save = useSaveDecision()
  const noteTooLong = utf8ByteLength(note) > 65_535

  function submit(event) {
    event.preventDefault()
    if (noteTooLong) return
    if (!authenticated) {
      navigate('/login', { state: { from: location } })
      return
    }
    save.mutate({
      productIds: rankedProducts.map(({ id }) => String(id)),
      recommendation: note.trim() || null,
    }, {
      onSuccess: (record) => navigate(`/history/${record.id}`),
    })
  }

  return (
    <>
      <DecisionCards products={rankedProducts} specificationIcon={Check} />
      <form className="decision-page__save" onSubmit={submit}>
        <label htmlFor="decision-note">Ghi chú lựa chọn</label>
        <textarea id="decision-note" className="ui-control" placeholder="Ghi chú của bạn (không bắt buộc)"
          rows={1} value={note} onChange={(event) => setDraft({ note: event.target.value })} aria-invalid={noteTooLong} />
        {noteTooLong && <p className="ui-error" role="alert">Ghi chú tối đa 65.535 byte UTF-8.</p>}
        {save.isError && <p className="ui-error" role="alert">{save.error.message}</p>}
        <Button type="submit" disabled={save.isPending || noteTooLong} aria-busy={save.isPending}>
          {save.isPending ? 'Đang lưu…' : 'Lưu đề xuất'}
        </Button>
      </form>
    </>
  )
}

export default function DecisionPage() {
  const ids = useComparisonStore((store) => store.selectedProductIds)
  const query = useProductRecommendation(ids)

  return (
    <div className="site-container decision-page">
      <BackLink to={comparisonSteps[COMPARISON_STEP].path}>Quay lại bước So sánh</BackLink>
      <h1>Đề Xuất Lựa Chọn Tối Ưu</h1>
      <p className="decision-page__subtitle">Xem thứ hạng và điểm của từng sản phẩm đã chọn.</p>
      {ids.length < 2 ? <p className="ui-status">Chọn ít nhất 2 sản phẩm để tiếp tục.</p> : (
        <QueryContent query={query}>
          {({ products, ranking }) => <DraftDecision key={ids.join(',')} products={products} ranking={ranking} />}
        </QueryContent>
      )}
      <ChooseAnotherProduct />
    </div>
  )
}
