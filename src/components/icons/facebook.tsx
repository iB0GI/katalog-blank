import type { ComponentProps } from 'react'

export const FacebookIcon = (props: ComponentProps<'svg'>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    className={props.className ?? 'size-4'}
    aria-hidden
    {...props}
  >
    <title>Facebook</title>
    <rect width="24" height="24" rx="12" fill="currentColor" />
    <path
      d="M14.6068 12.6639L14.9178 10.6163H12.9726V9.28815C12.9726 8.72784 13.2438 8.18136 14.1151 8.18136H15V6.43815C15 6.43815 14.1973 6.2998 13.4301 6.2998C11.8274 6.2998 10.7808 7.2807 10.7808 9.05573V10.6163H9V12.6639H10.7808V17.614C11.1384 17.6708 11.5041 17.6998 11.8767 17.6998C12.2493 17.6998 12.6151 17.6708 12.9726 17.614V12.6639H14.6068Z"
      fill="white"
    />
  </svg>
)
