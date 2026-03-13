import React from 'react'
import { highlightSearchQuery } from '@/utils/highlight-search-query'
import { extractTextFromLexical } from '@/utils/extract-from-lexical'
import { extractMatchText } from '@/utils/extract-match-text'
import { ArrowRightIcon } from '@/components/icons/arrow-right'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

interface SearchDropdownItemProps {
  title: string
  description?: SerializedEditorState
  query: string
  onClick: () => void
}

export function SearchDropdownItem({
  title,
  description,
  query,
  onClick,
}: SearchDropdownItemProps) {
  const highlightSearchText = () => {
    if (!description) return null
    const plainText = extractTextFromLexical(description)
    const contextText = extractMatchText(plainText, query)
    return highlightSearchQuery(contextText, query)
  }

  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="hover:bg-katalog-gray/30 w-full px-4 py-3 text-left transition-colors"
        aria-label={`Odaberi ${title}`}
      >
        <div className="flex items-start justify-between gap-4">
          <p className="paragraph-16 text-katalog-black font-semibold">
            {highlightSearchQuery(title, query)}
          </p>
          <ArrowRightIcon className="text-katalog-black mt-1 size-3 flex-shrink-0" />
        </div>
        {description && (
          <p className="paragraph-14 text-katalog-black/60 mt-1 line-clamp-2 font-semibold">
            {highlightSearchText()}
          </p>
        )}
      </button>
    </li>
  )
}
