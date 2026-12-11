import TopSellingCategories from '../product/TopSellingCategories.jsx'

const benefits = [
  'Lưu lại kết quả so sánh sản phẩm',
  'Dễ dàng xem lại các lựa chọn trước đó',
  'Theo dõi lịch sử và kết quả đề xuất của bạn',
]

export default function AuthIntroduction() {
  return (
    <section className="auth-intro" aria-labelledby="auth-intro-title">
      <p className="auth-intro__eyebrow">LỰA CHỌN THÔNG MINH CÙNG CHOIGEN</p>
      <h2 id="auth-intro-title">Hiểu công nghệ.<br />Chọn đúng cho bạn.</h2>
      <p className="auth-intro__description">So sánh sản phẩm, khám phá đề xuất phù hợp<br className="desktop-break" /> và lưu lại những lựa chọn bạn yêu thích.</p>
      <TopSellingCategories compact />
      <div className="auth-intro__benefits">
        <h3>SỞ HỮU TÀI KHOẢN, TRẢI NGHIỆM TIỆN LỢI HƠN</h3>
        <ol>{benefits.map((benefit, index) => (
          <li key={benefit}><span aria-hidden="true">0{index + 1}</span>{benefit}</li>
        ))}</ol>
      </div>
    </section>
  )
}
