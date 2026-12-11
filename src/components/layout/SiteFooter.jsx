import { Link } from 'react-router-dom'
import { BrandLogo } from './SiteHeader.jsx'

const supportPhone = import.meta.env.VITE_SUPPORT_PHONE?.trim()
const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL?.trim()

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__columns">
        <section>
          {(supportPhone || supportEmail) && <h2>CONTACT US</h2>}
          {supportPhone && <><p>Call us</p><p>{supportPhone}</p></>}
          {supportEmail && <><p>Email us</p><p>{supportEmail}</p></>}
        </section>
        <Link to="/" aria-label="ChoiGen · Trang chủ"><BrandLogo /></Link>
        <section>
          <h2>OUR COMPANY</h2>
          <ul><li>Terms &amp; Services</li><li>Privacy Policy</li><li>FAQs</li><li>About Us</li></ul>
        </section>
      </div>
      <p className="site-footer__copyright">Copyright © 2026 ChoiGen. All Rights Reserved.</p>
    </footer>
  )
}
