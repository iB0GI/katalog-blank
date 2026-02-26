import type { Kategorija } from '@/payload-types'
export type KategorijaWithGrupacijaNaziv = Omit<Kategorija, 'grupacija'> & {
  grupacijaNaziv: string | null
}

export type KategorijaSummary = Pick<Kategorija, 'id' | 'naziv' | 'slug' | 'opis' | 'icon'>
