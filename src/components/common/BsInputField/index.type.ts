import type {ReactNode} from 'react'

export interface Props {
  label?: string
  type?: string
  disabled?: boolean
  readonly?: boolean
  maxLength?: number
  value?: string | undefined
  children?: ReactNode
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}
