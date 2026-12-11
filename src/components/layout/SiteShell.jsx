import { designAsset } from '../../assets/design.js'
import SiteHeader from './SiteHeader.jsx'
import SiteFooter from './SiteFooter.jsx'

export default function SiteShell({ children, auth = false, footer = true }) {
  const glows = [
    ['top', 'glow-corner.svg'],
    ['bottom', 'glow-corner.svg'],
    ...(auth ? [['left', 'auth-glow-small.svg'], ['right', 'auth-glow-small.svg']]
      : [['left', 'glow-main.svg'], ['right', 'glow-corner.svg']]),
  ]
  return (
    <div className={`site-shell${auth ? ' site-shell--auth' : ''}`}>
      <div className="site-shell__decoration" aria-hidden="true">
        {glows.map(([slot, asset]) => (
          <img key={slot} src={designAsset(asset)} alt="" className={`site-glow site-glow--${slot}`} />
        ))}
      </div>
      <SiteHeader />
      {children}
      {footer && <SiteFooter />}
    </div>
  )
}
