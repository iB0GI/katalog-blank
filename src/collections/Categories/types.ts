import type { Kategorija } from '@/payload-types'
export type KategorijaWithGrupacijaNaziv = Omit<Kategorija, 'grupacija'> & {
  grupacijaNaziv: string | null
}
