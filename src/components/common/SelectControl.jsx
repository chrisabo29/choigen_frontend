import { designAsset } from '../../assets/design.js'

export default function SelectControl({ children, ...props }) {
  return <div className="select-control"><select className="ui-control" {...props}>{children}</select>
    <img src={designAsset('chevron.svg')} alt="" />
  </div>
}
