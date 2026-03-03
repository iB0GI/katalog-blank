import { getPayloadClient } from '@/lib/payload/client'
import type { CategorySummary, CategoryWithGroup, CategoryWithServiceCount } from './types'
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

export async function getSingleCategory(category: string): Promise<CategoryWithGroup | null> {
  const payload = await getPayloadClient()
  const db = payload.db.drizzle

  try {
    const result = await db.execute(sql`
      SELECT 
        k.id,
        k.naziv,
        k.slug,
        k.opis,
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
        g.slug AS "grupacija_slug"
      FROM kategorija k
      LEFT JOIN grupacija g ON k.grupacija_id = g.id
      LEFT JOIN media m ON k.icon_id = m.id
      WHERE k.slug = ${category}
      LIMIT 1
    `)

    if (result.rows.length === 0) return null

    return result.rows[0] as unknown as CategoryWithGroup
  } catch (error) {
    console.error('Error fetching single category:', error)
    return null
  }
}

export async function getCategoriesWithServiceCount(): Promise<CategoryWithServiceCount[]> {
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
        g.slug AS "grupacija_slug",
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

    return result.rows as unknown as CategoryWithServiceCount[]
  } catch (error) {
    console.error('Error fetching categories with service count:', error)
    return []
  }
}

export async function filterCategoriesByPersonStatus(
  personStatus: string,
): Promise<CategorySummary[]> {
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

    return result.rows as unknown as CategorySummary[]
  } catch (error) {
    console.error('Error fetching categories by person status:', error)
    return []
  }
}
