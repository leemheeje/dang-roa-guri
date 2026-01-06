import styled from 'styled-components'
import {_toCSSUnit} from '@/styles'
const logoImage = new URL('@/assets/images/img_thb001.png', import.meta.url).href

console.log('logoImage---', logoImage)

export const TYPE_KEYNAME = Object.freeze({
  TYPE1: 'type1', //로고만있는거
  TYPE2: 'type2', //사용자정보
  TYPE3: 'type3' //디테일페이지
})

export const Wrapper = styled.div`
  mask-image: url(${logoImage});
`
export const ContentInner = styled.div`
  height: ${_toCSSUnit('56px')};
  ${Wrapper}[data-type= '${TYPE_KEYNAME['TYPE1']}'] & {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  ${Wrapper}[data-type= '${TYPE_KEYNAME['TYPE2']}'] & {
  }
  ${Wrapper}[data-type= '${TYPE_KEYNAME['TYPE3']}'] & {
  }
`
