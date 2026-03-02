import { filterByQuery } from '@/utils/filter-by-query'
import { getCategories } from '@/collections/Categories/fetchers'
import { getProvidersBySearch } from '@/collections/Providers/fetchers'
import { getTextsBySearch } from '@/collections/Texts/fetchers'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')?.trim() || ''

  if (!query || query.length < 2) {
    return Response.json({ categories: [], providers: [], texts: [] })
  }

  try {
    const allCategories = await getCategories()
    const categories = filterByQuery(allCategories, query, {
      directField: 'naziv',
      textField: 'opis',
    })

    const allProviders = await getProvidersBySearch(query)
    const providers = filterByQuery(allProviders, query, {
      directField: 'institucija',
      textField: 'uvjeti_pruzanja_usluge',
    })

    const allTexts = await getTextsBySearch(query)
    const texts = filterByQuery(allTexts, query, {
      directField: 'naslov',
      textField: 'tekst',
    })

    return Response.json({
      categories: categories || [],
      providers: providers || [],
      texts: texts || [],
    })
  } catch (error) {
    console.error('Search error:', error)
    return Response.json({ categories: [], providers: [], texts: [] }, { status: 500 })
  }
}
