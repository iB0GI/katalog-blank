'use client'

import * as React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ChevronDownIcon } from '@/components/icons/chevron-down'
import { Button } from '@/components/ui/button'

const DISABILITY_TYPES = [
  'Osoba s invaliditetom',
  'Osoba oštećena vida',
  'Osoba oštećena sluha',
  'Osoba s tjelesnim invaliditetom',
  'Osoba s intelektualnim teškoćama',
  'Dijete s teškoćama u razvoju',
  'Roditelj njegovatelj',
  'Član obitelji osobe s invaliditetom',
]

const LOCATIONS = [
  'Karlovac',
  'Zagreb',
  'Duga Resa',
  'Ozalj',
  'Ogulin',
  'Gornje Stative',
  'Slunj',
  'Vojnić',
]

export function FiltersSelect() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentStatus = searchParams.get('status') || ''
  const currentLocation = searchParams.get('location') || ''

  // const isAnyFilterActive = !!(currentStatus || currentLocation)

  const handleUpdate = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === 'reset' || !value) {
      params.delete(key)
    } else {
      params.set(key, value)
    }
    router.push(`?${params.toString()}`, { scroll: false })
  }

  const clearAllFilters = () => {
    router.push('?', { scroll: false })
  }

  return (
    <div className="flex flex-col gap-1">
      {/* {isAnyFilterActive && (
        <div className="animate-in fade-in slide-in-from-top-1 flex h-6 justify-end duration-200">
          <Button
            onClick={clearAllFilters}
            variant="link"
            className="text-katalog-black/70 paragraph-12 flex h-auto items-center gap-1.5 p-0 px-2 font-bold underline transition-opacity hover:opacity-90"
          >
            Očisti filtere
          </Button>
        </div>
      )} */}

      <div className="flex gap-4">
        <div className="flex-1">
          <Select value={currentStatus} onValueChange={(val) => handleUpdate('status', val)}>
            <SelectTrigger
              className={cn(
                'paragraph-18! group h-12 w-full rounded-[12px] border-none px-4 py-2 font-bold shadow-none transition-colors focus:ring-0',
                currentStatus
                  ? 'bg-katalog-black text-white'
                  : 'text-katalog-black/70 bg-transparent',
              )}
            >
              <SelectValue placeholder="Status osobe" />
              <ChevronDownIcon
                className={cn(
                  'size-3 transition-all duration-300',
                  'group-data-[state=open]:rotate-180',
                  currentStatus
                    ? 'fill-white text-white'
                    : 'fill-katalog-black/70 text-katalog-black/70',
                )}
              />
            </SelectTrigger>
            <SelectContent
              position="popper"
              align="start"
              sideOffset={8}
              className="shadow-large w-fit rounded-[16px] border-none bg-white p-2"
            >
              {currentStatus && (
                <>
                  <SelectItem
                    value="reset"
                    className="paragraph-16 text-katalog-error focus:text-katalog-error/60 focus:bg-katalog-error/10 cursor-pointer rounded-lg font-bold"
                  >
                    Očisti odabir
                  </SelectItem>
                  <SelectSeparator className="my-1" />
                </>
              )}
              {DISABILITY_TYPES.map((type) => (
                <SelectItem
                  key={type}
                  value={type}
                  className="paragraph-18 focus:bg-katalog-gray focus:text-katalog-black mt-1 cursor-pointer rounded-lg font-bold"
                >
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1">
          {/* Location Select Code */}
          <Select value={currentLocation} onValueChange={(val) => handleUpdate('location', val)}>
            <SelectTrigger
              className={cn(
                'paragraph-18! group h-12 w-full rounded-[12px] border-none px-4 py-2 font-bold shadow-none transition-colors focus:ring-0',
                currentLocation
                  ? 'bg-katalog-black text-white'
                  : 'text-katalog-black/70 bg-transparent',
              )}
            >
              <SelectValue placeholder="Mjesto prebivališta" />
              <ChevronDownIcon
                className={cn(
                  'size-3 transition-all duration-300',
                  'group-data-[state=open]:rotate-180',
                  currentLocation
                    ? 'fill-white text-white'
                    : 'fill-katalog-black/70 text-katalog-black/70',
                )}
              />
            </SelectTrigger>
            <SelectContent
              position="popper"
              align="end"
              sideOffset={8}
              className="shadow-large w-full rounded-[16px] border-none bg-white p-2"
            >
              {currentLocation && (
                <>
                  <SelectItem
                    value="reset"
                    className="paragraph-16 text-katalog-error focus:text-katalog-error/60 focus:bg-katalog-error/10 cursor-pointer rounded-lg font-bold"
                  >
                    Očisti odabir
                  </SelectItem>
                  <SelectSeparator className="my-1" />
                </>
              )}
              {LOCATIONS.map((loc) => (
                <SelectItem
                  key={loc}
                  value={loc}
                  className="paragraph-18 focus:bg-katalog-gray focus:text-katalog-black mt-1 cursor-pointer rounded-lg font-bold"
                >
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
