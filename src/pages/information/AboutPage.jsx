import { ArrowRight, Check, GitCompareArrows, ListOrdered, Search } from 'lucide-react'
import Button from '../../components/common/Button.jsx'
import { newSearchState } from '../../routes/comparisonFlow.js'

const features = [
  { Icon: Search, title: 'Tìm kiếm trong danh mục', text: 'Nhập tên sản phẩm, tên nhóm hoặc link Shopee có trong danh mục để tìm các lựa chọn cùng nhóm.' },
  { Icon: GitCompareArrows, title: 'Đặt sản phẩm cạnh nhau', text: 'Đối chiếu giá, thông số kỹ thuật và các thông tin hiện có của 2–4 sản phẩm cùng nhóm.' },
  { Icon: ListOrdered, title: 'Xem xếp hạng đề xuất', text: 'Dùng “Giúp tôi quyết định” để xem thứ hạng dựa trên dữ liệu hiện có. Đăng nhập để lưu kết quả vào lịch sử.' },
]

const benefits = [
  'Tiết kiệm thời gian khi đối chiếu nhiều lựa chọn trên cùng một bảng.',
  'Dễ nhận ra khác biệt về giá và thông số trước khi quyết định.',
  'Chủ động cân nhắc gợi ý theo nhu cầu và ngân sách của mình.',
]

export default function AboutPage() {
  return (
    <article className="site-container info-page about-page">
      <div className="about-hero">
        <header className="info-heading">
          <p className="about-hero__label">Về CHOIGEN</p>
          <h1>Chọn sản phẩm dễ hơn</h1>
          <p>CHOIGEN là nền tảng tìm kiếm, so sánh và gợi ý sản phẩm. Bạn có thể xem các lựa chọn cùng nhóm, đối chiếu thông tin và cân nhắc sản phẩm phù hợp với nhu cầu của mình.</p>
          <Button to="/" state={newSearchState}>
            Bắt đầu tìm kiếm <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </header>

        <section className="info-panel about-features" aria-labelledby="about-features">
          <h2 id="about-features">Bạn có thể làm gì trên CHOIGEN?</h2>
          <ul>
            {features.map(({ Icon, title, text }) => (
              <li key={title}>
                <span className="about-features__icon"><Icon size={22} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="about-overview">
        <section className="info-panel">
          <h2>Khi có quá nhiều lựa chọn</h2>
          <p>Giá, thông số và đánh giá thường nằm ở nhiều trang khác nhau. Sản phẩm có tên gần giống nhau cũng có thể khác về phiên bản hoặc tính năng, khiến việc chọn mua mất thời gian.</p>
        </section>
        <section className="info-panel">
          <h2>CHOIGEN giúp bạn như thế nào?</h2>
          <p>CHOIGEN tập hợp thông tin theo nhóm sản phẩm, trình bày các lựa chọn cạnh nhau và đưa ra thứ hạng để tham khảo. Việc mua hàng, thanh toán và giao nhận do người mua thực hiện với bên bán.</p>
        </section>
      </div>

      <section className="info-panel about-benefits">
        <h2>Giá trị cho người dùng</h2>
        <ul>
          {benefits.map((benefit) => (
            <li key={benefit}><Check size={19} aria-hidden="true" /><span>{benefit}</span></li>
          ))}
        </ul>
      </section>
    </article>
  )
}
