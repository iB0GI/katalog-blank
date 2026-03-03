import React from 'react'
import './globals.css'
import { ArrowUpRightIcon } from '@/components/icons/arrow-up-right'
import { getCategoriesWithServiceCount } from '@/collections/Categories/fetchers'
import { getGroups } from '@/collections/Groups/fetchers'
import { CategoriesDiv } from '@/components/categories-div'
import { FiltersSelect } from '@/components/filters-select'
import { SearchGroup } from '@/components/search-group'
import Link from 'next/link'
export default async function HomePage() {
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
        <div className="mx-auto max-w-[1440px] px-4 pt-16 sm:px-6 lg:px-16">
          <div className="flex flex-col gap-8">
            <h2 className="h2">Pregled kataloga</h2>
            <div className="flex flex-col gap-4">
              <div className="bg-katalog-gray flex items-center justify-between rounded-[40px] px-6 py-4">
                <p className="paragraph-18 font-bold">Sve kategorije</p>
                <FiltersSelect />
              </div>
              <CategoriesDiv
                title={groups[2].naziv}
                categories={filteredCategoriesInZak}
                groupColor="bg-katalog-blue"
                groupHoverColor="hover:!bg-katalog-blue-hover"
              />
              <CategoriesDiv
                title={groups[1].naziv}
                categories={filteredCategoriesPraUsg}
                groupColor="bg-katalog-green"
                groupHoverColor="hover:!bg-katalog-green-hover"
              />
              <CategoriesDiv
                title={groups[0].naziv}
                categories={filteredCategoriesUdruge}
                groupColor="bg-katalog-orange"
                groupHoverColor="hover:!bg-katalog-orange-hover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
