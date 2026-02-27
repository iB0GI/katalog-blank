import { CollectionBeforeValidateHook } from 'payload'
import { Tekst } from '@/payload-types'
import { slugify } from '@/utils/slugify'
import { extractTextFromLexical } from '@/utils/extract-from-lexical'

export const generateHeadingSlugTekstFields: CollectionBeforeValidateHook<Tekst> = async ({
  data,
  req,
  operation,
}) => {
  if (!data) {
    return data
  }
  const relatedId = data?.['prava-i-usluge']

  if (relatedId) {
    try {
      const relatedDoc = await req.payload.findByID({
        collection: 'prava-usluge',
        id: typeof relatedId === 'object' ? relatedId.id : relatedId,
        depth: 0,
      })

      if (relatedDoc) {
        if (!data.naslov || operation === 'create') {
          data.naslov = relatedDoc.naziv || relatedDoc.naziv || ''
        }
        if (data.naslov) {
          data.slug = slugify(data.naslov)
        }
      }
    } catch (error) {
      req.payload.logger.error(`Error in generateTekstFields hook: ${error}`)
    }
  }
  if (data.tekst) {
    data.tekstSearch = extractTextFromLexical(data.tekst)
  } else {
    data.tekstSearch = ''
  }
  return data
}
