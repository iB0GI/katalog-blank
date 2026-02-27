import { Tekst } from '@/payload-types'

export type TekstSummary = Pick<Tekst, 'id' | 'naslov' | 'slug' | 'tekst' | 'link'> | null
export interface TekstSearchResult {
  id: number
  naslov: string
  tekst: Tekst['tekst']
  slug: string
  prava_i_usluge_id: number | null
  kategorija_id: number | null
  kategorija_slug: string | null
}
