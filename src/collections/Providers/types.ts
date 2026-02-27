import { Pruzatelji } from '@/payload-types'
export interface ProviderSearchResult {
  id: number
  institucija: string
  uvjeti_pruzanja_usluge: Pruzatelji['uvjeti-pruzanja-usluge']
  uvjeti_search: string | null
  tekst_slug: string | null
  kategorija_slug: string | null
}
