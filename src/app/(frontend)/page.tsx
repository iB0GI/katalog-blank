import React from 'react'
import './globals.css'
import { SearchIcon } from '@/components/icons/search'
import { ArrowUpRightIcon } from '@/components/icons/arrow-up-right'
import { getCategories } from '@/collections/Categories/fetchers'
import { getGroups } from '@/collections/Groups/fetchers'
import { CategoriesDiv } from '@/components/categories-div'
import { FiltersSelect } from '@/components/filters-select'
import { InputGroup, InputGroupInput, InputGroupButton } from '@/components/ui/input-group'
import Link from 'next/link'
export default async function HomePage() {
  const groups = await getGroups()
  const categories = await getCategories()

  if (!groups || groups.length < 3) {
    throw new Error('Grupacije nisu dostupne')
  }

  if (!categories || categories.length === 0) {
    throw new Error('Kategorije nisu dostupne')
  }
  const filteredCategoriesUdruge = categories.filter(
    (category) => category.grupacijaNaziv === groups[0].naziv,
  )
  const filteredCategoriesPraUsg = categories.filter(
    (category) => category.grupacijaNaziv === groups[1].naziv,
  )
  const filteredCategoriesInZak = categories.filter(
    (category) => category.grupacijaNaziv === groups[2].naziv,
  )

  return (
    <>
      {/* Hero section */}
      <section className="from-katalog-gradient to-katalog-gradient-to flex h-[550px] w-full items-center bg-linear-to-t">
        <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-16">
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
              {/* TODO: Add search */}
              <div className="flex w-full flex-col items-center justify-center gap-3">
                <InputGroup className="bg-katalog-white max-w-135 px-5 py-4">
                  <InputGroupInput
                    placeholder="Pretraži katalog"
                    className="paragraph-16! text-katalog-black! placeholder:text-katalog-black! h-full! font-semibold!"
                  />
                  <InputGroupButton variant="ghost" className="p-0 pr-3!">
                    <SearchIcon className="size-4" />
                  </InputGroupButton>
                </InputGroup>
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
              />
              <CategoriesDiv
                title={groups[1].naziv}
                categories={filteredCategoriesPraUsg}
                groupColor="bg-katalog-green"
              />
              <CategoriesDiv
                title={groups[0].naziv}
                categories={filteredCategoriesUdruge}
                groupColor="bg-katalog-orange"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
