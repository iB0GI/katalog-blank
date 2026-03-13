import type { ComponentProps } from 'react'

export const TwitterIcon = (props: ComponentProps<'svg'>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    className={props.className ?? 'size-4'}
    aria-hidden
    {...props}
  >
    <title>Twitter</title>
    <rect width="24" height="24" rx="12" fill="currentColor" />
    <path
      d="M5.53171 6L10.5514 12.7321L5.5 18.2041H6.6375L11.0587 13.4119L14.6317 18.2041H18.5L13.1989 11.0943L17.8995 6H16.764L12.6916 10.4126L9.40198 6H5.53171ZM7.20427 6.83878H8.98186L16.8294 17.3633H15.0518L7.20427 6.83878Z"
      fill="white"
    />
  </svg>
)
