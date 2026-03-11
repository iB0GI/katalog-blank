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

export async function getTextsBySearch(
  query: string,
  limit: number = 10,
  page: number = 1,
): Promise<{ items: TekstSearchResult[]; total: number }> {
  const payload = await getPayloadClient()
  const db = payload.db.drizzle
  const offset = (page - 1) * limit
  const searchTerm = `%${query}%`

  try {
    const dataQuery = db.execute(sql`
      SELECT t.id, t.naslov, t.tekst, t.slug, k.slug AS kategorija_slug
      FROM tekst t
      LEFT JOIN prava_usluge pu ON t.prava_i_usluge_id = pu.id
      LEFT JOIN kategorija k ON pu.kategorija_id = k.id
      WHERE t.naslov ILIKE ${searchTerm} OR COALESCE(t.tekst_search, '') ILIKE ${searchTerm}
      ORDER BY t.naslov ASC LIMIT ${limit} OFFSET ${offset}
    `)

    const countQuery = db.execute(sql`
      SELECT COUNT(*) as count FROM tekst t
      WHERE t.naslov ILIKE ${searchTerm} OR COALESCE(t.tekst_search, '') ILIKE ${searchTerm}
    `)
    const [dataResult, countResult] = await Promise.all([dataQuery, countQuery])

    return {
      items: dataResult.rows as unknown as TekstSearchResult[],
      total: Number(countResult.rows[0].count),
    }
  } catch (error) {
    console.error('Search error:', error)
    return { items: [], total: 0 }
  }
}
