import type {ReactNode} from 'react'

export interface Props {
  href?: string
  to?: object | string
  disabled?: boolean
  children?: ReactNode
}
