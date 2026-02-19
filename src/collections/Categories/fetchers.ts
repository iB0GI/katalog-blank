import { Kategorija } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload/client'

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
        icon: true,
        grupacija: true,
      },
    })
    return categories ?? []
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}
