import type { PravaUsluge } from '@/payload-types'
import { slugify } from '@/utils/slugify'
import type { FieldHook } from 'payload'

export const generateSlugHook: FieldHook<PravaUsluge, string> = ({ data, originalDoc, value }) => {
  const naziv = data?.naziv ?? originalDoc?.naziv
  if (naziv) return slugify(naziv.trim())
  return value ? slugify(value.trim()) : ''
}
