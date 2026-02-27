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

// export async function getProvidersBySearch(query: string): Promise<Pruzatelji[]> {
//   const payload = await getPayloadClient()

//   try {
//     const { docs: providers } = await payload.find({
//       collection: 'pruzatelji',
//       pagination: false,
//       where: {
//         institucija: {
//           contains: query,
//         },
//       },
//       select: {
//         id: true,
//         institucija: true,
//         'uvjeti-pruzanja-usluge': true,
//         tekstovi: true,
//       },
//       depth: 3,
//       limit: 1000,
//     })

//     return providers || []
//   } catch (error) {
//     console.error('Error fetching providers:', error)
//     return []
//   }
// }

export async function getProvidersBySearch(query: string): Promise<ProviderSearchResult[]> {
  const payload = await getPayloadClient()
  const db = payload.db.drizzle

  try {
    const searchTerm = `%${query}%`

    const result = await db.execute(sql`
      SELECT 
        pr.id,
        pr.institucija,
        pr.uvjeti_pruzanja_usluge,
        pr.uvjeti_search,
        t.slug AS tekst_slug,
        k.slug AS kategorija_slug
      FROM pruzatelji pr
      LEFT JOIN pruzatelji_rels prel ON pr.id = prel.parent_id AND prel.path = 'tekstovi'
      LEFT JOIN tekst t ON prel.tekst_id = t.id
      LEFT JOIN prava_usluge pu ON t.prava_i_usluge_id = pu.id
      LEFT JOIN kategorija k ON pu.kategorija_id = k.id
      WHERE 
        pr.institucija ILIKE ${searchTerm}
        OR COALESCE(pr.uvjeti_search, '') ILIKE ${searchTerm}
      LIMIT 1000
    `)
    return result.rows as unknown as ProviderSearchResult[]
  } catch (error) {
    console.error('Error fetching providers with texts:', error)
    return []
  }
}
