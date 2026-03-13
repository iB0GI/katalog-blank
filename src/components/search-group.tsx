'use client'

import React, { useCallback, useRef, useState, useEffect, useId } from 'react'
import { useRouter } from 'next/navigation'
import { SearchIcon } from '@/components/icons/search'
import { XIcon } from '@/components/icons/x'
import { InputGroup, InputGroupInput, InputGroupButton } from '@/components/ui/input-group'
import { SearchDropdownResults } from '@/components/search-dropdown-results'
import type { CategorySummary } from '@/collections/Categories/types'
import type { ProviderSearchResult } from '@/collections/Providers/types'
import type { TekstSearchResult } from '@/collections/Texts/types'

interface SearchGroupProps {
  className?: string
  inputClassName?: string
  placeholder?: string
  /** 'header' = no example searches when empty, 'hero' = show example searches (default) */
  variant?: 'header' | 'hero'
}

export function SearchGroup({ className, inputClassName, placeholder, variant = 'hero' }: SearchGroupProps) {
  const [query, setQuery] = useState('')
  type SearchResults = {
    categories: CategorySummary[]
    providers: ProviderSearchResult[]
    texts: TekstSearchResult[]
  }
  const emptyResults: SearchResults = { categories: [], providers: [], texts: [] }
  const [results, setResults] = useState<SearchResults>(emptyResults)
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const searchCache = useRef(new Map<string, SearchResults>())
  const reactId = useId()
  const resultsId = `search-results-${reactId.replace(/:/g, '')}`

  const handleSearch = useCallback(async (searchQuery: string) => {
    const trimmed = searchQuery.trim()
    if (trimmed.length < 2) {
      setResults({ categories: [], providers: [], texts: [] })
      return
    }

    const cached = searchCache.current.get(trimmed)
    if (cached) {
      setResults(cached)
      setIsOpen(true)
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`)
      const data = await res.json()
      searchCache.current.set(trimmed, data)
      setResults(data)
      setIsOpen(true)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleNavigate = (href: string) => {
    router.push(href)
    setIsOpen(false)
    setQuery('')
  }

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className={`relative w-full rounded-[8px] sm:rounded-[12px] ${className}`} ref={searchRef}>
      <InputGroup
        className={`bg-katalog-white z-50 rounded-[8px] p-3 sm:rounded-[12px] sm:px-8 sm:py-4 ${inputClassName} ${isOpen ? '!rounded-b-none' : ''}`}
      >
        <InputGroupInput
          placeholder={placeholder || 'Pretraži'}
          aria-label={placeholder || 'Pretraži katalog'}
          aria-expanded={isOpen}
          aria-controls={resultsId}
          role="combobox"
          autoComplete="off"
          className="paragraph-12! sm:paragraph-14! text-katalog-black! placeholder:text-katalog-black! h-full! p-0 font-semibold!"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            handleSearch(e.target.value)
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && query.length >= 2) {
              router.push(`/search?q=${encodeURIComponent(query)}`)
              setIsOpen(false)
            }
          }}
        />

        {(query && (
          <InputGroupButton
            variant="ghost"
            className="p-0!"
            aria-label="Očisti pretragu"
            onClick={() => {
              setQuery('')
              setIsOpen(false)
            }}
          >
            <XIcon className="size-3 sm:size-3.5" />
          </InputGroupButton>
        )) || (
          <InputGroupButton variant="ghost" className="p-0!" aria-label="Pretraži">
            <SearchIcon className="size-3 sm:size-3.5" />
          </InputGroupButton>
        )}
      </InputGroup>

      {isOpen && (
        <div
          id={resultsId}
          className="bg-katalog-white border-katalog-gray absolute top-full right-0 left-0 z-50 max-h-[448px] overflow-y-auto rounded-b-[8px] sm:rounded-b-[12px]"
        >
          <SearchDropdownResults
            results={results}
            query={query}
            isLoading={isLoading}
            onItemClick={handleNavigate}
            variant={variant}
          />
        </div>
      )}
    </div>
  )
}
