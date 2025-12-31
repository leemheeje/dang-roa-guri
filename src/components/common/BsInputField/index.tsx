import {Wrapper, WrapperChi} from '@/components/common/BsInputField/index.style'
import type {Props} from '@/components/common/BsInputField/index.type'

const BsInputField = ({label = 'asdf'}: Props) => {
  return (
    <Wrapper>
      BsInputField
      <WrapperChi>test-chil{label}</WrapperChi>
    </Wrapper>
  )
}

BsInputField.displayName = 'BsInputField'

export default BsInputField
