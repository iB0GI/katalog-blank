import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import type { CategoryWithServiceCount } from '@/collections/Categories/types'
import { ArrowUpRightIcon } from '@/components/icons/arrow-up-right'
import { GROUP_SLUGS } from '@/collections/Groups/constants'

interface CategoryItemProps {
  category: CategoryWithServiceCount
  groupColor?: string
  groupHoverColor?: string
  onClick?: () => void
}

export function CategoryItem({
  category,
  groupColor,
  groupHoverColor,
  onClick,
}: CategoryItemProps) {
  const isUdruge = category.grupacija_slug === GROUP_SLUGS.UDRUGE

  return (
    <Button
      asChild
      variant="outline"
      className={`group h-full max-h-[90px] w-full rounded-[24px] py-4 shadow-none transition-all duration-300 lg:max-h-[80px] lg:max-w-[436px] ${groupHoverColor} hover:bg-opacity-90 border-none bg-white`}
    >
      <Link href={`/${category.slug}`} onClick={onClick} className="flex items-center gap-4 px-2">
        {category.icon && (
          <div className={`${groupColor ?? 'bg-katalog-gray/20'} shrink-0 rounded-[8px] p-2`}>
            <Image
              src={category.icon.url}
              alt={category.icon.alt || category.naziv || 'Category icon'}
              width={Number(category.icon.width) || 24}
              height={Number(category.icon.height) || 24}
              className="size-8 object-contain"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col items-start gap-1 overflow-hidden">
          <span
            className={`${
              isUdruge ? 'paragraph-14 lg:paragraph-16' : 'paragraph-16 lg:paragraph-18'
            } text-katalog-black line-clamp-2 text-left leading-tight font-bold whitespace-normal`}
          >
            {category.naziv}
          </span>

          {!isUdruge && (
            <div className="text-katalog-black/50 group-hover:text-katalog-black flex w-full items-center justify-between font-semibold transition-colors duration-300">
              <span className="paragraph-12 lg:paragraph-14">
                {category.prava_usluge_count} rezultata
              </span>
              <ArrowUpRightIcon className="size-2 lg:size-3" />
            </div>
          )}
        </div>
      </Link>
    </Button>
  )
}
