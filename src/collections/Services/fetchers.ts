import { getPayloadClient } from '@/lib/payload/client'
import type { PravaUsluge } from '@/payload-types'
import type { PravaUslugeSummary } from './types'

export async function getServices(): Promise<PravaUsluge[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: services } = await payload.find({
      collection: 'prava-usluge',
    })

    return services || []
  } catch (error) {
    console.error('Error fetching services:', error)
    return []
  }
}

export async function getServicesForCategory(categoryId: number): Promise<PravaUslugeSummary[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: services } = await payload.find({
      collection: 'prava-usluge',
      pagination: false,
      where: {
        'kategorija.id': {
          equals: categoryId,
        },
      },
      select: { id: true, naziv: true, slug: true },
    })

    return services ?? []
  } catch (error) {
    console.error('Error fetching services for category:', error)
    return []
  }
}

export async function getServicesBySearch(query: string): Promise<PravaUsluge[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: services } = await payload.find({
      collection: 'prava-usluge',
      pagination: false,
      where: {
        naziv: {
          contains: query,
        },
      },
      select: {
        id: true,
        naziv: true,
        slug: true,
        kategorija: true,
      },
      depth: 2,
    })

    return services || []
  } catch (error) {
    console.error('Error fetching services:', error)
    return []
  }
}
