import Button from './Button.jsx'

export default function QueryContent({ query, empty, children }) {
  if (query.isPending) return <p className="ui-status" role="status">Đang tải dữ liệu…</p>
  if (query.isError) {
    return (
      <div className="ui-status" role="alert">
        <p>{query.error.message}</p>
        <Button variant="outline" disabled={query.isFetching} aria-busy={query.isFetching}
          onClick={() => void query.refetch()}>Thử lại</Button>
      </div>
    )
  }
  if (empty && !query.data?.items?.length) return <p className="ui-status">{empty}</p>
  return children(query.data)
}
