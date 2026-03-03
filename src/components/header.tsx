import Link from 'next/link'
import { NavMenu } from '@/components/nav-menu'
import { Button } from '@/components/ui/button'
import { getCategoriesWithServiceCount } from '@/collections/Categories/fetchers'
import { getGroups } from '@/collections/Groups/fetchers'
import { HeaderSearchWrapper } from './header-search-wrapper'

export async function Header({ className, ...props }: React.ComponentProps<'nav'>) {
  const groups = await getGroups()
  const categories = await getCategoriesWithServiceCount()

  if (!groups || groups.length < 3) {
    throw new Error('Grupacije nisu dostupne')
  }

  if (!categories || categories.length === 0) {
    throw new Error('Kategorije nisu dostupne')
  }
  const filteredCategoriesUdruge = categories.filter(
    (category) => category.grupacija_naziv === groups[0].naziv,
  )
  const filteredCategoriesPraUsg = categories.filter(
    (category) => category.grupacija_naziv === groups[1].naziv,
  )
  const filteredCategoriesInZak = categories.filter(
    (category) => category.grupacija_naziv === groups[2].naziv,
  )

  return (
    // <nav className={`sticky top-0 z-50 bg-katalog-white shadow-sm ${className}`} {...props}>
    <nav className={className} {...props}>
      <div className="bg-katalog-white mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-16 lg:py-4">
        <div className="flex items-center justify-between">
          <NavMenu
            categoriesGroupUdruge={filteredCategoriesUdruge}
            categoriesGroupPraUsg={filteredCategoriesPraUsg}
            categoriesGroupInZak={filteredCategoriesInZak}
          />
          <HeaderSearchWrapper />

          <div className="hidden items-center gap-4 lg:flex">
            <Button variant="outline" size="lg" className="paragraph-14 shadow-large font-semibold">
              <Link href="/o-katalogu">O katalogu</Link>
            </Button>
            <Button variant="outline" size="lg" className="paragraph-14 shadow-large font-semibold">
              <Link href="/kontakt">Kontakt</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
