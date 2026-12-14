import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { companyPages, supportPages } from '../../routes/informationRoutes.js'
import { BrandLogo } from './SiteHeader.jsx'

const socialLinks = [
  {
    label: 'Facebook',
    href: import.meta.env.VITE_FACEBOOK_URL?.trim(),
    icon: 'M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.6 1.6-1.6h1.6V3.8a21 21 0 0 0-2.4-.1c-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.6v8H14Z',
  },
  {
    label: 'YouTube',
    href: import.meta.env.VITE_YOUTUBE_URL?.trim(),
    icon: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5 3-5 3Z',
  },
  {
    label: 'Instagram',
    href: import.meta.env.VITE_INSTAGRAM_URL?.trim(),
    icon: 'M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Zm0 2a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4H8Zm4 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z',
  },
  {
    label: 'GitHub',
    href: import.meta.env.VITE_GITHUB_URL?.trim(),
    icon: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.17-3.37-1.17-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.73c0 .27.18.58.69.48A10 10 0 0 0 12 2Z',
  },
]

function FooterNavigation({ id, title, pages, className = '' }) {
  return (
    <nav className="site-footer__column" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className={['site-footer__links', className].filter(Boolean).join(' ')}>
        {pages.map(({ path, label }) => (
          <li key={path}><Link to={path}>{label}<ChevronRight aria-hidden="true" /></Link></li>
        ))}
      </ul>
    </nav>
  )
}

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__inner">
        <div className="site-footer__columns">
          <div className="site-footer__column site-footer__brand">
            <Link to="/" className="site-footer__logo" aria-label="ChoiGen · Trang chủ"><BrandLogo /></Link>
            <p>Nền tảng so sánh và gợi ý sản phẩm giúp bạn lựa chọn dễ dàng hơn.</p>
            <ul className="site-footer__socials" aria-label="Mạng xã hội">
              {socialLinks.map(({ label, href, icon }) => {
                const graphic = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d={icon} /></svg>
                return (
                  <li key={label} aria-hidden={href ? undefined : true}>
                    {href ? (
                      <a className="site-footer__social" href={href} aria-label={label}>{graphic}</a>
                    ) : <span className="site-footer__social">{graphic}</span>}
                  </li>
                )
              })}
            </ul>
          </div>

          <FooterNavigation id="footer-contact" title="Liên hệ" pages={supportPages} className="site-footer__links--support" />
          <FooterNavigation id="footer-company" title="Về chúng tôi" pages={companyPages} />
        </div>
        <p className="site-footer__copyright">© {new Date().getFullYear()} ChoiGen. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
