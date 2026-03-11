'use client'

import React, { useCallback, useRef, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { SearchIcon } from '@/components/icons/search'
import { XIcon } from '@/components/icons/x'
import { InputGroup, InputGroupInput, InputGroupButton } from '@/components/ui/input-group'
import { SearchDropdownResults } from '@/components/search-dropdown-results'

interface SearchGroupProps {
  className?: string
  inputClassName?: string
}

export function SearchGroup({ className, inputClassName }: SearchGroupProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState({ categories: [], providers: [], texts: [] })
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const searchRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const searchCache = useRef(new Map<string, any>())

  const handleSearch = useCallback(async (searchQuery: string) => {
    const trimmed = searchQuery.trim()
    if (trimmed.length < 2) {
      setResults({ categories: [], providers: [], texts: [] })
      setIsOpen(false)
      return
    }

    if (searchCache.current.has(trimmed)) {
      setResults(searchCache.current.get(trimmed))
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
    <div className={`relative w-full rounded-[12px] ${className}`} ref={searchRef}>
      <InputGroup
        className={`bg-katalog-white px-5 py-4 ${inputClassName} ${isOpen ? 'rounded-b-none' : ''}`}
      >
        <InputGroupInput
          placeholder="Pretraži katalog"
          className="paragraph-16! text-katalog-black! placeholder:text-katalog-black! h-full! font-semibold!"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            handleSearch(e.target.value)
          }}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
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
            className="p-0 pr-2!"
            onClick={() => {
              setQuery('')
              setIsOpen(false)
            }}
          >
            <XIcon className="size-3.5" />
          </InputGroupButton>
        )) || (
          <InputGroupButton variant="ghost" className="p-0 pr-2!">
            <SearchIcon className="size-4" />
          </InputGroupButton>
        )}
      </InputGroup>

      {isOpen && (
        <div className="bg-katalog-white border-katalog-gray absolute top-full right-0 left-0 z-50 max-h-96 overflow-y-auto rounded-b-[12px] border shadow-lg">
          <SearchDropdownResults
            results={results}
            query={query}
            isLoading={isLoading}
            onItemClick={handleNavigate}
          />
        </div>
      )}
    </div>
  )
}
