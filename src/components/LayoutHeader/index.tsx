import {Wrapper, ContentInner, TYPE_KEYNAME} from '@/components/LayoutHeader/index.style'
import type {Props} from '@/components/LayoutHeader/index.type'
import BsIcon from '@/components/common/BsIcon'

const LayoutHeader = (props: Props) => {
  const logoImage = new URL('@/assets/images/logo.svg', import.meta.url).href
  return (
    <Wrapper data-type={props.type}>
      <ContentInner>
        <BsIcon.ArrowLeft />
        <BsIcon.My />
        <BsIcon.S />
        <BsIcon.T />
        <BsIcon.P />
        <img src={logoImage} />
      </ContentInner>
    </Wrapper>
  )
}

LayoutHeader.displayName = 'LayoutHeader'

export default LayoutHeader
export {TYPE_KEYNAME}
