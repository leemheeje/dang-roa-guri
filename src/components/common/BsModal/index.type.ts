import type {ReactNode} from 'react'

export interface Props {
  id?: string
  title?: string
  show: boolean
  children?: ReactNode
  onHide?: (s?: any) => void
}
