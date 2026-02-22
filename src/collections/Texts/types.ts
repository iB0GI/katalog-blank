import { Tekst } from '@/payload-types'

export type TekstPick = Pick<Tekst, 'id' | 'naslov' | 'slug' | 'tekst' | 'link'> | null
