import { Kategorija } from '@/payload-types'
import { FieldHook } from 'payload'
import { slugify } from '@/utils/slugify'

export const generateSlugHook: FieldHook<Kategorija, string> = ({ value, data }) => {
  if (value) return slugify(value.trim()) || ''
  return slugify(data?.naziv?.trim() || '') || ''
}
