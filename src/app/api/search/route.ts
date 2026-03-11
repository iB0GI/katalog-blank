import { filterByQuery } from '@/utils/filter-by-query'
import { getCategories } from '@/collections/Categories/fetchers'
import { getProvidersBySearch } from '@/collections/Providers/fetchers'
import { getTextsBySearch } from '@/collections/Texts/fetchers'
import { z } from 'zod'

const searchSchema = z.object({
  q: z.string().trim().min(2),
})

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const validated = searchSchema.safeParse({ q: searchParams.get('q') })

  if (!validated.success) {
    return Response.json({ categories: [], providers: [], texts: [] })
  }

  const { q: query } = validated.data

  try {
    const [allCategories, resProviders, resTexts] = await Promise.all([
      getCategories(),
      getProvidersBySearch(query, 5, 1),
      getTextsBySearch(query, 5, 1),
    ])

    const categories = filterByQuery(allCategories, query, {
      directField: 'naziv',
      textField: 'opis',
    })

    return Response.json({
      categories: categories || [],
      providers: resProviders.items || [],
      texts: resTexts.items || [],
    })
  } catch (error) {
    console.error('Dropdown search error:', error)
    return Response.json({ categories: [], providers: [], texts: [] }, { status: 500 })
  }
}
