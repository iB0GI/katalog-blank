import { Kategorija } from '@/payload-types'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

export type CategorySummary = Pick<Kategorija, 'id' | 'naziv' | 'slug' | 'opis' | 'icon'>
export interface CategoryWithGroup {
  id: number
  naziv: string
  slug: string
  opis: SerializedEditorState | null
  icon: {
    id: number | string
    url: string
    filename: string
    alt: string | null
    width: number | null
    height: number | null
  } | null
  grupacija_naziv: string
  grupacija_slug: string
}

export interface CategoryWithServiceCount {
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
  grupacija_slug: string | null
  prava_usluge_count: number
}
