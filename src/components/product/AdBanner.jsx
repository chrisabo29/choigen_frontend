import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getAds } from '../../services/adsService.js'
import { sellerUrl } from '../../utils/productPresentation.js'

function AdCarousel({ ads }) {
  const [index, setIndex] = useState(0)
  const [failedImages, setFailedImages] = useState(() => new Set())
  const slides = ads.filter((ad) => ad?.image_url && !failedImages.has(ad.image_url))
  const count = slides.length

  useEffect(() => {
    if (count < 2) return
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), 5000)
    return () => window.clearInterval(timer)
  }, [count])

  if (!count) return null

  const ad = slides[index % count]
  const brandUrl = sellerUrl(ad.brand?.shopee_url)
  const image = (
    <img
      key={ad.id}
      className={`${brandUrl ? 'ad-banner__image' : 'ad-banner'}${count > 1 ? ' ad-banner--fade' : ''}`}
      src={ad.image_url}
      alt={ad.brand?.name ? `Quảng cáo ${ad.brand.name}` : 'Quảng cáo'}
      loading="lazy"
      onError={() => setFailedImages((failed) => new Set(failed).add(ad.image_url))}
    />
  )

  return brandUrl
    ? <a className="ad-banner" href={brandUrl} target="_blank" rel="noreferrer">{image}</a>
    : image
}

export default function AdBanner({ placement }) {
  const { data } = useQuery({
    queryKey: ['brand-ads', placement],
    queryFn: ({ signal }) => getAds({ placement }, signal),
    staleTime: 5 * 60_000,
  })

  return <AdCarousel key={placement} ads={Array.isArray(data) ? data : []} />
}
