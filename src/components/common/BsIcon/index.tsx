import {Wrapper} from '@/components/common/BsIcon/index.style'
import type {Props} from '@/components/common/BsIcon/index.type'
import {forwardRef} from 'react'

const ArrowLeft = forwardRef<HTMLSpanElement, Props>(({color = '#111111', width, height}, ref) => {
  return (
    <Wrapper ref={ref} style={{width, height}}>
      <svg height="44" viewBox="0 0 38 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.5 14L10.5 22L18.5 30" stroke={color} strokeWidth="1.7" strokeLinecap="square" />
      </svg>
    </Wrapper>
  )
})
const My = forwardRef<HTMLSpanElement, Props>(({color = '#111111', width, height}, ref) => {
  return (
    <Wrapper ref={ref} style={{width, height}}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="13" r="6.08" stroke={color} strokeWidth="3.84" />
        <path
          d="M24 24.9199C32.8807 24.9199 40.0801 32.1193 40.0801 41V41.0801H7.91992V41C7.91992 32.1193 15.1193 24.9199 24 24.9199Z"
          stroke={color}
          strokeWidth="3.84"
        />
      </svg>
    </Wrapper>
  )
})
const P = forwardRef<HTMLSpanElement, Props>(({width, height}, ref) => {
  return (
    <Wrapper ref={ref} style={{width, height}}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="23.9999" cy="24" r="21.6" fill="#FF2233" />
        <path
          d="M17.9446 33.9428V14.3033H25.6355C27.0931 14.3033 28.3525 14.5846 29.4138 15.1472C30.475 15.7098 31.2806 16.4897 31.8304 17.4871C32.3866 18.4844 32.6647 19.6351 32.6647 20.9393C32.6647 22.2435 32.3834 23.3942 31.8208 24.3916C31.2646 25.3889 30.4495 26.1656 29.3754 26.7218C28.3014 27.2716 27.026 27.5465 25.5492 27.5465H20.6105V24.2573H24.8875C25.6738 24.2573 26.3355 24.1199 26.8725 23.8449C27.4096 23.57 27.8091 23.1833 28.0712 22.6846C28.3397 22.186 28.474 21.6042 28.474 20.9393C28.474 20.2744 28.3397 19.6959 28.0712 19.2036C27.8091 18.7113 27.4096 18.3309 26.8725 18.0624C26.3355 17.7875 25.6706 17.6501 24.8779 17.6501H22.0202V33.9428H17.9446Z"
          fill="white"
        />
      </svg>
    </Wrapper>
  )
})
const S = forwardRef<HTMLSpanElement, Props>(({width, height}, ref) => {
  return (
    <Wrapper ref={ref} style={{width, height}}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6.85718" y="29.1429" width="34.2857" height="17.1429" fill="#227AFF" />
        <path
          d="M16.209 15.1215C14.9418 10.0529 18.7754 5.1429 24.0001 5.1429C29.2247 5.14289 33.0583 10.0529 31.7911 15.1215L27.4286 32.5715H20.5715L16.209 15.1215Z"
          fill="#227AFF"
        />
        <rect x="10.2856" y="39.4286" width="27.4286" height="3.42857" fill="#F4F6FA" />
      </svg>
    </Wrapper>
  )
})
const T = forwardRef<HTMLSpanElement, Props>(({width, height}, ref) => {
  return (
    <Wrapper ref={ref} style={{width, height}}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0 18.1329C2.94546 18.1329 5.33301 20.5214 5.33301 23.4669C5.33281 26.3201 3.09222 28.6502 0.274414 28.793L0 28.7999V42.1329H48V28.7999C45.0546 28.7999 42.6672 26.4122 42.667 23.4669C42.667 20.5213 45.0545 18.1329 48 18.1329V4.79987H0V18.1329Z"
          fill="#A44EFF"
        />
        <g clipPath="url(#clip0_294_5393)">
          <path
            d="M17.7628 18.9925C19.4728 18.9925 20.8591 17.6062 20.8591 15.8962C20.8591 14.1862 19.4728 12.7999 17.7628 12.7999C16.0528 12.7999 14.6665 14.1862 14.6665 15.8962C14.6665 17.6062 16.0528 18.9925 17.7628 18.9925Z"
            fill="white"
          />
          <path
            d="M30.0858 34.0404C31.7958 34.0404 33.1821 32.6541 33.1821 30.9441C33.1821 29.2341 31.7958 27.8478 30.0858 27.8478C28.3758 27.8478 26.9895 29.2341 26.9895 30.9441C26.9895 32.6541 28.3758 34.0404 30.0858 34.0404Z"
            fill="white"
          />
          <path
            d="M31.2011 14.5028L16.5867 32.5851"
            stroke="white"
            strokeWidth="2.66667"
            strokeMiterlimit="10"
            strokeLinecap="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_294_5393">
            <rect width="18.5157" height="21.3333" fill="white" transform="translate(14.6665 12.7999)" />
          </clipPath>
        </defs>
      </svg>
    </Wrapper>
  )
})

const BsIcon = Object.assign({
  ArrowLeft,
  My,
  S,
  T,
  P
})
BsIcon.displayName = 'BsIcon'
export default BsIcon
