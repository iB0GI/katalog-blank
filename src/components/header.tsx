import Link from 'next/link'
import { NavMenu } from '@/components/nav-menu'
import { Button } from '@/components/ui/button'
import { getCategoriesWithServiceCount } from '@/collections/Categories/fetchers'
import { getGroups } from '@/collections/Groups/fetchers'
import { HeaderSearchWrapper } from './header-search-wrapper'
import { GROUP_SLUGS } from '@/collections/Groups/constants'
import { MobileNav } from '@/components/nav-mobile'
import { HeaderScrollWrapper } from '@/components/header-scroll-wrapper'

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
    <HeaderScrollWrapper>
      <nav
        aria-label="Zaglavlje"
        className={`bg-katalog-white sticky top-0 z-50 ${className}`}
        {...props}
      >
        <div className="bg-katalog-white mx-auto max-w-[1440px] px-5 py-4 sm:px-6 lg:px-16 lg:py-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button asChild variant="outline" size="lg" className="shadow-large! font-semibold">
                    <Link href="/">Početna</Link>
                  </Button>
                <NavMenu
                  filteredUdruge={filteredUdruge}
                  filteredPrava={filteredPrava}
                  filteredZakoni={filteredZakoni}
                />
              </div>
              <HeaderSearchWrapper className="hidden lg:block" />

              <div className="flex items-center">
                <MobileNav />
              </div>

              <div className="hidden items-center gap-4 lg:flex">
                <Button asChild variant="outline" size="lg" className="shadow-large! font-semibold">
                  <Link href="/o-katalogu">O katalogu</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="shadow-large! font-semibold">
                  <Link href="/kontakt">Kontakt</Link>
                </Button>
              </div>
            </div>
            <HeaderSearchWrapper className="block lg:hidden" />
          </div>
        </div>
      </nav>
    </HeaderScrollWrapper>
  )
}
