import { getPayloadClient } from '@/lib/payload/client'
import { Legal } from '@/payload-types'

export async function getLegalContent(
  type: 'privacy' | 'terms' | 'cookie' | 'about',
): Promise<Legal | null> {
  const payload = await getPayloadClient()

  try {
    const { docs } = await payload.find({
      collection: 'legal',
      where: {
        type: { equals: type },
      },
      limit: 1,
    })

    return docs[0] || null
  } catch (error) {
    console.error(`Error fetching legal content (${type}):`, error)
    return null
  }
}
