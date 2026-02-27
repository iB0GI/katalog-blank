import { getPayloadClient } from '@/lib/payload/client'
import type { TekstSearchResult, TekstSummary } from './types'
import { sql } from '@payloadcms/db-postgres'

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

export async function getTextsBySearch(query: string): Promise<TekstSearchResult[]> {
  const payload = await getPayloadClient()
  const db = payload.db.drizzle

  try {
    const searchTerm = `%${query}%`

    const result = await db.execute(sql`
      SELECT 
        t.id, 
        t.naslov, 
        t.tekst, 
        t.slug,
        pu.id AS prava_i_usluge_id,
        k.id AS kategorija_id,
        k.slug AS kategorija_slug
      FROM tekst t
      LEFT JOIN prava_usluge pu ON t.prava_i_usluge_id = pu.id
      LEFT JOIN kategorija k ON pu.kategorija_id = k.id
      WHERE 
        t.naslov ILIKE ${searchTerm} 
        OR COALESCE(t.tekst_search, '') ILIKE ${searchTerm}
      LIMIT 1000
    `)
    return result.rows as unknown as TekstSearchResult[]
  } catch (error) {
    console.error('Error fetching texts:', error)
    return []
  }
}
