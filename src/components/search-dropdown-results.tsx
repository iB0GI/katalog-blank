import React from 'react'
import Link from 'next/link'
import { SearchDropdownItem } from '@/components/search-dropdown-item'
import { Spinner } from '@/components/ui/spinner'
import { ArrowUpRightIcon } from '@/components/icons/arrow-up-right'
import { CategorySummary } from '@/collections/Categories/types'
import { ProviderSearchResult } from '@/collections/Providers/types'
import { TekstSearchResult } from '@/collections/Texts/types'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

interface SearchDropdownResultsProps {
  results: {
    categories: CategorySummary[]
    providers: ProviderSearchResult[]
    texts: TekstSearchResult[]
  }
  query: string
  isLoading: boolean
  onItemClick: (href: string) => void
}

export function SearchDropdownResults({
  results,
  query,
  isLoading,
  onItemClick,
}: SearchDropdownResultsProps) {
  if (isLoading) {
    return (
      <div
        className="text-katalog-black/60 flex flex-row items-center justify-center gap-2 p-4"
        role="status"
        aria-live="polite"
        aria-label="Pretraživanje rezultata"
      >
        <Spinner className="size-5" />
        <p className="paragraph-18 font-semibold">Pretraživanje...</p>
      </div>
    )
  }

  const hasResults =
    results.categories.length > 0 || results.providers.length > 0 || results.texts.length > 0

  if (!hasResults) {
    const exampleSearches = [
      { label: 'Pomoć u kući', q: 'pomoć u kući' },
      { label: 'Osobni asistent', q: 'osobni asistent' },
      { label: 'Grad Karlovac', q: 'grad karlovac' },
    ]
    if (query.trim().length < 2) {
      return (
        <div className="p-4 lg:px-8 lg:py-4">
          <div className="flex flex-row flex-wrap items-center justify-between">
            {exampleSearches.map(({ label, q }) => (
              <button
                key={q}
                type="button"
                className="hover:bg-katalog-gray/30 flex shrink-0 items-center gap-2 rounded-lg cursor-pointer hover:underline transition-colors"
                aria-label={`Pretraži: ${label}`}
                onClick={() => onItemClick(`/search?q=${encodeURIComponent(q)}`)}
              >
                <span className="paragraph-12 sm:paragraph-14 lg:paragraph-16 text-katalog-black/70 lg:font-medium">{label}</span>
                <ArrowUpRightIcon className="text-katalog-black/70 size-2 lg:size-3 flex-shrink-0" aria-hidden />
              </button>
            ))}
          </div>
        </div>
      )
    }
    return (
      <div className="text-katalog-black/60 p-4 text-center">
        <p className="paragraph-16">Nema rezultata za &quot;{query}&quot;</p>
      </div>
    )
  }

  return (
    <div className="divide-katalog-gray divide-y">
      {results.categories.length > 0 && (
        <DropdownSection title="Kategorije">
          {results.categories.map((cat) => (
            <SearchDropdownItem
              key={`cat-${cat.id}`}
              title={cat.naziv}
              description={cat.opis as SerializedEditorState}
              query={query}
              onClick={() => onItemClick(`/${cat.slug}`)}
            />
          ))}
        </DropdownSection>
      )}

      {results.texts.length > 0 && (
        <DropdownSection title="Prava i usluge">
          {results.texts.map((ser) => (
            <SearchDropdownItem
              key={`text-${ser.id}`}
              title={ser.naslov}
              description={ser.tekst as SerializedEditorState}
              query={query}
              onClick={() => onItemClick(`/${ser.kategorija_slug}/${ser.slug}`)}
            />
          ))}
        </DropdownSection>
      )}

      {results.providers.length > 0 && (
        <DropdownSection title="Pružatelji usluga">
          {results.providers.map((pro) => (
            <SearchDropdownItem
              key={`pro-${pro.id}-${pro.kategorija_slug}-${pro.tekst_slug}`}
              title={pro.institucija}
              description={pro.uvjeti_pruzanja_usluge as SerializedEditorState}
              query={query}
              onClick={() => onItemClick(`/${pro.kategorija_slug}/${pro.tekst_slug}`)}
            />
          ))}
        </DropdownSection>
      )}
    </div>
  )
}

function DropdownSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="bg-katalog-gray px-4 py-2">
        <p className="paragraph-14 text-katalog-black/70 font-semibold">{title}</p>
      </div>
      <ul className="divide-katalog-gray divide-y-2">{children}</ul>
    </div>
  )
}
