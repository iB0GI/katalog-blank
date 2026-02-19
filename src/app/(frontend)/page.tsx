import React from 'react'
import './globals.css'
import { Search } from 'lucide-react'
import { getCategories } from '@/collections/Categories/fetchers'
import { CategoriesDiv } from '@/components/categories-div'
import { FiltersSelect } from '@/components/filters-select'
import { InputGroup, InputGroupInput, InputGroupAddon } from '@/components/ui/input-group'

export default async function HomePage() {
  const categories = await getCategories()
  const filteredCategoriesUdruge = categories.filter(
    (category) => category.grupacijaNaziv === 'Udruge osoba s invaliditetom u KAŽUP',
  )
  const filteredCategoriesInZak = categories.filter(
    (category) =>
      category.grupacijaNaziv === 'Institucionalna i zakonska prava na temelju invaliditeta',
  )
  const filteredCategoriesPraUsg = categories.filter(
    (category) => category.grupacijaNaziv === 'Prava i usluge u zajednici',
  )

  return (
    <>
      {/* Hero section */}
      <section className="bg-katalog-white w-full h-[550px] flex items-center">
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
              <InputGroup className="max-w-135">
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
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 pt-6">
          <div className="flex flex-col gap-8">
            <h2 className="h2">Pregled kataloga</h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between px-6 py-4 rounded-[40px] bg-katalog-gray">
                <p className="paragraph-18 font-bold">Sve kategorije</p>
                <FiltersSelect />
              </div>
              <CategoriesDiv
                title="Institucionalna i zakonska prava na temelju invaliditeta"
                categories={filteredCategoriesInZak}
                groupColor="bg-katalog-blue"
              />
              <CategoriesDiv
                title="Prava i usluge u zajednici"
                categories={filteredCategoriesPraUsg}
                groupColor="bg-katalog-green"
              />
              <CategoriesDiv
                title="Udruge osoba s invaliditetom u Karlovačkoj županiji"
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
