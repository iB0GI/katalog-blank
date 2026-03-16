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
import { FilterIcon } from '@/components/icons/filter'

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
      <section
        aria-label="Početna – katalog prava i usluga"
        className="from-katalog-gradient to-katalog-gradient-to relative flex h-[550px] w-full bg-linear-to-t bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to top, var(--tw-gradient-from), var(--tw-gradient-to)), url('/background.png')`,
        }}
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-16 sm:px-6 lg:px-16 lg:pt-12.5">
          <div className="mx-auto flex max-w-[762px]">
            <div className="flex flex-col items-center gap-11">
              <div className="flex flex-col gap-6 text-center">
                <h1 className="h2 lg:h1">
                  Katalog prava i usluga za osobe s invaliditetom Karlovačke županije
                </h1>
                <p className="paragraph-16 lg:paragraph-20">
                  Pretraži po pravima i uslugama, ili po mjestu prebivališta.
                </p>
              </div>

              <div className="flex w-full flex-col items-center justify-center gap-3">
                <SearchGroup
                  className="max-w-135"
                  inputClassName="max-h-12.5 shadow-small"
                  placeholder="Pretraži katalog"
                />

                <div className="text-katalog-black/80 paragraph-14 lg:paragraph-16 flex flex-row gap-2 lg:gap-4">
                  npr.
                  <Link
                    href="/search?q=pomoć%20u%20kući"
                    className="flex flex-row items-center gap-2 hover:underline"
                    aria-label="Pretraži: Pomoć u kući"
                  >
                    <span>Pomoć u kući</span>
                    <ArrowUpRightIcon className="mt-1 size-2.5 lg:size-3" aria-hidden />
                  </Link>
                  <Link
                    href="/search?q=osobni%20asistent"
                    className="flex flex-row items-center gap-2 hover:underline"
                    aria-label="Pretraži: Osobni asistent"
                  >
                    <span>Osobni asistent</span>
                    <ArrowUpRightIcon className="mt-1 size-2.5 lg:size-3" aria-hidden />
                  </Link>
                  <Link
                    href="/search?q=grad%20karlovac"
                    className="hidden flex-row items-center gap-2 hover:underline lg:flex"
                    aria-label="Pretraži: Grad Karlovac"
                  >
                    <span>Grad Karlovac</span>
                    <ArrowUpRightIcon className="mt-1 size-2.5 lg:size-3" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories section */}
      <section aria-labelledby="pregled-kataloga-heading" className="bg-katalog-white w-full">
        <div className="mx-auto max-w-[1440px] pt-12 pb-0 sm:px-6 lg:px-16 lg:py-16">
          <div className="flex flex-col gap-6 lg:gap-8">
            <h2 id="pregled-kataloga-heading" className="h3 lg:h2 ml-5 sm:ml-0">
              Pregled kataloga
            </h2>
            <div className="flex flex-col gap-4">
              <div className="px-4 sm:px-0">
                <div className="bg-katalog-gray hidden flex-col items-center rounded-[40px] px-6 py-2 lg:flex lg:flex-row lg:justify-between">
                  <p className="paragraph-18 hidden font-bold lg:block">
                    {status || location ? 'Rezultati filtriranja' : 'Sve kategorije'}
                  </p>
                  <div className="flex flex-row items-center gap-4">
                    <p className="paragraph-16 lg:paragraph-18 text-katalog-black/60 ml-1 font-bold lg:ml-0">
                      Filtriraj po:
                    </p>
                    <FiltersSelect />
                  </div>
                </div>
                <div className="block lg:hidden">
                  <div className="flex flex-col gap-4">
                    <p className="paragraph-16 lg:paragraph-18 text-katalog-black/60 ml-1 font-bold">
                      Filtriraj po:
                    </p>
                    <FiltersSelect />
                  </div>
                </div>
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
                <div
                  className="bg-katalog-gray rounded-[24px] p-20 text-center"
                  role="status"
                  aria-label="Nema dostupnih kategorija"
                >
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
