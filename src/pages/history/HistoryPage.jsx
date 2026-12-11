import { useState } from 'react'
import { useQueries } from '@tanstack/react-query'
import { X } from 'lucide-react'
import { designAsset } from '../../assets/design.js'
import Button from '../../components/common/Button.jsx'
import Pagination from '../../components/common/Pagination.jsx'
import QueryContent from '../../components/common/QueryContent.jsx'
import SelectControl from '../../components/common/SelectControl.jsx'
import ProductImage from '../../components/product/ProductImage.jsx'
import { useComparisonHistory, useDeleteComparisonHistory } from '../../hooks/useComparisonHistory.js'
import { queryKeys } from '../../query/queryKeys.js'
import { getComparisonHistoryDetail } from '../../services/userService.js'
import { useAuthStore } from '../../stores/authStore.js'
import { useComparisonStore } from '../../stores/comparisonStore.js'

const dateFormat = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

function HistoryCard({ item, detail, onDelete, deletePending, isDeleting }) {
  const products = [...(detail.data?.products ?? [])].sort((a, b) => a.rank - b.rank)
  const rankedFirst = products.find((product) => Number(product.rank) === 1)
  const createdAt = item.created_at ? new Date(item.created_at) : null
  const hasDate = createdAt && Number.isFinite(createdAt.getTime())

  return (
    <article className="history-card">
      <ProductImage product={rankedFirst ?? {}} />
      <div className="history-card__content">
        <h2>{rankedFirst?.product_group || 'Lượt so sánh sản phẩm'}</h2>
        {detail.isPending && <p className="ui-hint" role="status">Đang tải danh sách sản phẩm…</p>}
        {products.length > 0 && <ul>{products.map((product) => <li key={product.id}>{product.name}</li>)}</ul>}
        {(hasDate || products.length > 0) && (
          <small className="history-card__meta">
            {hasDate && <time dateTime={createdAt.toISOString()}>{dateFormat.format(createdAt)} · {timeFormat.format(createdAt)}</time>}
            {products.length > 0 && <span>{products.length} sản phẩm</span>}
          </small>
        )}
      </div>
      <Button to={`/history/${item.id}`} className="history-card__view">Xem lại so sánh</Button>
      <button type="button" className="history-card__remove ui-button--remove" aria-label="Xóa lượt so sánh"
        disabled={deletePending} aria-busy={isDeleting} onClick={() => onDelete(item.id)}>
        <X size={20} aria-hidden="true" />
      </button>
    </article>
  )
}

function HistoryList({ items, total, pagination, onPage }) {
  const session = useAuthStore((state) => state.sessionVersion)
  const results = useQueries({ queries: items.map(({ id }) => ({
    queryKey: queryKeys.historyDetail(session, id),
    queryFn: ({ signal }) => getComparisonHistoryDetail(id, signal),
  })) })
  const deletion = useDeleteComparisonHistory()
  const [keyword, setKeyword] = useState('')
  const [group, setGroup] = useState('')
  const [days, setDays] = useState('')
  const [oldestFirst, setOldestFirst] = useState('false')
  const all = items.map((item, index) => ({ item, detail: results[index] }))
  const groups = new Map()
  for (const { detail } of all) {
    const productGroups = new Set(detail.data?.products.map((product) => product.product_group))
    for (const itemGroup of productGroups) {
      if (itemGroup) groups.set(itemGroup, (groups.get(itemGroup) ?? 0) + 1)
    }
  }
  const now = new Date().getTime()
  const value = keyword.trim().toLocaleLowerCase('vi')
  const visible = all.filter(({ item, detail }) => {
    const products = detail.data?.products ?? []
    return (!group || products.some((product) => product.product_group === group))
      && (!value || products.some(({ name }) => name.toLocaleLowerCase('vi').includes(value)))
      && (!days || (now - new Date(item.created_at).getTime()) <= Number(days) * 86_400_000)
  })
  if (oldestFirst === 'true') visible.reverse()

  function remove(id) {
    if (window.confirm('Xóa lượt so sánh này?')) {
      deletion.mutate(id, { onSuccess: () => {
        if (items.length === 1 && pagination.page > 0) onPage(pagination.page - 1)
      } })
    }
  }

  return (
    <>
      <div className="history-tabs" aria-label="Danh mục lịch sử">
        <button type="button" aria-pressed={!group} onClick={() => setGroup('')}>Tất cả <span>{items.length}</span></button>
        {[...groups].map(([name, count]) => <button type="button" key={name} aria-pressed={group === name}
          onClick={() => setGroup(name)}>{name} <span>{count}</span></button>)}
      </div>
      <div className="history-filters">
        <div className="ui-input"><img src={designAsset('history-search.svg')} alt="" />
          <input type="search" aria-label="Tìm theo tên sản phẩm trong trang này" placeholder="Tìm theo tên sản phẩm..."
            value={keyword} onChange={(event) => setKeyword(event.target.value)} />
        </div>
        <SelectControl aria-label="Khoảng thời gian trong trang này" value={days} onChange={(event) => setDays(event.target.value)}>
          <option value="">Mọi thời điểm</option><option value="30">30 ngày gần đây</option><option value="7">7 ngày gần đây</option>
        </SelectControl>
        <SelectControl aria-label="Sắp xếp lịch sử trong trang này" value={oldestFirst} onChange={(event) => setOldestFirst(event.target.value)}>
          <option value="false">Sắp xếp: Mới nhất trước</option><option value="true">Sắp xếp: Cũ nhất trước</option>
        </SelectControl>
      </div>
      <p className="history-count">{visible.length} lượt so sánh</p>
      {deletion.isError && <p className="ui-error" role="alert">{deletion.error.message}</p>}
      {visible.length ? <div className="history-list">
        {visible.map(({ item, detail }) => (
          <HistoryCard key={item.id} item={item} detail={detail} onDelete={remove}
            deletePending={deletion.isPending} isDeleting={deletion.isPending && deletion.variables === item.id} />
        ))}
      </div> : <p className="ui-status">{items.length ? 'Không có lượt so sánh phù hợp.' : 'Chưa có lượt so sánh đã lưu.'}</p>}
      <p className="history-list__summary">Hiển thị {visible.length} trên {total} lượt so sánh</p>
      <Pagination pagination={pagination} onChange={onPage} />
    </>
  )
}

export default function HistoryPage() {
  const [page, setPage] = useState(0)
  const history = useComparisonHistory({ page, size: 6 })
  const restartFlow = useComparisonStore((state) => state.restartFlow)
  return (
    <div className="site-container history-page">
      <header className="history-page__heading">
        <div><h1>Lịch sử so sánh</h1><p>Nhìn lại những lựa chọn, tìm ra sản phẩm phù hợp với bạn.</p></div>
        <Button to="/" onClick={restartFlow}>+ So sánh mới</Button>
      </header>
      <QueryContent query={history}>
        {({ items, pagination }) => <HistoryList key={page} items={items} total={pagination.total} pagination={pagination} onPage={setPage} />}
      </QueryContent>
    </div>
  )
}
