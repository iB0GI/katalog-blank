import type { CollectionConfig, Where } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { generateHeadingSlugTekstFields } from './hooks/generate-heading-slug-search-texts-hook'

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
  hooks: {
    beforeValidate: [generateHeadingSlugTekstFields],
  },
  admin: {
    useAsTitle: 'naslov',
    defaultColumns: ['kategorija', 'prava-i-usluge', 'naslov', 'pruzatelji'],
    listSearchableFields: ['naslov', 'tekstSearch'],
  },
  fields: [
    {
      name: 'kategorija',
      type: 'relationship',
      relationTo: 'kategorija',
      required: true,
    },
    {
      name: 'prava-i-usluge',
      type: 'relationship',
      relationTo: 'prava-usluge',
      required: true,
      filterOptions: ({ siblingData }): boolean | Where => {
        if (!siblingData || typeof siblingData !== 'object') {
          return true
        }
        const categoryId = (siblingData as { kategorija?: number | string | null }).kategorija
        if (categoryId == null || categoryId === '') {
          return true
        }
        return {
          kategorija: {
            equals: categoryId,
          },
        }
      },
    },
    {
      name: 'naslov',
      type: 'text',
      maxLength: 500,
      required: true,
      admin: {
        description: 'Nije potrebno unijeti, generira se automatski. Smije se izmijeniti kasnije.',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        readOnly: true,
        hidden: true,
      },
    },
    {
      name: 'tekst',
      type: 'richText',
    },
    {
      name: 'tekstSearch',
      type: 'text',
      admin: {
        hidden: true,
        description:
          'Auto-generated plain text version of tekst for searching. Do not edit manually.',
      },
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
