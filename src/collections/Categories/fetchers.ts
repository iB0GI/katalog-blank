import { getPayloadClient } from '@/lib/payload/client'
import type { KategorijaWithGrupacijaNaziv, KategorijaSummary } from './types'
import { Kategorija } from '@/payload-types'

export async function getCategories(): Promise<Kategorija[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: categories } = await payload.find({
      collection: 'kategorija',
      pagination: false,
      select: {
        id: true,
        naziv: true,
        slug: true,
        opis: true,
      },
    })
    return categories || []
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export async function getCategoriesWithGroupNaziv(): Promise<KategorijaWithGrupacijaNaziv[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: categories } = await payload.find({
      collection: 'kategorija',
      pagination: false,
      depth: 1,
      select: {
        id: true,
        naziv: true,
        slug: true,
        icon: true,
        grupacija: true,
      },
    })

    // Map each category to include grupacija.naziv
    return (
      (categories ?? []).map((cat) => ({
        ...cat,
        grupacijaNaziv:
          typeof cat.grupacija === 'object' && cat.grupacija !== null ? cat.grupacija.naziv : null,
      })) || []
    )
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export async function getSingleCategory(category: string): Promise<KategorijaSummary | null> {
  const payload = await getPayloadClient()

  try {
    const { docs: cat } = await payload.find({
      collection: 'kategorija',
      pagination: false,
      where: {
        slug: {
          equals: category,
        },
      },
      select: {
        id: true,
        naziv: true,
        slug: true,
        opis: true,
        icon: true,
      },
    })

    return cat[0] ?? null
  } catch (error) {
    console.error('Error fetching category:', error)
    return null
  }
}
