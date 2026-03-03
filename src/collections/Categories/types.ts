import type { Kategorija } from '@/payload-types'

export type KategorijaSummary = Pick<Kategorija, 'id' | 'naziv' | 'slug' | 'opis' | 'icon'>

export interface KategorijaWithServiceCount {
  id: number
  naziv: string
  slug: string
  icon: {
    id: number
    url: string
    filename: string
    alt: string | null
    width: number | null
    height: number | null
  } | null
  grupacija_naziv: string | null
  prava_usluge_count: number
}
