import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import type { KategorijaWithServiceCount } from '@/collections/Categories/types'
import { ArrowUpRightIcon } from '@/components/icons/arrow-up-right'

const GROUP = 'Udruge osoba s invaliditetom u Karlovačkoj županiji'

interface CategoryItemProps {
  category: KategorijaWithServiceCount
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
  return (
    <Button
      asChild
      variant="outline"
      className={`h-fit w-full max-w-[436px] rounded-[24px] py-4 shadow-none transition-all duration-300 ${groupHoverColor}`}
    >
      <Link href={`/${category.slug}`} onClick={onClick} className="flex items-center gap-4">
        {category.icon && (
          <div className={`${groupColor ?? 'bg-katalog-gray/20'} rounded-md p-2`}>
            <Image
              src={category.icon.url}
              alt={category.icon.alt || category.naziv || 'Category icon'}
              width={Number(category.icon.width) || 24}
              height={Number(category.icon.height) || 24}
              className="size-6 object-contain"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col items-start">
          <span
            className={`${
              category.grupacija_naziv === GROUP ? 'paragraph-16' : 'paragraph-18'
            } wrap-break-words font-bold whitespace-normal`}
          >
            {category.naziv}
          </span>
          {category.grupacija_naziv !== GROUP && (
            <div className="text-katalog-black/50 flex w-full items-center justify-between font-semibold">
              <span className="paragraph-14">{category.prava_usluge_count} rezultata</span>
              <ArrowUpRightIcon className="size-3" />
            </div>
          )}
        </div>
      </Link>
    </Button>
  )
}
