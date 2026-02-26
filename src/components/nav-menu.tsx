'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { CategoryItem } from './category-item'
import { KategorijaWithGrupacijaNaziv } from '@/collections/Categories/types'
import Link from 'next/link'
import { BookOpenIcon } from '@/components/icons/book-open'

interface NavMenuProps {
  categoriesGroupUdruge: KategorijaWithGrupacijaNaziv[]
  categoriesGroupPraUsg: KategorijaWithGrupacijaNaziv[]
  categoriesGroupInZak: KategorijaWithGrupacijaNaziv[]
}

export function NavMenu({
  categoriesGroupUdruge,
  categoriesGroupPraUsg,
  categoriesGroupInZak,
}: NavMenuProps) {
  const [open, setOpen] = useState(false)

  const handleCategoryClick = () => {
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="lg" className="paragraph-14 px-8! font-semibold">
          <BookOpenIcon className="size-3.5" />
          Katalog
        </Button>
      </SheetTrigger>
      <SheetContent
        className="bg-katalog-white mt-4 ml-[calc((100vw-1440px)/2+30px)] max-h-screen w-full overflow-y-auto text-black"
        side="left"
      >
        <SheetHeader>
          <Link href="/" onClick={handleCategoryClick}>
            <SheetTitle className="text-left">Katalog - početna</SheetTitle>
          </Link>
        </SheetHeader>
        <div className="space-y-2">
          {categoriesGroupInZak.map((category) => (
            <CategoryItem
              key={category.id}
              category={category}
              groupColor="bg-katalog-blue"
              onClick={handleCategoryClick}
            />
          ))}
          {categoriesGroupPraUsg.map((category) => (
            <CategoryItem
              key={category.id}
              category={category}
              groupColor="bg-katalog-green"
              onClick={handleCategoryClick}
            />
          ))}
          {categoriesGroupUdruge.map((category) => (
            <CategoryItem
              key={category.id}
              category={category}
              groupColor="bg-katalog-orange"
              onClick={handleCategoryClick}
            />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
