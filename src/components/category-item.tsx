import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import type { KategorijaWithGrupacijaNaziv } from '@/collections/Categories/types'
import { mediaIsObject } from '@/utils/media-is-object'
import { ArrowUpRightIcon } from '@/components/icons/arrow-up-right'

const GROUP = 'Udruge osoba s invaliditetom u Karlovačkoj županiji'

interface CategoryItemProps {
  category: KategorijaWithGrupacijaNaziv
  groupColor?: string
  onClick?: () => void
}

export function CategoryItem({ category, groupColor, onClick }: CategoryItemProps) {
  const icon = mediaIsObject(category.icon) ? category.icon : null

  return (
    <Button
      asChild
      variant="outline"
      className="h-fit w-full max-w-[436px] rounded-[24px] py-4 shadow-none"
    >
      <Link href={`/${category.slug}`} onClick={onClick} className="flex items-center gap-4">
        {icon && (
          <div className={`${groupColor ?? ''} rounded-md p-2`}>
            <Image
              src={icon.url || '/placeholder-icon.png'}
              alt={icon.alt || category.naziv}
              width={icon.width || 24}
              height={icon.height || 24}
              className="size-6"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col items-start">
          <span
            className={`${
              category.grupacijaNaziv === GROUP ? 'paragraph-16' : 'paragraph-18'
            } wrap-break-words font-bold whitespace-normal`}
          >
            {category.naziv}
          </span>
          {category.grupacijaNaziv !== GROUP && (
            <div className="text-katalog-black/50 flex w-full items-center justify-between">
              <span className="paragraph-14">3 rezultata</span>
              <ArrowUpRightIcon className="size-3" />
            </div>
          )}
        </div>
      </Link>
    </Button>
  )
}
