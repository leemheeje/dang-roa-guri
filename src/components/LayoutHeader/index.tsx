import {Wrapper, ContentInner, TYPE_KEYNAME} from '@/components/LayoutHeader/index.style'
import type {Props} from '@/components/LayoutHeader/index.type'

const LayoutHeader = (props: Props) => {
  const logoImage = new URL('@/assets/images/logo.svg', import.meta.url).href
  return (
    <Wrapper data-type={props.type}>
      <ContentInner>{props.type === TYPE_KEYNAME['TYPE1'] ? <img src={logoImage} /> : 'aaa?'}</ContentInner>
    </Wrapper>
  )
}

LayoutHeader.displayName = 'LayoutHeader'

export default LayoutHeader
export {TYPE_KEYNAME}
