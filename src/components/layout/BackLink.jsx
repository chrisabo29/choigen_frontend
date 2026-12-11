import { Link } from 'react-router-dom'
import { designAsset } from '../../assets/design.js'

export default function BackLink({ to, children, state }) {
  return <Link className="back-link" to={to} state={state}><img src={designAsset('back.svg')} alt="" /><span>{children}</span></Link>
}
