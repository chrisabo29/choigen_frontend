import { ClipboardPenLine } from 'lucide-react'
import { useParams } from 'react-router-dom'
import QueryContent from '../../components/common/QueryContent.jsx'
import BackLink from '../../components/layout/BackLink.jsx'
import { useComparisonHistoryDetail } from '../../hooks/useComparisonHistory.js'
import { mysqlIdSchema } from '../../utils/validators.js'
import { SavedDecisionProducts } from './SavedDecisionProducts.jsx'

function HistoryRecord({ id }) {
  const history = useComparisonHistoryDetail(id)
  return <QueryContent query={history}>
    {(record) => (
      <>
        <SavedDecisionProducts record={record} />
        {record.recommendation?.trim() && (
          <section className="decision-page__note" aria-labelledby="saved-note-title">
            <h2 id="saved-note-title"><ClipboardPenLine size={18} aria-hidden="true" /> Ghi chú của bạn</h2>
            <p>{record.recommendation}</p>
          </section>
        )}
      </>
    )}
  </QueryContent>
}

export default function HistoryDetailPage() {
  const { id } = useParams()
  const valid = mysqlIdSchema.safeParse(id)
  return (
    <div className="site-container decision-page">
      <BackLink to="/history">Về lịch sử so sánh</BackLink>
      <h1>Chi tiết lịch sử so sánh</h1>
      {valid.success ? <HistoryRecord id={valid.data} /> : <p className="ui-status">Mã lịch sử không hợp lệ.</p>}
    </div>
  )
}
