import Link from 'next/link'
import { NavMenu } from '@/components/nav-menu'
import { Button } from '@/components/ui/button'
import { getCategoriesWithServiceCount } from '@/collections/Categories/fetchers'
import { getGroups } from '@/collections/Groups/fetchers'
import { HeaderSearchWrapper } from './header-search-wrapper'
import { GROUP_SLUGS } from '@/collections/Groups/constants'

export async function Header({ className, ...props }: React.ComponentProps<'nav'>) {
  const groups = await getGroups()
  const categories = await getCategoriesWithServiceCount()

  if (!groups || !categories) {
    throw new Error('Podaci nisu ispravno učitani. Baza nedostupna.')
  }

  const filteredZakoni = categories.filter((c) => c.grupacija_slug === GROUP_SLUGS.ZAKON)
  const filteredPrava = categories.filter((c) => c.grupacija_slug === GROUP_SLUGS.PRAVA)
  const filteredUdruge = categories.filter((c) => c.grupacija_slug === GROUP_SLUGS.UDRUGE)

  return (
    // <nav className={`sticky top-0 z-50 bg-katalog-white shadow-sm ${className}`} {...props}>
    <nav className={className} {...props}>
      <div className="bg-katalog-white mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-16 lg:py-4">
        <div className="flex items-center justify-between">
          <NavMenu
            filteredUdruge={filteredUdruge}
            filteredPrava={filteredPrava}
            filteredZakoni={filteredZakoni}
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
