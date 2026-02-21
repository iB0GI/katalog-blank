import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { KategorijaWithGrupacijaNaziv } from '@/collections/Categories/types'
import { Media } from '@/payload-types'

const GROUP = 'Udruge osoba s invaliditetom u Karlovačkoj županiji'

interface CategoryItemProps {
  category: KategorijaWithGrupacijaNaziv
  groupColor?: string
}

function mediaIsObject(media: number | Media | null | undefined): media is Media {
  return typeof media !== 'number' && media !== null && media !== undefined
}

export function CategoryItem({ category, groupColor }: CategoryItemProps) {
  // only render if icon is an object (not a number)
  const icon = mediaIsObject(category.icon) ? category.icon : null

  return (
    <Button asChild variant="outline" className="py-4 max-w-[436px] h-fit rounded-[24px]">
      <Link href={`/${category.slug}`}>
        {icon && (
          <div className={`p-2 ${groupColor} rounded-md`}>
            <Image
              src={icon.url || '/placeholder-icon.png'}
              alt={icon.alt || category.naziv}
              width={icon.width || 24}
              height={icon.height || 24}
              className="w-6 h-6"
            />
          </div>
        )}
        <div className="flex flex-col items-start flex-1">
          <span
            className={`${category.grupacijaNaziv == GROUP ? 'paragraph-16' : 'paragraph-18'} font-bold whitespace-normal wrap-break-words`}
          >
            {category.naziv}
          </span>
          {!(category.grupacijaNaziv == GROUP) && (
            <div className="flex w-full justify-between items-center text-muted-foreground">
              <span className="text-sm">3 rezultata</span>
              <ArrowUpRight className="h-4 w-4" />
            </div>
          )}
        </div>
      </Link>
    </Button>
  )
}
