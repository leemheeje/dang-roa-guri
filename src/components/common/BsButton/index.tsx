import type {Props} from '@/components/common/BsButton/index.type'
import {Link} from 'react-router-dom'

const BsButton = (props: Props) => {
  return !props.to ? <button>{props.children}</button> : <Link to={props.to}>{props.children}</Link>
}

BsButton.displayName = 'BsButton'

export default BsButton
