import { useLayoutEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { designAsset } from '../../assets/design.js'
import Pagination from '../../components/common/Pagination.jsx'
import QueryContent from '../../components/common/QueryContent.jsx'
import SelectControl from '../../components/common/SelectControl.jsx'
import AdBanner from '../../components/product/AdBanner.jsx'
import CatalogCard from '../../components/product/CatalogCard.jsx'
import SelectionSidebar from '../../components/product/SelectionSidebar.jsx'
import { queryKeys } from '../../query/queryKeys.js'
import { getProducts, searchProducts } from '../../services/productService.js'
import { useProductSelection } from '../../hooks/useProductSelection.js'
import { useComparisonStore } from '../../stores/comparisonStore.js'

const sorts = {
  default: { label: 'Mặc định' },
  'price-asc': { label: 'Giá tăng dần', sortBy: 'price', order: 'asc' },
  'price-desc': { label: 'Giá giảm dần', sortBy: 'price', order: 'desc' },
  'rating-asc': { label: 'Đánh giá tăng dần', sortBy: 'rating', order: 'asc' },
  'rating-desc': { label: 'Đánh giá giảm dần', sortBy: 'rating', order: 'desc' },
}

export default function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const searchKeyword = params.get('keyword')
  const keyword = (searchKeyword ?? '').trim().slice(0, 255)
  const setSearchKeyword = useComparisonStore((state) => state.setSearchKeyword)
  useLayoutEffect(() => {
    // A bare catalog link can return from the comparison flow without submitting a search.
    if (searchKeyword !== null) setSearchKeyword(keyword)
  }, [keyword, searchKeyword, setSearchKeyword])
  const requestedPage = Number(params.get('page'))
  const page = Number.isInteger(requestedPage) && requestedPage >= 0 && requestedPage <= 1_000_000 ? requestedPage : 0
  const sort = Object.hasOwn(sorts, params.get('sort')) ? params.get('sort') : 'default'
  const { sortBy, order } = sorts[sort]
  const filters = { page, size: 8, ...(keyword && { keyword }), ...(sortBy && { sortBy, order }) }
  const products = useQuery({
    queryKey: queryKeys.products({ ...filters, search: Boolean(keyword) }),
    queryFn: ({ signal }) => keyword ? searchProducts(filters, signal) : getProducts(filters, signal),
  })
  const { ids, locked, toggle } = useProductSelection()

  function updateSearch(fields) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(fields)) {
      if (key === 'page' && value === 0) next.delete(key)
      else next.set(key, value)
    }
    setParams(next)
  }

  return (
    <div className="site-container catalog-layout">
      <h1 className="sr-only">Chọn lọc sản phẩm</h1>
      <section className="catalog-results" aria-label="Kết quả tìm kiếm sản phẩm">
        <div className="catalog-toolbar">
          <form className="catalog-toolbar__search" onSubmit={(event) => {
            event.preventDefault()
            updateSearch({ keyword: String(new FormData(event.currentTarget).get('keyword')).trim(), page: 0 })
          }}>
            <button type="submit" aria-label="Tìm kiếm"><img src={designAsset('catalog-search.svg')} alt="" /></button>
            <input key={keyword} name="keyword" type="search" aria-label="Tìm kiếm sản phẩm" defaultValue={keyword} maxLength={255}
              placeholder="Nhập tên sản phẩm khác" />
          </form>
          <div className="catalog-toolbar__sort">
            <label htmlFor="product-sort">Sắp xếp theo</label>
            <SelectControl id="product-sort" value={sort} onChange={(event) => updateSearch({ sort: event.target.value, page: 0 })}>
              {Object.entries(sorts).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}
            </SelectControl>
          </div>
        </div>
        <div className="catalog-results__list">
          <QueryContent query={products}>
            {({ items }) => (
              items.length ? <div className="product-grid">
                {items.map((product) => (
                  <CatalogCard key={product.id} product={product} selected={ids.includes(String(product.id))}
                    locked={locked} onToggle={toggle} />
                ))}
              </div> : <p className="ui-status">Không tìm thấy sản phẩm phù hợp.</p>
            )}
          </QueryContent>
        </div>
      </section>
      <aside className="catalog-sidebar">
        <SelectionSidebar />
        <div className="catalog-sidebar__ad">
          <AdBanner placement="CatalogPage" />
        </div>
      </aside>
      {products.isSuccess && <Pagination pagination={products.data.pagination} onChange={(value) => updateSearch({ page: value })} />}
    </div>
  )
}
