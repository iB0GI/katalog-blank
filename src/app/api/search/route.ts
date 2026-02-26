import { extractTextFromLexical } from '@/utils/extract-from-lexical'
import { textContains } from '@/utils/text-contains'
import { getCategories } from '@/collections/Categories/fetchers'
import { getProvidersBySearch } from '@/collections/Providers/fetchers'
import { Kategorija, Pruzatelji, Tekst } from '@/payload-types'
import { getServicesBySearch } from '@/collections/Services/fetchers'
import { getTextsBySearch } from '@/collections/Texts/fetchers'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')?.trim().toLowerCase() || ''
  const limit = searchParams.has('all') ? 1000 : 10 //TODO remove limit when search is fast enough, or implement pagination

  if (!query || query.length < 2) {
    return Response.json({ services: [], categories: [], providers: [], texts: [] })
  }

  try {
    const services = await getServicesBySearch(query)

    const allCategories = await getCategories()
    const categories = allCategories
      .filter((cat: Kategorija) => {
        const nazivMatch = textContains(cat.naziv, query)
        const opisMatch = textContains(extractTextFromLexical(cat.opis), query)
        return nazivMatch || opisMatch
      })
      .slice(0, limit)

    const allProviders = await getProvidersBySearch(query)
    const providers = allProviders
      .filter((pro: Pruzatelji) => {
        const institucija = textContains(pro.institucija, query)
        const uvjeti = textContains(extractTextFromLexical(pro['uvjeti-pruzanja-usluge']), query)
        return institucija || uvjeti
      })
      .slice(0, limit)

    const allTexts = await getTextsBySearch(query)
    const texts = allTexts
      .filter((tex: Tekst) => {
        const naslovMatch = textContains(tex.naslov, query)
        const tekstMatch = textContains(extractTextFromLexical(tex.tekst), query)
        return naslovMatch || tekstMatch
      })
      .slice(0, limit)

    return Response.json({
      services: services || [],
      categories: categories || [],
      providers: providers || [],
      texts: texts || [],
    })
  } catch (error) {
    console.error('Search error:', error)
    return Response.json(
      { services: [], categories: [], providers: [], texts: [] },
      { status: 500 },
    )
  }
}
