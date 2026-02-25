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
