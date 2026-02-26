import { getPayloadClient } from '@/lib/payload/client'
import { Tekst } from '@/payload-types'
import type { TekstSummary } from './types'

export async function getTextForService(serviceId: number): Promise<TekstSummary> {
  const payload = await getPayloadClient()

  try {
    const { docs: text } = await payload.find({
      collection: 'tekst',
      pagination: false,
      where: {
        'prava-i-usluge.id': {
          equals: serviceId,
        },
      },
      select: {
        id: true,
        naslov: true,
        slug: true,
        tekst: true,
        link: true,
      },
      limit: 1,
    })

    return text[0] ?? null
  } catch (error) {
    console.error('Error fetching texts for service:', error)
    return null
  }
}

export async function getTextsBySearch(query: string): Promise<Tekst[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: texts } = await payload.find({
      collection: 'tekst',
      pagination: false,
      select: {
        id: true,
        naslov: true,
        tekst: true,
        slug: true,
        'prava-i-usluge': true,
      },
      limit: 1000,
    })

    return texts || []
  } catch (error) {
    console.error('Error fetching texts:', error)
    return []
  }
}
