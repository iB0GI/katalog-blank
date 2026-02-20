import { getPayloadClient } from '@/lib/payload/client'
import type { Grupacija } from '@/payload-types'

export async function getGroups(): Promise<Grupacija[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: groups } = await payload.find({
      collection: 'grupacija',
    })

    return groups || []
  } catch (error) {
    console.error('Error fetching groups:', error)
    return []
  }
}
