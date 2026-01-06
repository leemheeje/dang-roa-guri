import styled from 'styled-components'
import {KEY_NAME as TYPO_KEY_NAME} from '@/styles/foundation/typo'
import {typo, _toCSSUnit, color} from '@/styles'

export const IS_FOCUS = 'is-focus'
export const Wrapper = styled.div``
export const InnerContent = styled.div``
export const InputInner = styled.div`
  background-color: ${color('Gray/gray_BG')};
  border: ${_toCSSUnit('1px')} solid ${color('Gray/gray_BG')};
  ${Wrapper}.${IS_FOCUS} & {
    background-color: ${color('dangol/white_0')};
    border-color: ${color('dangol/Black_0')};
  }
`
export const InputOuter = styled.div``
export const InputField = styled.input`
  background-color: transparent;
  color: ${color('dangol/Black_0')};
  padding: 0 ${_toCSSUnit('14px')};
  height: ${_toCSSUnit('46px')};
  border: none;
  outline: none !important;
  ${typo(TYPO_KEY_NAME['Body3/Regular'])}
`
export const InputRightArea = styled.div``
export const ClearButton = styled.button``
