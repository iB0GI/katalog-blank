import { getPayloadClient } from '@/lib/payload/client'
import type {
  KategorijaWithGrupacijaNaziv,
  KategorijaSummary,
  KategorijaWithServiceCount,
} from './types'
import { Kategorija } from '@/payload-types'
import { sql } from '@payloadcms/db-postgres'

export async function getCategories(): Promise<Kategorija[]> {
  const payload = await getPayloadClient()

  try {
    const { docs: categories } = await payload.find({
      collection: 'kategorija',
      pagination: false,
      select: {
        id: true,
        naziv: true,
        slug: true,
        opis: true,
      },
    })
    return categories || []
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export async function getCategoriesWithServiceCount(): Promise<KategorijaWithServiceCount[]> {
  const payload = await getPayloadClient()
  const db = payload.db.drizzle

  try {
    const result = await db.execute(sql`
      SELECT 
        k.id,
        k.naziv,
        k.slug,
        CASE 
          WHEN m.id IS NOT NULL THEN
            json_build_object(
              'id', m.id,
              'url', m.url,
              'filename', m.filename,
              'alt', m.alt,
              'width', m.width,
              'height', m.height
            )
          ELSE NULL
        END AS icon,
        g.naziv AS "grupacija_naziv",
        (
          SELECT COUNT(*)::int 
          FROM prava_usluge pu 
          WHERE pu.kategorija_id = k.id
        ) AS "prava_usluge_count"
      FROM kategorija k
      LEFT JOIN grupacija g ON k.grupacija_id = g.id
      LEFT JOIN media m ON k.icon_id = m.id
      ORDER BY k.naziv ASC
    `)

    return result.rows as unknown as KategorijaWithServiceCount[]
  } catch (error) {
    console.error('Error fetching categories with stats:', error)
    return []
  }
}

export async function getSingleCategory(category: string): Promise<KategorijaSummary | null> {
  const payload = await getPayloadClient()

  try {
    const { docs: cat } = await payload.find({
      collection: 'kategorija',
      pagination: false,
      where: {
        slug: {
          equals: category,
        },
      },
      select: {
        id: true,
        naziv: true,
        slug: true,
        opis: true,
        icon: true,
      },
    })

    return cat[0] ?? null
  } catch (error) {
    console.error('Error fetching category:', error)
    return null
  }
}

export async function filterCategoriesByPersonStatus(
  personStatus: string,
): Promise<KategorijaSummary[]> {
  const payload = await getPayloadClient()
  const db = payload.db.drizzle

  try {
    const searchTerm = `%${personStatus}%`

    const result = await db.execute(sql`
      SELECT DISTINCT
        k.id, 
        k.naziv,
        k.slug,
        k.opis,
        k.icon
      FROM kategorija k
      INNER JOIN prava_usluge pu ON pu.kategorija_id = k.id
      INNER JOIN tekst t ON t.prava_i_usluge_id = pu.id
      INNER JOIN status_osobe ps ON t.status_osobe_id = ps.id
      WHERE 
        ps.naziv ILIKE ${searchTerm} 
      LIMIT 1000
    `)

    return result.rows as unknown as KategorijaSummary[]
  } catch (error) {
    console.error('Error fetching categories by person status:', error)
    return []
  }
}
