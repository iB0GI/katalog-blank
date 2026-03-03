import { PravaUsluge } from '@/payload-types'
import { FieldHook } from 'payload'
import { slugify } from '@/utils/slugify'

export const generateSlugHook: FieldHook<PravaUsluge, string> = ({ value, data }) => {
  if (value) return slugify(value.trim()) || ''
  return slugify(data?.naziv?.trim() || '') || ''
}
