'use client'

import { usePathname } from 'next/navigation'
import { SearchGroup } from '@/components/search-group'

export function HeaderSearchWrapper() {
  const pathname = usePathname()

  if (pathname === '/') return null

  return (
    <div className="mx-4 flex-1">
      <SearchGroup className="shadow-large" inputClassName="max-h-11.5" />
    </div>
  )
}
