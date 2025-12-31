import {useParams, useNavigate} from 'react-router-dom'
import {PATHS} from '@/routes/paths'

export default function ItemDetail() {
  const {id} = useParams<{id: string}>()
  const navigate = useNavigate()

  return (
    <>
      ItemDetail---id----{id}
      <button onClick={() => navigate(PATHS['MAIN'])}>back</button>
    </>
  )
}
