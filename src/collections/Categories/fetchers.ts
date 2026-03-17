import { unstable_cache } from 'next/cache'
import { getPayloadClient } from '@/lib/payload/client'
import type { CategoryWithGroup, CategoryWithServiceCount } from './types'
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
      sort: 'naziv',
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

async function fetchCategoriesWithServiceCount(): Promise<CategoryWithServiceCount[]> {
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

export const getCategoriesWithServiceCount = unstable_cache(
  fetchCategoriesWithServiceCount,
  ['categories-with-service-count'],
  { revalidate: 60 },
)

export async function filterCategories(
  personStatus?: string,
  location?: string,
): Promise<CategoryWithServiceCount[]> {
  const payload = await getPayloadClient()
  const db = payload.db.drizzle

  try {
    const statusTerm = personStatus ? `%${personStatus}%` : null
    const locationTerm = location ? `%${location}%` : null

    const statusCondition = statusTerm ? sql`ps.naziv ILIKE ${statusTerm}` : sql`1=1`
    const locationCondition = locationTerm ? sql`pr.mjesto ILIKE ${locationTerm}` : sql`1=1`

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
          FROM prava_usluge pu2 
          WHERE pu2.kategorija_id = k.id
        ) AS "prava_usluge_count"
      FROM kategorija k
      INNER JOIN prava_usluge pu ON pu.kategorija_id = k.id
      INNER JOIN tekst t ON t.prava_i_usluge_id = pu.id
      LEFT JOIN status_osobe ps ON t.status_osobe_id = ps.id
      LEFT JOIN pruzatelji_rels prel ON prel.tekst_id = t.id AND prel.path = 'tekstovi'
      LEFT JOIN pruzatelji pr ON prel.parent_id = pr.id
      LEFT JOIN grupacija g ON k.grupacija_id = g.id
      LEFT JOIN media m ON k.icon_id = m.id
      WHERE ${statusCondition} 
        AND ${locationCondition}
      GROUP BY k.id, k.naziv, k.slug, m.id, g.naziv, g.slug, m.url, m.filename, m.alt, m.width, m.height
      ORDER BY k.naziv ASC
    `)

    return result.rows as unknown as CategoryWithServiceCount[]
  } catch (error) {
    console.error('Error filtering categories:', error)
    return []
  }
}
