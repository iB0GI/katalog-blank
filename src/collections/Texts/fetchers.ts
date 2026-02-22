import { getPayloadClient } from '@/lib/payload/client'
import type { TekstPick } from './types'

export async function getTextForService(serviceId: number): Promise<TekstPick> {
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

    return (text[0] as TekstPick) ?? null
  } catch (error) {
    console.error('Error fetching texts for service:', error)
    return null
  }
}
