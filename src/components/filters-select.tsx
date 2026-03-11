'use client'

import * as React from 'react'
import { useState } from 'react'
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
  const [status, setStatus] = useState<string>('')
  const [location, setLocation] = useState<string>('')

  return (
    <div className="flex gap-4">
      {/* 1. Status Select */}
      <div className="flex-1">
        <Select value={status} onValueChange={(val) => setStatus(val === 'reset' ? '' : val)}>
          <SelectTrigger
            className={cn(
              'paragraph-18 group h-12 w-full rounded-[12px] border-none px-4 py-2 font-bold shadow-none transition-colors focus:ring-0',
              status ? 'bg-katalog-black text-white' : 'text-katalog-black/70 bg-transparent',
            )}
          >
            <SelectValue placeholder="Status osobe" />
            <ChevronDownIcon
              className={cn(
                'size-2.5 transition-all duration-300',
                'group-data-[state=open]:rotate-180',
                status ? 'fill-white text-white' : 'fill-katalog-black/70 text-katalog-black/70',
              )}
            />
          </SelectTrigger>
          <SelectContent
            position="popper"
            align="start"
            sideOffset={8}
            className="shadow-large w-fit rounded-[16px] border-none bg-white p-2"
          >
            {status && (
              <>
                <SelectItem
                  value="reset"
                  className="paragraph-16 text-katalog-error focus:text-katalog-error/60 focus:bg-katalog-error/10 cursor-pointer rounded-lg font-bold"
                >
                  Poništi odabir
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

      {/* 2. Location Select */}
      <div className="flex-1">
        <Select value={location} onValueChange={(val) => setLocation(val === 'reset' ? '' : val)}>
          <SelectTrigger
            className={cn(
              'paragraph-18 group h-12 w-full rounded-[12px] border-none px-4 py-2 font-bold shadow-none transition-colors focus:ring-0',
              location ? 'bg-katalog-black text-white' : 'text-katalog-black/70 bg-transparent',
            )}
          >
            <SelectValue placeholder="Mjesto prebivališta" />
            <ChevronDownIcon
              className={cn(
                'size-2.5 transition-all duration-300',
                'group-data-[state=open]:rotate-180',
                location ? 'fill-white text-white' : 'fill-katalog-black/70 text-katalog-black/70',
              )}
            />
          </SelectTrigger>

          <SelectContent
            position="popper"
            align="end"
            sideOffset={8}
            className="shadow-large w-full rounded-[16px] border-none bg-white p-2"
          >
            {location && (
              <>
                <SelectItem
                  value="reset"
                  className="paragraph-16 text-katalog-error focus:text-katalog-error/60 focus:bg-katalog-error/10 cursor-pointer rounded-lg font-bold"
                >
                  Poništi odabir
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
  )
}
