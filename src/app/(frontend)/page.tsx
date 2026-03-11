import React from 'react'
import './globals.css'
import { ArrowUpRightIcon } from '@/components/icons/arrow-up-right'
import { filterCategories, getCategoriesWithServiceCount } from '@/collections/Categories/fetchers'
import { getGroups } from '@/collections/Groups/fetchers'
import { CategoriesDiv } from '@/components/categories-div'
import { FiltersSelect } from '@/components/filters-select'
import { SearchGroup } from '@/components/search-group'
import { GROUP_SLUGS } from '@/collections/Groups/constants'
import Link from 'next/link'

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; location?: string }>
}) {
  const { status, location } = await searchParams

  const groups = await getGroups()

  const categories =
    status || location
      ? await filterCategories(status, location)
      : await getCategoriesWithServiceCount()

  if (!groups || !categories) {
    throw new Error('Podaci nisu ispravno učitani. Baza nedostupna.')
  }

  const groupZakoni = groups.find((g) => g.slug === GROUP_SLUGS.ZAKON)
  const groupPrava = groups.find((g) => g.slug === GROUP_SLUGS.PRAVA)
  const groupUdruge = groups.find((g) => g.slug === GROUP_SLUGS.UDRUGE)

  const filteredZakoni = categories.filter((c) => c.grupacija_slug === GROUP_SLUGS.ZAKON)
  const filteredPrava = categories.filter((c) => c.grupacija_slug === GROUP_SLUGS.PRAVA)
  const filteredUdruge = categories.filter((c) => c.grupacija_slug === GROUP_SLUGS.UDRUGE)

  const hasAnyCategories = categories.length > 0

  return (
    <>
      {/* Hero section */}
      <section className="from-katalog-gradient to-katalog-gradient-to flex h-[550px] w-full bg-linear-to-t">
        <div className="mx-auto max-w-[1440px] px-4 pt-12.5 sm:px-6 lg:px-16">
          <div className="mx-auto flex max-w-[762px]">
            <div className="flex flex-col items-center gap-11">
              <div className="flex flex-col gap-6 text-center">
                <h1 className="h1">
                  Katalog prava i usluga za osobe s invaliditetom Karlovačke županije
                </h1>
                <p className="paragraph-20">
                  Pretraži po pravima i uslugama, ili po mjestu prebivališta.
                </p>
              </div>
              <div className="flex w-full flex-col items-center justify-center gap-3">
                <SearchGroup className="max-w-135" inputClassName="max-h-12.5 shadow-small" />
                <div className="text-katalog-black/80 flex flex-row gap-4">
                  npr.
                  <Link
                    href="/search?q=pomoć%20u%20kući"
                    className="flex flex-row items-center gap-2 hover:underline"
                  >
                    <p className="paragraph-16">Pomoć u kući</p>
                    <ArrowUpRightIcon className="mt-1 size-3" />
                  </Link>
                  <Link
                    href="/search?q=osobni%20asistent"
                    className="flex flex-row items-center gap-2 hover:underline"
                  >
                    <p className="paragraph-16">Osobni asistent</p>
                    <ArrowUpRightIcon className="mt-1 size-3" />
                  </Link>
                  <Link
                    href="/search?q=grad%20karlovac"
                    className="flex flex-row items-center gap-2 hover:underline"
                  >
                    <p className="paragraph-16">Grad Karlovac</p>
                    <ArrowUpRightIcon className="mt-1 size-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories section */}
      <section className="bg-katalog-white w-full">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-16">
          <div className="flex flex-col gap-8">
            <h2 className="h2">Pregled kataloga</h2>
            <div className="flex flex-col gap-4">
              <div className="bg-katalog-gray flex items-center justify-between rounded-[40px] px-6 py-2">
                <p className="paragraph-18 font-bold">
                  {status || location ? 'Rezultati filtriranja' : 'Sve kategorije'}
                </p>
                <FiltersSelect />
              </div>

              {hasAnyCategories ? (
                <>
                  {groupZakoni && filteredZakoni.length > 0 && (
                    <CategoriesDiv title={groupZakoni.naziv} categories={filteredZakoni} />
                  )}

                  {groupPrava && filteredPrava.length > 0 && (
                    <CategoriesDiv title={groupPrava.naziv} categories={filteredPrava} />
                  )}

                  {groupUdruge && filteredUdruge.length > 0 && (
                    <CategoriesDiv title={groupUdruge.naziv} categories={filteredUdruge} />
                  )}
                </>
              ) : (
                <div className="bg-katalog-gray rounded-[24px] p-20 text-center">
                  <p className="paragraph-20 text-katalog-black font-medium">
                    Trenutno nema dostupnih kategorija za odabrane kriterije.
                  </p>
                  {(status || location) && (
                    <p className="paragraph-16 text-katalog-black/70 mt-2">
                      Pokušajte promijeniti status osobe ili mjesto prebivališta.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
