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
import { XIcon } from '@/components/icons/x'
import { LOCATIONS, DISABILITY_TYPES } from '@/lib/constants'
import { z } from 'zod'

const filtersSchema = z.object({
  status: z.enum(DISABILITY_TYPES as unknown as [string, ...string[]]).catch(''),
  location: z.enum(LOCATIONS as unknown as [string, ...string[]]).catch(''),
})

export function FiltersSelect() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const validated = filtersSchema.parse({
    status: searchParams.get('status'),
    location: searchParams.get('location'),
  })

  const currentStatus = validated.status
  const currentLocation = validated.location

  const handleUpdate = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === 'reset' || !value) {
      params.delete(key)
    } else {
      params.set(key, value)
    }
    router.push(`?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="flex flex-1 items-center gap-1">
          <Select value={currentStatus} onValueChange={(val) => handleUpdate('status', val)}>
            <SelectTrigger
              aria-label="Filtriraj po statusu osobe"
              className={cn(
                'paragraph-14! group flex h-10! flex-1 items-center justify-between',
                'rounded-[12px] border-none border-none! p-3 font-medium shadow-none! transition-colors focus:ring-0',
                'lg:paragraph-18! lg:px-4 lg:py-2 lg:font-bold',
                currentStatus
                  ? 'bg-katalog-black text-white'
                  : 'bg-katalog-gray text-katalog-black/70',
              )}
            >
              <SelectValue placeholder="Status osobe" />
              <ChevronDownIcon
                className={cn(
                  'size-2 transition-all duration-200 lg:size-3',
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
              className="shadow-large! w-fit rounded-[16px] border-none! bg-white p-2"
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
          {currentStatus && (
            <button
              type="button"
              aria-label="Očisti status"
              onClick={() => handleUpdate('status', 'reset')}
              className="bg-katalog-gray lg:bg-katalog-white text-katalog-black/70 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[12px] transition-opacity hover:opacity-80"
            >
              <XIcon className="size-2.5 lg:size-3" />
            </button>
          )}
        </div>

        <div className="flex flex-1 items-center gap-1">
          <Select value={currentLocation} onValueChange={(val) => handleUpdate('location', val)}>
            <SelectTrigger
              aria-label="Filtriraj po mjestu prebivališta"
              className={cn(
                'paragraph-14! group flex h-10! flex-1 items-center justify-between',
                'rounded-[12px] border-none border-none! p-3 font-medium shadow-none! transition-colors focus:ring-0',
                'lg:paragraph-18! lg:px-4 lg:py-2 lg:font-bold',
                currentLocation
                  ? 'bg-katalog-black text-white'
                  : 'bg-katalog-gray text-katalog-black/70',
              )}
            >
              <SelectValue placeholder="Mjesto prebivališta" />
              <ChevronDownIcon
                className={cn(
                  'size-2 transition-all duration-200 lg:size-3',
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
              className="shadow-large! w-full rounded-[16px] border-none! bg-white p-2"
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
          {currentLocation && (
            <button
              type="button"
              aria-label="Očisti prebivalište"
              onClick={() => handleUpdate('location', 'reset')}
              className="bg-katalog-gray lg:bg-katalog-white text-katalog-black/70 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[12px] transition-opacity hover:opacity-80"
            >
              <XIcon className="size-2.5 lg:size-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
