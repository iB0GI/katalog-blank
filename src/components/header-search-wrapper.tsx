'use client'

import { usePathname } from 'next/navigation'
import { SearchGroup } from '@/components/search-group'

export function HeaderSearchWrapper({ className, ...props }: React.ComponentProps<'div'>) {
  const pathname = usePathname()

  if (pathname === '/') return null

  return (
    <div
      role="search"
      aria-label="Pretraživanje kataloga"
      className={`flex-1 lg:mx-4 ${className}`}
      {...props}
    >
      <SearchGroup className="shadow-large!" inputClassName="max-h-9 sm:max-h-11.5" variant="header" />
    </div>
  )
}
