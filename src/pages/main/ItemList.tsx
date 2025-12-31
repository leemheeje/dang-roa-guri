import {Link} from 'react-router-dom'
import {PATHS} from '@/routes/paths'

export default function ItemList() {
  return (
    <>
      ItemList<Link to={PATHS['MAIN_ITEM_DETAIL'](1234444)}>/itemList/123</Link>
    </>
  )
}
