import React from 'react'
import Link from 'next/link'
import { extractTextFromLexical } from '@/utils/extract-from-lexical'
import { filterByQuery } from '@/utils/filter-by-query'
import { highlightSearchQuery } from '@/utils/highlight-search-query'
import { extractMatchText } from '@/utils/extract-match-text'
import { ArrowRightIcon } from '@/components/icons/arrow-right'
import { getCategories } from '@/collections/Categories/fetchers'
import { getProvidersBySearch } from '@/collections/Providers/fetchers'
import { getTextsBySearch } from '@/collections/Texts/fetchers'

interface SearchPageParams {
  searchParams: Promise<{
    q?: string
  }>
}
function highlightSearchText(lexicalText: any, query: string) {
  const plainText = extractTextFromLexical(lexicalText)
  const contextText = extractMatchText(plainText, query)
  return highlightSearchQuery(contextText, query)
}

async function getSearchResults(query: string) {
  if (!query || query.length < 2) {
    return { categories: [], providers: [], texts: [] }
  }

  try {
    const allCategories = await getCategories()
    const categories = filterByQuery(allCategories, query, {
      directField: 'naziv',
      textField: 'opis',
    })

    const allProviders = await getProvidersBySearch(query)
    const providers = filterByQuery(allProviders, query, {
      directField: 'institucija',
      textField: 'uvjeti_pruzanja_usluge',
    })

    const allTexts = await getTextsBySearch(query)
    const texts = filterByQuery(allTexts, query, {
      directField: 'naslov',
      textField: 'tekst',
    })
    return {
      categories: categories || [],
      providers: providers || [],
      texts: texts || [],
    }
  } catch (error) {
    console.error('Search error:', error)
    return { categories: [], providers: [], texts: [] }
  }
}

export default async function SearchPage({ searchParams }: SearchPageParams) {
  const { q } = await searchParams
  const query = q || ''
  const results = await getSearchResults(query)

  const totalResults = results.categories.length + results.providers.length + results.texts.length

  return (
    <div className="bg-katalog-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 sm:px-6 [12px]:px-16">
        <div className="mb-8 flex flex-col gap-4">
          <h1 className="h2">
            Rezultati za "<span className="font-bold">{query}</span>"
          </h1>
          <p className="paragraph-18 text-katalog-black/60 font-bold">
            {totalResults} {totalResults === 1 ? 'rezultat:' : 'rezultata:'}
          </p>
        </div>

        {/* Results */}
        {totalResults === 0 ? (
          <div className="py-12 text-center">
            <p className="paragraph-20 text-katalog-black/60">
              Nema rezultata za "{query}". Pokušajte s drugim ključnom riječju.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Categories */}
            {results.categories.length > 0 && (
              <div className="space-y-4">
                <h2 className="paragraph-20 text-katalog-black font-bold">
                  Kategorije ({results.categories.length})
                </h2>
                <div className="space-y-2">
                  {results.categories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/${category.slug}`}
                      className="bg-katalog-gray block rounded-[12px] px-8 py-4.5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="text-katalog-black/60 flex flex-1 flex-col gap-4 font-semibold">
                          <h3 className="paragraph-18">
                            {highlightSearchQuery(category.naziv, query)}
                          </h3>
                          {category.opis && (
                            <p className="paragraph-16 line-clamp-2">
                              {highlightSearchText(category.opis, query)}
                            </p>
                          )}
                        </div>
                        <ArrowRightIcon className="text-katalog-black mt-1 size-4 flex-shrink-0" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {/* Texts */}
            {results.texts.length > 0 && (
              <div className="space-y-4">
                <h2 className="paragraph-20 text-katalog-black font-bold">
                  Prava i usluge ({results.texts.length})
                </h2>
                <div className="space-y-2">
                  {results.texts.map((text) => (
                    <Link
                      key={text.id}
                      href={`/${text.kategorija_slug}/${text.slug}`}
                      className="bg-katalog-gray block rounded-[12px] px-8 py-4.5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="text-katalog-black/60 flex flex-1 flex-col gap-4 font-semibold">
                          <h3 className="paragraph-18">
                            {highlightSearchQuery(text.naslov, query)}
                          </h3>
                          {text.tekst && (
                            <p className="paragraph-16 line-clamp-2">
                              {highlightSearchText(text.tekst, query)}
                            </p>
                          )}
                        </div>
                        <ArrowRightIcon className="text-katalog-black mt-1 size-4 flex-shrink-0" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Providers */}
            {results.providers.length > 0 && (
              <div className="space-y-4">
                <h2 className="paragraph-20 text-katalog-black font-bold">
                  Pružatelji usluga ({results.providers.length})
                </h2>
                <div className="space-y-2">
                  {results.providers.map((provider) => (
                    <Link
                      key={provider.id}
                      href={`/${provider.kategorija_slug}/${provider.tekst_slug}`}
                      className="bg-katalog-gray block rounded-[12px] px-8 py-4.5"
                    >
                      <div className="flex items-start justify-between">
                        <div className="text-katalog-black/60 flex flex-col justify-between gap-4 font-semibold">
                          <h3 className="paragraph-18">
                            {highlightSearchQuery(provider.institucija, query)}
                          </h3>
                          {provider.uvjeti_pruzanja_usluge && (
                            <p className="paragraph-16 line-clamp-2">
                              {highlightSearchText(provider.uvjeti_pruzanja_usluge, query)}
                            </p>
                          )}
                        </div>
                        <ArrowRightIcon className="text-katalog-black mt-1 size-4 flex-shrink-0" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
