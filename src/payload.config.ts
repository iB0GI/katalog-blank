import { postgresAdapter } from '@payloadcms/db-postgres'
import { FixedToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { env } from '@/lib/env'
import { Categories } from './collections/Categories/config'
import { Groups } from './collections/Groups/config'
import { Legal } from './collections/Legal/config'
import { Media } from './collections/Media'
import { PersonStatuses } from './collections/PersonStatuses'
import { Providers } from './collections/Providers/config'
import { Services } from './collections/Services/config'
import { Texts } from './collections/Texts/config'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const bucket = process.env.AWS_S3_BUCKET_NAME || process.env.S3_BUCKET || process.env.BUCKET
const accessKeyId = process.env.AWS_ACCESS_KEY_ID || process.env.S3_ACCESS_KEY_ID
const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY || process.env.S3_SECRET_ACCESS_KEY

const s3Config =
  bucket && accessKeyId && secretAccessKey
    ? s3Storage({
        collections: { media: true },
        bucket,
        config: {
          credentials: {
            accessKeyId,
            secretAccessKey,
          },
          region: process.env.AWS_DEFAULT_REGION || process.env.S3_REGION || 'auto',
          endpoint:
            process.env.AWS_ENDPOINT_URL ||
            process.env.S3_ENDPOINT ||
            'https://storage.railway.app',
          forcePathStyle:
            process.env.S3_FORCE_PATH_STYLE === 'true' || Boolean(process.env.AWS_ENDPOINT_URL),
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
