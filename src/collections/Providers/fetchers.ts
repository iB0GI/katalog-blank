import { getPayloadClient } from '@/lib/payload/client'
import { Pruzatelji } from '@/payload-types'

export async function getProvidersForText(textId: number): Promise<Pruzatelji[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: providers } = await payload.find({
      collection: 'pruzatelji',
      pagination: false,
      where: {
        tekstovi: {
          in: [textId],
        },
      },
    })

    return providers || []
  } catch (error) {
    console.error('Error fetching providers for text:', error)
    return []
  }
}

export async function getProvidersBySearch(query: string): Promise<Pruzatelji[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: providers } = await payload.find({
      collection: 'pruzatelji',
      pagination: false,
      where: {
        institucija: {
          contains: query,
        },
      },
      select: {
        id: true,
        institucija: true,
        'uvjeti-pruzanja-usluge': true,
        tekstovi: true,
      },
      depth: 3,
      limit: 1000,
    })

    return providers || []
  } catch (error) {
    console.error('Error fetching providers:', error)
    return []
  }
}
