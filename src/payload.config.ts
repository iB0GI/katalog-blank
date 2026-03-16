import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'
import { FixedToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Categories } from './collections/Categories/config'
import { Groups } from './collections/Groups/config'
import { PersonStatuses } from './collections/PersonStatuses'
import { Providers } from './collections/Providers/config'
import { Services } from './collections/Services/config'
import { Texts } from './collections/Texts/config'
import { Media } from './collections/Media'
import { Legal } from './collections/Legal/config'
import { env } from '@/lib/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const s3Config =
  process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY
    ? s3Storage({
        collections: { media: true },
        bucket: process.env.S3_BUCKET,
        config: {
          credentials: {
            accessKeyId: process.env.S3_ACCESS_KEY_ID,
            secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
          },
          region: process.env.S3_REGION || 'auto',
          endpoint: process.env.S3_ENDPOINT || 'https://storage.railway.app',
          forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
        },
      })
    : undefined

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    autoLogin:
      env.CMS_SEED_ADMIN_EMAIL && env.CMS_SEED_ADMIN_PASSWORD
        ? { email: env.CMS_SEED_ADMIN_EMAIL, password: env.CMS_SEED_ADMIN_PASSWORD }
        : undefined,
    meta: {
      titleSuffix: '- Katalog',
      icons: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          url: '/favicon.ico?v=1',
        },
      ],
    },
  },
  collections: [
    Users,
    Media,
    Categories,
    Groups,
    PersonStatuses,
    Providers,
    Services,
    Texts,
    Legal,
  ],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [...defaultFeatures, FixedToolbarFeature()],
  }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: s3Config ? [s3Config] : [],
})
