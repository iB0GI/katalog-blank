import { Tekst } from '@/payload-types'

export type TekstSummary = Pick<Tekst, 'id' | 'naslov' | 'slug' | 'tekst' | 'link'> | null
