import { Link } from 'react-router-dom'

export default function Button({ to, href, variant = 'primary', className = '', children, type = 'button', ...props }) {
  const classes = `ui-button ui-button--${variant} ${className}`
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  if (href) return <a href={href} className={classes} {...props}>{children}</a>
  return <button type={type} className={classes} {...props}>{children}</button>
}
