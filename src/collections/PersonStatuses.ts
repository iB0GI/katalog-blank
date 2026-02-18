import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'

export const PersonStatuses: CollectionConfig = {
  slug: 'status-osobe',
  labels: {
    singular: 'Status osobe',
    plural: 'Statusi osobe',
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
      unique: true,
    },
  ],
}
