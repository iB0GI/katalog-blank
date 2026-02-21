import type { CollectionConfig } from 'payload'
import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { generateSlugHook } from './hooks/generate-slug-hook'

export const Categories: CollectionConfig = {
  slug: 'kategorija',
  labels: {
    singular: 'Kategorija',
    plural: 'Kategorije',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'naziv',
  },
  fields: [
    {
      name: 'naziv',
      type: 'text',
      required: true,
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      hooks: {
        beforeValidate: [generateSlugHook],
      },
      admin: {
        description: 'Nije potrebno unijeti, generira se automatski.',
      },
    },
    {
      name: 'opis',
      type: 'richText',
    },
    {
      name: 'grupacija',
      type: 'relationship',
      relationTo: 'grupacija',
      required: true,
    },
  ],
}
