import React from 'react'
import { extractTextFromLexical } from '@/utils/extract-from-lexical'
import { filterByQuery } from '@/utils/filter-by-query'
import { highlightSearchQuery } from '@/utils/highlight-search-query'
import { extractMatchText } from '@/utils/extract-match-text'
import { SearchPageItem } from '@/components/search-page-item'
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
              Nema rezultata za "{query}". Pokušajte s drugom ključnom riječju.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <SearchPageItem
              title="Kategorije"
              items={results.categories}
              titleField="naziv"
              descriptionField="opis"
              query={query}
              getHref={(item) => `/${item.slug}`}
              renderDescription={(opis, q) => highlightSearchText(opis, q)}
            />

            <SearchPageItem
              title="Prava i usluge"
              items={results.texts}
              titleField="naslov"
              descriptionField="tekst"
              query={query}
              getHref={(item) => `/${item.kategorija_slug}/${item.slug}`}
              renderDescription={(tekst, q) => highlightSearchText(tekst, q)}
            />

            <SearchPageItem
              title="Pružatelji usluga"
              items={results.providers}
              titleField="institucija"
              descriptionField="uvjeti_pruzanja_usluge"
              query={query}
              getHref={(item) => `/${item.kategorija_slug}/${item.tekst_slug}`}
              renderDescription={(uvjeti, q) => highlightSearchText(uvjeti, q)}
            />
          </div>
        )}
      </div>
    </div>
  )
}
