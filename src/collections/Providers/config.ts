import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { generateProviderSearchText } from './hooks/generate-search-text-hook'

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
    useAsTitle: 'naziv',
  },
  hooks: {
    beforeValidate: [generateProviderSearchText],
  },
  fields: [
    {
      name: 'naziv',
      type: 'text',
      maxLength: 255,
      admin: {
        description:
          'Razlikovanje istih pružatelja. Naziv koji se puni u slučaju da pružatelj ima različite uvjete za različite usluge.',
      },
    },
    {
      name: 'institucija',
      type: 'text',
      maxLength: 255,
      required: true,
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
      name: 'uvjeti-pruzanja-usluge',
      type: 'richText',
    },
    {
      name: 'radno-vrijeme-tekst',
      type: 'richText',
    },
    {
      name: 'uvjeti-search',
      type: 'text',
      admin: {
        hidden: true,
        description:
          'Auto-generated plain text version of uvjeti-pruzanja-usluge for searching. Do not edit manually.',
      },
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
