import { CollectionBeforeValidateHook } from 'payload'
import { Pruzatelji } from '@/payload-types'
import { extractTextFromLexical } from '@/utils/extract-from-lexical'

export const generateProviderSearchText: CollectionBeforeValidateHook<Pruzatelji> = async ({
  data,
}) => {
  if (!data) {
    return data
  }
  if (data['uvjeti-pruzanja-usluge']) {
    data['uvjeti-search'] = extractTextFromLexical(data['uvjeti-pruzanja-usluge'])
  } else {
    data['uvjeti-search'] = ''
  }

  return data
}
