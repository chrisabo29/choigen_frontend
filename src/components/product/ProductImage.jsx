import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function ProductImage({ product, className = '' }) {
  const { image_url: url, name } = product
  const [failedUrl, setFailedUrl] = useState(null)
  return (
    <div className={`product-image ${className}`}>
      {url && failedUrl !== url
        ? <img src={url} alt={name} loading="lazy" onError={() => setFailedUrl(url)} />
        : <ImageOff aria-label="Chưa có ảnh sản phẩm" size={28} />}
    </div>
  )
}
