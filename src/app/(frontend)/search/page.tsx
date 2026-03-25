import React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationLink,
} from '@/components/ui/pagination'
import { extractTextFromLexical } from '@/utils/extract-from-lexical'
import { filterByQuery } from '@/utils/filter-by-query'
import { highlightSearchQuery } from '@/utils/highlight-search-query'
import { extractMatchText } from '@/utils/extract-match-text'
import { SearchPageItem } from '@/components/search-page-item'
import { getCategories } from '@/collections/Categories/fetchers'
import { getProvidersBySearch } from '@/collections/Providers/fetchers'
import { getTextsBySearch } from '@/collections/Texts/fetchers'
import type { ProviderSearchResult } from '@/collections/Providers/types'
import type { TekstSearchResult } from '@/collections/Texts/types'
import type { Kategorija } from '@/payload-types'
import { ITEMS_PER_PAGE } from '@/lib/constants'
import z from 'zod'
import type { Metadata } from 'next'

type SearchResultsPayload = {
  categories: Kategorija[]
  providers: ProviderSearchResult[]
  texts: TekstSearchResult[]
  totalMatches: number
  providersTotal: number
  textsTotal: number
}

const searchParamsSchema = z.object({
  q: z.string().trim().min(2).catch(''),
  page: z.coerce.number().min(1).default(1),
})

interface SearchPageParams {
  searchParams: Promise<{
    q?: string
    page?: string
  }>
}

export async function generateMetadata({ searchParams }: SearchPageParams): Promise<Metadata> {
  const { q } = await searchParams
  const query = (q || '').trim()

  const title = query ? `Pretraga: ${query}` : 'Pretraga'
  const description = query
    ? `Rezultati pretrage za "${query}" u Katalogu prava i usluga.`
    : 'Pretražite Katalog prava i usluga.'

  return {
    title,
    description,
    alternates: { canonical: '/search' },
    robots: { index: false, follow: true },
    openGraph: { title, description, url: '/search' },
    twitter: { title, description },
  }
}

function highlightSearchText(lexicalText: unknown, query: string) {
  const plainText = extractTextFromLexical(lexicalText)
  const contextText = extractMatchText(plainText, query)
  return highlightSearchQuery(contextText, query)
}

const emptySearchResults: SearchResultsPayload = {
  categories: [],
  providers: [],
  texts: [],
  totalMatches: 0,
  providersTotal: 0,
  textsTotal: 0,
}

async function getSearchResults(query: string, page: number): Promise<SearchResultsPayload> {
  if (!query || query.length < 2) {
    return emptySearchResults
  }

  try {
    const [allCategories, allProviders, allTexts] = await Promise.all([
      getCategories(),
      getProvidersBySearch(query, ITEMS_PER_PAGE, page),
      getTextsBySearch(query, ITEMS_PER_PAGE, page),
    ])

    const categories = filterByQuery(allCategories, query, {
      directField: 'naziv',
      textField: 'opis',
    })

    const providersTotal = allProviders.total
    const textsTotal = allTexts.total
    const totalMatches = categories.length + providersTotal + textsTotal

    return {
      categories,
      providers: allProviders.items || [],
      texts: allTexts.items || [],
      totalMatches,
      providersTotal,
      textsTotal,
    }
  } catch (error) {
    console.error('Search error:', error)
    return emptySearchResults
  }
}

export default async function SearchPage({ searchParams }: SearchPageParams) {
  const rawParams = await searchParams
  const validated = searchParamsSchema.safeParse(rawParams)

  const query = validated.success ? validated.data.q : ''
  const currentPage = validated.success ? validated.data.page : 1

  const results = await getSearchResults(query, currentPage)

  const totalPages = Math.max(
    1,
    Math.ceil(results.providersTotal / ITEMS_PER_PAGE),
    Math.ceil(results.textsTotal / ITEMS_PER_PAGE),
  )

  return (
    <div className="bg-katalog-white pb-20">
      <div className="mx-auto max-w-[1440px] px-5 pt-5 sm:px-6 lg:px-32 lg:pt-16">
        <div className="mb-8 flex flex-col gap-4">
          <h1 className="h3 lg:h2">
            Rezultati za &quot;<span className="font-bold">{query}</span>&quot;
          </h1>
          <p className="paragraph-16 lg:paragraph-18 text-katalog-black/60 font-bold">
            {results.totalMatches} {results.totalMatches === 1 ? 'rezultat' : 'rezultata'}
          </p>
        </div>

        {results.totalMatches === 0 ? (
          <div
            className="py-12 text-center"
            role="status"
            aria-live="polite"
            aria-label="Nema rezultata pretrage"
          >
            <p className="paragraph-18 lg:paragraph-20 text-katalog-black/60 font-medium">
              Nema rezultata.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-8 lg:space-y-10">
              {/* Categories Section */}
              {results.categories.length > 0 && (
                <SearchPageItem
                  title="Kategorije"
                  items={results.categories}
                  titleField="naziv"
                  descriptionField="opis"
                  query={query}
                  getHref={(item) => `/${item.slug}`}
                  renderDescription={(opis, q) => highlightSearchText(opis, q)}
                />
              )}

              {/* Texts Section */}
              {results.texts.length > 0 && (
                <SearchPageItem
                  title="Prava i usluge"
                  items={results.texts}
                  titleField="naslov"
                  descriptionField="tekst"
                  query={query}
                  getHref={(item) => `/${item.kategorija_slug}/${item.slug}`}
                  renderDescription={(tekst, q) => highlightSearchText(tekst, q)}
                />
              )}

              {/* Providers Section */}
              {results.providers.length > 0 && (
                <SearchPageItem
                  title="Pružatelji usluga"
                  items={results.providers}
                  titleField="institucija"
                  descriptionField="uvjeti_pruzanja_usluge"
                  query={query}
                  getHref={(item) => `/${item.kategorija_slug}/${item.tekst_slug}`}
                  renderDescription={(uvjeti, q) => highlightSearchText(uvjeti, q)}
                />
              )}
            </div>

            {/* shadcn Pagination */}
            {totalPages > 1 && (
              <div className="mt-12">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        href={`?q=${query}&page=${Math.max(1, currentPage - 1)}`}
                        className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                      />
                    </PaginationItem>

                    {/* Generate page numbers */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page} className="hidden sm:inline-block">
                        <PaginationLink
                          href={`?q=${query}&page=${page}`}
                          isActive={currentPage === page}
                          aria-label={
                            currentPage === page ? `Trenutna stranica ${page}` : `Stranica ${page}`
                          }
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}

                    {/* Mobile page indicator */}
                    <PaginationItem className="px-4 font-medium sm:hidden">
                      {currentPage} / {totalPages}
                    </PaginationItem>

                    <PaginationItem>
                      <PaginationNext
                        href={`?q=${query}&page=${Math.min(totalPages, currentPage + 1)}`}
                        className={
                          currentPage === totalPages ? 'pointer-events-none opacity-50' : ''
                        }
                      >
                        Sljedeća
                      </PaginationNext>
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
