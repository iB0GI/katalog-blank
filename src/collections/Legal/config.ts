import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import type { CollectionConfig } from 'payload'

export const Legal: CollectionConfig = {
  slug: 'legal',
  admin: {
    useAsTitle: 'type',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      unique: true,
      required: true,
      options: [
        { label: 'Politika privatnosti', value: 'privacy' },
        { label: 'Uvjeti korištenja', value: 'terms' },
        { label: 'Politika kolačića', value: 'cookie' },
        { label: 'O katalogu', value: 'about' },
      ],
    },
    {
      name: 'naziv',
      type: 'text',
      required: true,
    },
    {
      name: 'tekst',
      type: 'richText',
      required: true,
    },
  ],
}
