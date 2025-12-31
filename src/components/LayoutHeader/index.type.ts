import {TYPE_KEYNAME} from '@/components/LayoutHeader'

export interface Props {
  type: (typeof TYPE_KEYNAME)[keyof typeof TYPE_KEYNAME]
}
