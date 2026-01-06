import styled from 'styled-components'
import BsButton from '@/components/common/BsButton'
import BsInputField from '@/components/common/BsInputField'
import LayoutHeader, {TYPE_KEYNAME} from '@/components/LayoutHeader'
import {_toCSSUnit, typo, color} from '@/styles'
import {KEY_NAME} from '@/styles/foundation/typo'
import {useState} from 'react'
import StringUtil from '@/utils/StringUtil'

export default function Authentication() {
  const [localValue, setLocalValue] = useState<string>(StringUtil.formatPhoneNumber('01097376377'))
  const imgThmb = new URL('@/assets/images/img_thb001.png', import.meta.url).href

  function handleChange(e: React.FormEvent<HTMLInputElement>) {
    const {value} = e.target as HTMLInputElement
    setLocalValue(StringUtil.formatPhoneNumber(value))
  }

  return (
    <>
      <LayoutHeader type={TYPE_KEYNAME.TYPE1} />
      <Wrapping>
        <LayoutTop>
          <HeadingFont>
            자주 가는 가게의 혜택을
            <br />
            단골링크에서 한 번에 모아드려요.
          </HeadingFont>
          <ContentFont>쿠폰을 사용하기 전에 간단한 본인확인이 필요해요.</ContentFont>
          <BsInputField value={localValue} onChange={handleChange} />
        </LayoutTop>
        <img src={imgThmb} alt="" />
      </Wrapping>
      <BsButton to="/main">확인</BsButton>
    </>
  )
}

const Wrapping = styled.div`
  padding: 0 ${_toCSSUnit('20px')};
`
const LayoutTop = styled.div`
  margin-top: ${_toCSSUnit('24px')};
`
const HeadingFont = styled.div`
  color: ${color('dangol/Black_0')};
  ${typo(KEY_NAME['H2/Bold'])};
`
const ContentFont = styled.div`
  margin-top: ${_toCSSUnit('40px')};
  margin-bottom: ${_toCSSUnit('16px')};
  color: ${color('dangol/Black_0')};
  ${typo(KEY_NAME['Body2/Medium'])};
`
