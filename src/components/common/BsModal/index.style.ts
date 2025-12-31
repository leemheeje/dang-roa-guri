import styled from 'styled-components'
import {typo, _toCSSUnit, color} from '@/styles'
import {KEY_NAME as COLOR_KEY_NAME} from '@/styles/foundation/color'
import {KEY_NAME as TYPO_KEY_NAME} from '@/styles/foundation/typo'

export const Wrapper = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  height: 100%;
  width: 100vw;
`
export const Dim = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  height: 100vh;
  width: 100vw;
  background: rgba(0, 0, 0, 0.6);
`
export const InnerContent = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  max-height: calc(100% - ${_toCSSUnit('46px')});
  overflow: hidden;
  padding: ${_toCSSUnit('46px')} ${_toCSSUnit('20px')} ${_toCSSUnit('10px')};
  border-top-left-radius: ${_toCSSUnit('20px')};
  border-top-right-radius: ${_toCSSUnit('20px')};
  background: ${color(COLOR_KEY_NAME['dangol/white_0'])};
`
export const HeaderArea = styled.div`
  flex-shrink: 0;
  ${typo(TYPO_KEY_NAME['H2/Bold'])}
`
export const BodyArea = styled.div`
  ${typo(TYPO_KEY_NAME['Body3/Regular'])};
  flex: 1;
  overflow: hidden;
  overflow-y: auto;
`
export const FooterArea = styled.div`
  flex-shrink: 0;
`
