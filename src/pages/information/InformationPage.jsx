import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button.jsx'
import FormField from '../../components/common/FormField.jsx'
import BackLink from '../../components/layout/BackLink.jsx'
import { newSearchState } from '../../routes/comparisonFlow.js'

const questions = [
  ['CHOIGEN giúp tôi làm gì?', 'Bạn có thể tìm sản phẩm, xem thông số, so sánh các lựa chọn cùng nhóm và xem xếp hạng tham khảo. Việc mua hàng thực hiện với bên bán.'],
  ['Tôi có thể tìm bằng link Shopee không?', 'Có. Hãy dán link Shopee vào thanh tìm kiếm. Nếu sản phẩm có trong danh mục, CHOIGEN đưa sản phẩm đó lên đầu kết quả cùng nhóm.'],
  ['Tôi được so sánh bao nhiêu sản phẩm?', 'Bạn có thể chọn từ 2 đến 4 sản phẩm khác nhau thuộc cùng một nhóm.'],
  ['Thứ hạng đề xuất dựa trên thông tin nào?', 'CHOIGEN xếp hạng dựa trên dữ liệu hiện có như giá, đánh giá và lượt bán. Hãy xem bảng so sánh để cân nhắc thêm các thông số quan trọng với bạn.'],
  ['Khi nào tôi cần đăng nhập?', 'Bạn có thể tìm, so sánh và xem đề xuất ngay. Để lưu đề xuất và xem lại lịch sử của mình, hãy đăng nhập.'],
]

const guide = [
  ['Tìm sản phẩm', 'Trên trang chủ, nhập tên sản phẩm, tên nhóm hoặc link Shopee có trong danh mục rồi chọn Tìm kiếm.'],
  ['Chọn các sản phẩm cùng nhóm', 'Chọn từ 2 đến 4 sản phẩm khác nhau. Bạn có thể đổi cách sắp xếp để dễ tìm sản phẩm muốn xem.'],
  ['Đọc bảng so sánh', 'Chọn So sánh ngay để xem thông tin và thông số kỹ thuật cạnh nhau. Ưu tiên các thông số bạn thực sự cần.'],
  ['Xem và lưu đề xuất', 'Chọn Giúp tôi quyết định để xem thứ hạng tham khảo. Nếu muốn xem lại kết quả, hãy đăng nhập và chọn Lưu đề xuất.'],
]

const policies = {
  terms: [
    ['Phạm vi sử dụng', 'CHOIGEN cung cấp thông tin danh mục, công cụ so sánh và xếp hạng sản phẩm để người dùng tham khảo khi lựa chọn.'],
    ['Thông tin sản phẩm và đề xuất', 'Giá, thông số, đánh giá và lượt bán có thể thay đổi. Hãy kiểm tra đúng phiên bản, giá hiện tại và chính sách của bên bán trước khi mua. Thứ hạng đề xuất dựa trên dữ liệu hiện có và quyết định cuối cùng thuộc về bạn.'],
    ['Giao dịch với bên bán', 'Đặt hàng, thanh toán, giao nhận, bảo hành và đổi trả được thực hiện theo quy trình của bên bán mà bạn chọn.'],
  ],
  privacy: [
    ['Thông tin tài khoản', 'CHOIGEN sử dụng họ tên và email cho hồ sơ tài khoản. Email được dùng để xác minh đăng ký hoặc hỗ trợ đặt lại mật khẩu khi bạn yêu cầu.'],
    ['Phiên đăng nhập và tùy chọn', 'Cookie phiên giúp duy trì đăng nhập. Nếu chọn Ghi nhớ đăng nhập, cookie có thể khôi phục phiên trong tối đa 7 ngày. Giao diện lưu tùy chọn sáng hoặc tối trên trình duyệt.'],
    ['Lịch sử so sánh', 'Khi bạn đăng nhập và lưu đề xuất, CHOIGEN lưu các sản phẩm, thứ tự xếp hạng và ghi chú đã nhập. Bạn có thể xem và xóa các mục của mình trong Lịch sử so sánh.'],
    ['Biểu mẫu phản hồi và báo cáo lỗi', 'Nội dung bạn nhập dùng để xem trước trên trang và được giữ trong bộ nhớ của giao diện trong lúc bạn sử dụng biểu mẫu.'],
  ],
}

const descriptions = {
  feedback: 'Chia sẻ điều bạn thấy hữu ích hoặc thay đổi bạn muốn thấy trên CHOIGEN.',
  'report-bug': 'Ghi lại thao tác, kết quả thực tế và điều bạn mong đợi để mô tả lỗi rõ hơn.',
  guide: 'Từ lượt tìm kiếm đầu tiên đến lúc xem và lưu đề xuất sản phẩm.',
  faq: 'Giải đáp về tìm kiếm, so sánh, đề xuất và lịch sử trên CHOIGEN.',
  terms: 'Nội dung tham khảo về phạm vi sử dụng CHOIGEN và giao dịch với bên bán.',
  privacy: 'Nội dung tham khảo về dữ liệu tài khoản, phiên đăng nhập và lịch sử so sánh.',
}

function FaqContent() {
  return (
    <div className="info-faq">
      {questions.map(([question, answer]) => (
        <details className="info-panel" key={question}>
          <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>
      ))}
      <p className="info-related">Xem <Link className="ui-link" to="/guide">hướng dẫn sử dụng</Link> để làm theo từng bước.</p>
    </div>
  )
}

function GuideContent() {
  return (
    <>
      <ol className="info-steps">
        {guide.map(([title, text]) => (
          <li className="info-panel" key={title}><h2>{title}</h2><p>{text}</p></li>
        ))}
      </ol>
      <Button to="/" state={newSearchState}>Bắt đầu tìm kiếm</Button>
    </>
  )
}

function SupportForm({ bugReport }) {
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')
  const detailsLabel = bugReport ? 'Mô tả lỗi và các bước tái hiện' : 'Nội dung phản hồi'

  function previewForm(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = form.get('subject').trim()
    const details = form.get('details').trim()

    if (!subject || !details) {
      setError('Vui lòng nhập tiêu đề và nội dung.')
      return
    }
    setError('')
    setPreview({ subject, details })
  }

  return (
    <form className="info-panel info-form" onSubmit={previewForm} onInput={() => {
      setPreview(null)
      setError('')
    }}>
      <p>Biểu mẫu minh họa. Bản xem trước chỉ hiển thị trên trang này.</p>
      <FormField name="subject" label="Tiêu đề" required maxLength={120} />
      <div className="ui-field">
        <label htmlFor="support-details">{detailsLabel}</label>
        <textarea id="support-details" name="details" className="ui-control" rows={6}
          placeholder={bugReport ? 'Bạn đã làm gì? Lỗi xuất hiện ở bước nào?' : 'Bạn muốn chia sẻ điều gì?'}
          required maxLength={2000} />
      </div>
      {error && <p className="ui-error" role="alert">{error}</p>}
      <Button type="submit">Xem trước nội dung</Button>
      {preview && (
        <div className="info-form__preview" aria-live="polite">
          <h2>Bản xem trước</h2>
          <p><strong>{preview.subject}</strong></p>
          <p>{preview.details}</p>
        </div>
      )}
    </form>
  )
}

const pageContent = {
  faq: <FaqContent />,
  guide: <GuideContent />,
  feedback: <SupportForm />,
  'report-bug': <SupportForm bugReport />,
  terms: <PolicyContent sections={policies.terms} />,
  privacy: <PolicyContent sections={policies.privacy} />,
}

function PolicyContent({ sections }) {
  return (
    <div className="info-panel info-prose">
      {sections.map(([title, text]) => (
        <section key={title}><h2>{title}</h2><p>{text}</p></section>
      ))}
    </div>
  )
}

export default function InformationPage({ page, title }) {
  return (
    <article className="site-container info-page info-page--narrow">
      <BackLink to="/">Về trang chủ</BackLink>
      <header className="info-heading">
        <h1>{title}</h1>
        <p>{descriptions[page]}</p>
      </header>
      {pageContent[page]}
    </article>
  )
}
