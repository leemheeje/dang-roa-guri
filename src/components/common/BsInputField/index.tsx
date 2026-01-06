import {
  Wrapper,
  InnerContent,
  InputInner,
  InputOuter,
  InputField,
  InputRightArea,
  ClearButton,
  IS_FOCUS
} from '@/components/common/BsInputField/index.style'
import type {Props} from '@/components/common/BsInputField/index.type'
import clsx from 'clsx'
import {forwardRef, useState} from 'react'

const BsInputField = forwardRef<HTMLDivElement, Props>(({disabled, readonly, maxLength, onChange, ...props}, ref) => {
  const [isFocus, setIsFocus] = useState<boolean>(false)

  function handleClearButton(e: React.MouseEvent<HTMLButtonElement>) {
    if (onChange) {
      const event = {
        ...e,
        target: {value: ''}
      } as unknown as React.ChangeEvent<HTMLInputElement>
      onChange(event)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange?.(e)
  }

  return (
    <Wrapper ref={ref} className={clsx({[IS_FOCUS]: isFocus})}>
      <InnerContent>
        <InputInner>
          <InputField
            {...props}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            disabled={disabled}
            readOnly={readonly}
            maxLength={maxLength}
            value={props.value}
            onChange={handleChange}
          />
          <InputRightArea
            style={{
              display: 'none'
            }}
          >
            {props.value && !disabled && !readonly && (
              <ClearButton type="button" onClick={handleClearButton}></ClearButton>
            )}
          </InputRightArea>
        </InputInner>
      </InnerContent>
      <InputOuter></InputOuter>
    </Wrapper>
  )
})

BsInputField.displayName = 'BsInputField'

export default BsInputField
