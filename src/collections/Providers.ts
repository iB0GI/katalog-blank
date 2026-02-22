import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Providers: CollectionConfig = {
  slug: 'pruzatelji',
  labels: {
    singular: 'Pruzatelj',
    plural: 'Pruzatelji',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'institucija',
  },
  fields: [
    {
      name: 'institucija',
      type: 'text',
      maxLength: 255,
    },
    {
      name: 'adresa',
      type: 'text',
      maxLength: 255,
    },
    {
      name: 'mjesto',
      type: 'text',
      maxLength: 255,
    },
    {
      name: 'postanski-broj',
      type: 'text',
      maxLength: 20,
    },
    {
      name: 'radno-vrijeme-tekst',
      type: 'richText',
    },
    {
      name: 'telefon',
      type: 'text',
      maxLength: 50,
    },
    {
      name: 'telefon-2',
      type: 'text',
      maxLength: 50,
    },
    {
      name: 'fax',
      type: 'text',
      maxLength: 50,
    },
    {
      name: 'mail',
      type: 'email',
    },
    {
      name: 'link',
      type: 'text',
      maxLength: 500,
    },
    {
      name: 'predsjednik',
      type: 'text',
      maxLength: 255,
    },
    {
      name: 'tajnica',
      type: 'text',
      maxLength: 255,
    },
    {
      name: 'tekstovi',
      type: 'relationship',
      relationTo: 'tekst',
      hasMany: true,
    },
  ],
}
