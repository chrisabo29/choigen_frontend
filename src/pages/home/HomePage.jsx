import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { designAsset } from '../../assets/design.js'
import Button from '../../components/common/Button.jsx'
import TopSellingCategories from '../../components/product/TopSellingCategories.jsx'

export default function HomePage() {
  const navigate = useNavigate()
  const [searchInput, setSearchInput] = useState('')
  const keyword = searchInput.trim()
  return (
    <section className="site-container home-hero">
      <h1>SO SÁNH THÔNG MINH, QUYẾT ĐỊNH DỄ DÀNG!</h1>
      <form className="home-search" role="search" onSubmit={(event) => {
        event.preventDefault()
        if (!keyword) return
        navigate('/compare/select?' + new URLSearchParams({ keyword }))
      }}>
        <img src={designAsset('home-search.svg')} alt="" />
        <input name="keyword" aria-label="Tìm kiếm sản phẩm" placeholder="Tìm kiếm sản phẩm" type="search" maxLength={255}
          value={searchInput} onChange={(event) => setSearchInput(event.target.value)} />
        <Button type="submit" disabled={!keyword}>Tìm kiếm</Button>
      </form>
      <TopSellingCategories />
    </section>
  )
}
