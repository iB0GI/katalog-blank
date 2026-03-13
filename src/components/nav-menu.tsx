'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { NavMenuItem } from '@/components/nav-menu-item'
import { CategoryWithServiceCount } from '@/collections/Categories/types'
import Link from 'next/link'
import { BookOpenIcon } from '@/components/icons/book-open'
import { getGroupColors } from '@/utils/group-colors'
import { GROUP_SLUGS } from '@/collections/Groups/constants'
import { XIcon } from '@/components/icons/x'
import { MenuIcon } from '@/components/icons/menu'
import { cn } from '@/lib/utils'

interface NavMenuProps {
  filteredUdruge: CategoryWithServiceCount[]
  filteredPrava: CategoryWithServiceCount[]
  filteredZakoni: CategoryWithServiceCount[]
}

export function NavMenu({ filteredUdruge, filteredPrava, filteredZakoni }: NavMenuProps) {
  const [open, setOpen] = useState(false)

  const handleCategoryClick = () => {
    setOpen(false)
  }

  const zakoniColors = getGroupColors(GROUP_SLUGS.ZAKON)
  const pravaColors = getGroupColors(GROUP_SLUGS.PRAVA)
  const udrugeColors = getGroupColors(GROUP_SLUGS.UDRUGE)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="lg"
          className="cursor-pointer font-semibold"
          aria-label="Otvori izbornik kataloga"
        >
          <BookOpenIcon className="size-3.5" aria-hidden />
          Katalog
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className={cn(
          'bg-katalog-white text-katalog-black mt-4 overflow-y-auto rounded-[16px] pb-2 [&>button]:hidden',
          'shadow-large! max-h-fit gap-2',
          'w-[calc(100vw-32px)] sm:w-[400px]',
          'ml-4',
          'lg:ml-[60px]',
          'xl:ml-[calc((100vw-1440px)/2+50px)]',
        )}
      >
        <SheetHeader className="flex flex-row items-center justify-between px-8">
          <div className="flex items-center gap-2">
            <SheetClose aria-label="Zatvori izbornik">
              <MenuIcon className="size-3.5 cursor-pointer" />
            </SheetClose>
            <Link href="/" onClick={handleCategoryClick}>
              <SheetTitle className="paragraph-14 font-semibold hover:underline">
                Katalog - početna
              </SheetTitle>
            </Link>
          </div>
          <SheetClose aria-label="Zatvori izbornik">
            <XIcon className="size-3.5 cursor-pointer" />
          </SheetClose>
        </SheetHeader>

        <div className="px-2 pb-4">
          <Accordion
            defaultValue={['zakoni', 'prava']}
            type="multiple"
            className="w-full border-none"
          >
            <AccordionItem value="zakoni" className="border-none">
              <AccordionTrigger
                className={`paragraph-14 mb-2 cursor-pointer rounded-[8px] px-4 py-2 font-bold hover:no-underline ${zakoniColors.light}`}
              >
                Institucionalna i zakonska prava
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-2">
                {filteredZakoni?.map((category) => (
                  <NavMenuItem
                    key={category.id}
                    category={category}
                    groupColor={zakoniColors.bg}
                    groupHoverColor={zakoniColors.hover}
                    onClick={handleCategoryClick}
                  />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="prava" className="border-none">
              <AccordionTrigger
                className={`paragraph-14 mb-2 cursor-pointer rounded-[8px] px-4 py-2 font-bold hover:no-underline ${pravaColors.light}`}
              >
                Prava i usluge u zajednici
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-2">
                {filteredPrava?.map((category) => (
                  <NavMenuItem
                    key={category.id}
                    category={category}
                    groupColor={pravaColors.bg}
                    groupHoverColor={pravaColors.hover}
                    onClick={handleCategoryClick}
                  />
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="udruge" className="border-none">
              <AccordionTrigger
                className={`paragraph-14 mb-2 cursor-pointer rounded-[8px] px-4 py-2 font-bold hover:no-underline ${udrugeColors.light}`}
              >
                Udruge osoba s invaliditetom
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-2">
                {filteredUdruge?.map((category) => (
                  <NavMenuItem
                    key={category.id}
                    category={category}
                    groupColor={udrugeColors.bg}
                    groupHoverColor={udrugeColors.hover}
                    onClick={handleCategoryClick}
                  />
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </SheetContent>
    </Sheet>
  )
}
