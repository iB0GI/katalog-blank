import { getPayloadClient } from '@/lib/payload/client'
import { Pruzatelji } from '@/payload-types'
import { sql } from '@payloadcms/db-postgres'
import type { ProviderSearchResult } from './types'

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

export async function getProvidersBySearch(
  query: string,
  limit: number = 10,
  page: number = 1,
): Promise<{ items: ProviderSearchResult[]; total: number }> {
  const payload = await getPayloadClient()
  const db = payload.db.drizzle
  const offset = (page - 1) * limit
  const searchTerm = `%${query}%`

  try {
    const dataQuery = db.execute(sql`
      SELECT 
        pr.id,
        pr.institucija,
        pr.uvjeti_pruzanja_usluge,
        pr.uvjeti_search,
        pr.mjesto,
        t.slug AS tekst_slug,
        k.slug AS kategorija_slug
      FROM pruzatelji pr
      INNER JOIN pruzatelji_rels prel ON pr.id = prel.parent_id AND prel.path = 'tekstovi'
      INNER JOIN tekst t ON prel.tekst_id = t.id
      LEFT JOIN prava_usluge pu ON t.prava_i_usluge_id = pu.id
      LEFT JOIN kategorija k ON pu.kategorija_id = k.id
      WHERE 
        (pr.institucija ILIKE ${searchTerm}
        OR COALESCE(pr.uvjeti_search, '') ILIKE ${searchTerm}
        OR pr.mjesto ILIKE ${searchTerm})
      ORDER BY pr.institucija ASC
      LIMIT ${limit}
      OFFSET ${offset}
    `)

    const countQuery = db.execute(sql`
      SELECT COUNT(DISTINCT pr.id) as count 
      FROM pruzatelji pr
      INNER JOIN pruzatelji_rels prel ON pr.id = prel.parent_id AND prel.path = 'tekstovi'
      INNER JOIN tekst t ON prel.tekst_id = t.id
      WHERE 
        (pr.institucija ILIKE ${searchTerm}
        OR COALESCE(pr.uvjeti_search, '') ILIKE ${searchTerm}
        OR pr.mjesto ILIKE ${searchTerm})
    `)

    const [dataResult, countResult] = await Promise.all([dataQuery, countQuery])

    return {
      items: dataResult.rows as unknown as ProviderSearchResult[],
      total: Number(countResult.rows[0]?.count || 0),
    }
  } catch (error) {
    console.error('Error fetching providers with texts:', error)
    return { items: [], total: 0 }
  }
}
