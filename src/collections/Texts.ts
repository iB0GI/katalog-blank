import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Texts: CollectionConfig = {
  slug: 'tekst',
  labels: {
    singular: 'Tekst',
    plural: 'Tekstovi',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'naslov',
  },
  fields: [
    {
      name: 'prava-i-usluge',
      type: 'relationship',
      relationTo: 'prava-usluge',
      required: true,
    },
    {
      name: 'naslov',
      type: 'text',
      maxLength: 500,
      required: true,
    },
    {
      name: 'tekst',
      type: 'richText',
    },
    {
      name: 'link',
      type: 'text',
      maxLength: 500,
    },
    {
      name: 'status-osobe',
      type: 'relationship',
      relationTo: 'status-osobe',
    },
    {
      name: 'pruzatelji',
      type: 'relationship',
      relationTo: 'pruzatelji',
      hasMany: true,
    },
  ],
}
