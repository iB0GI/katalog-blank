import Link from 'next/link'
import { ArrowRightIcon } from '@/components/icons/arrow-right'
import { highlightSearchQuery } from '@/utils/highlight-search-query'
import { extractTextFromLexical } from '@/utils/extract-from-lexical'
import { extractMatchText } from '@/utils/extract-match-text'

interface SearchResultItem {
  id: number | string
  [key: string]: any
}

interface SearchPageItemProps<T extends SearchResultItem> {
  title: string
  items: T[]
  titleField: keyof T
  descriptionField: keyof T
  query: string
  getHref: (item: T) => string
  renderDescription?: (value: any, query: string) => React.ReactNode
}

function highlightSearchText(lexicalText: any, query: string) {
  const plainText = extractTextFromLexical(lexicalText)
  const contextText = extractMatchText(plainText, query)
  return highlightSearchQuery(contextText, query)
}

export function SearchPageItem<T extends SearchResultItem>({
  title,
  items,
  titleField,
  descriptionField,
  query,
  getHref,
  renderDescription,
}: SearchPageItemProps<T>) {
  if (items.length === 0) {
    return null
  }

  const headingId = `search-section-${title.replace(/\s+/g, '-').toLowerCase()}`
  return (
    <section
      aria-labelledby={headingId}
      className="space-y-4"
    >
      <h2 id={headingId} className="paragraph-18 lg:paragraph-20 text-katalog-black font-semibold">
        {title} ({items.length})
      </h2>
      <div className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.id}
            href={getHref(item)}
            className="bg-katalog-gray block rounded-[12px] px-8 py-4.5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="text-katalog-black/60 flex flex-1 flex-col gap-4 font-semibold">
                <h3 className="paragraph-16 lg:paragraph-18 font-semibold">
                  {highlightSearchQuery(String(item[titleField]), query)}
                </h3>
                {item[descriptionField] && (
                  <p className="paragraph-14 lg:paragraph-16 line-clamp-2">
                    {renderDescription
                      ? renderDescription(item[descriptionField], query)
                      : highlightSearchText(item[descriptionField], query)}
                  </p>
                )}
              </div>
              <ArrowRightIcon className="text-katalog-black mt-1 size-3.5 flex-shrink-0 lg:size-4" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
