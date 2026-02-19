import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'

export const Services: CollectionConfig = {
  slug: 'prava-usluge',
  labels: {
    singular: 'Prava i usluga',
    plural: 'Prava i usluge',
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
      name: 'kategorija',
      type: 'relationship',
      relationTo: 'kategorija',
      required: true,
    },
  ],
}
