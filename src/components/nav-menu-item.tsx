import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { CategoryWithServiceCount } from '@/collections/Categories/types'
import { CategoryIcon } from '@/components/ui/category-icon'

interface CategoryItemProps {
  category: CategoryWithServiceCount
  groupColor?: string
  groupHoverColor?: string
  onClick?: () => void
}

export function NavMenuItem({ category, groupColor, groupHoverColor, onClick }: CategoryItemProps) {
  return (
    <Button
      asChild
      variant="outline"
      className={`group h-fit w-full max-w-[436px] rounded-[8px] p-2! shadow-none! border-none! transition-all duration-300 ${groupHoverColor} hover:bg-opacity-90 border-none bg-white`}
    >
      <Link href={`/${category.slug}`} onClick={onClick} className="flex items-center gap-2">
        <CategoryIcon icon={category.icon} groupColor={groupColor} variant="sm" />

        <div className="flex flex-1 flex-col items-start gap-1 overflow-hidden">
          <span className="paragraph-14 text-katalog-black line-clamp-2 text-left font-bold whitespace-normal">
            {category.naziv}
          </span>
        </div>
      </Link>
    </Button>
  )
}
