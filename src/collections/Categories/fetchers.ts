import { getPayloadClient } from '@/lib/payload/client'
import type { KategorijaWithGrupacijaNaziv } from './types'

export async function getCategories(): Promise<KategorijaWithGrupacijaNaziv[]> {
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
