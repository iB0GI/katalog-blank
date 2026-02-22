import React from 'react'
import './globals.css'
import { Search } from 'lucide-react'
import { getCategories } from '@/collections/Categories/fetchers'
import { getGroups } from '@/collections/Groups/fetchers'
import { CategoriesDiv } from '@/components/categories-div'
import { FiltersSelect } from '@/components/filters-select'
import { InputGroup, InputGroupInput, InputGroupAddon } from '@/components/ui/input-group'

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
      <section className="bg-linear-to-t from-katalog-gradient to-katalog-gradient-to w-full h-[550px] flex items-center ">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 pt-6">
          <div className="max-w-[762px] mx-auto flex">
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
              <InputGroup className="max-w-135 bg-katalog-white">
                <InputGroupInput placeholder="Pretraži katalog" />
                <InputGroupAddon align="inline-end">
                  <Search className="h-4 w-4" />
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>
        </div>
      </section>
      {/* Categories section */}
      <section className="bg-katalog-white w-full">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 pt-16">
          <div className="flex flex-col gap-8">
            <h2 className="h2">Pregled kataloga</h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between px-6 py-4 rounded-[40px] bg-katalog-gray">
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
