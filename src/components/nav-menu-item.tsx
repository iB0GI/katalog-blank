import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import type { CategoryWithServiceCount } from '@/collections/Categories/types'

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
      className={`group h-fit w-full max-w-[436px] rounded-[8px] p-2! shadow-none transition-all duration-300 ${groupHoverColor} hover:bg-opacity-90 border-none bg-white`}
    >
      <Link href={`/${category.slug}`} onClick={onClick} className="flex items-center gap-2">
        {category.icon && (
          <div className={`${groupColor ?? 'bg-katalog-gray/20'} shrink-0 rounded-[4px] p-1`}>
            <Image
              src={category.icon.url}
              alt={category.icon.alt || category.naziv || 'Category icon'}
              width={Number(category.icon.width) || 14}
              height={Number(category.icon.height) || 14}
              className="size-3.5 object-contain"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col items-start gap-1 overflow-hidden">
          <span className="paragraph-14 text-katalog-black line-clamp-2 text-left font-bold whitespace-normal">
            {category.naziv}
          </span>
        </div>
      </Link>
    </Button>
  )
}
