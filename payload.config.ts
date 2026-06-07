import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'
import { Users } from './src/collections/Users'
import { Articles } from './src/collections/Articles'
import { Playbooks } from './src/collections/Playbooks'
import { Prompts } from './src/collections/Prompts'
import { Templates } from './src/collections/Templates'
import { CaseStudies } from './src/collections/CaseStudies'
import { Leads } from './src/collections/Leads'
import { Media } from './src/collections/Media'
import { Files } from './src/collections/Files'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    dashboard: {
      widgets: [
        {
          slug: 'content-stats',
          label: 'Content Overview',
          Component: {
            path: '/src/components/admin/ContentStatsWidget.tsx',
            exportName: 'ContentStatsWidget',
          },
          minWidth: 'full',
        },
      ],
      defaultLayout: [
        {
          widgetSlug: 'content-stats',
          width: 'full',
        },
      ],
    },
  },
  collections: [
    Users,
    Articles,
    Playbooks,
    Prompts,
    Templates,
    CaseStudies,
    Leads,
    Media,
    Files,
  ],
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || `file:${path.resolve(dirname, 'payload.db')}`,
    },
    push: process.env.PAYLOAD_DISABLE_DB_PUSH === 'true' ? false : true,
  }),
  editor: lexicalEditor(),
  sharp,
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  plugins: [
    ...(process.env.BLOB_READ_WRITE_TOKEN
      ? [
          vercelBlobStorage({
            enabled: true,
            token: process.env.BLOB_READ_WRITE_TOKEN,
            collections: {
              media: {
                prefix: 'media',
              },
              files: {
                prefix: 'files',
              },
            },
          }),
        ]
      : []),
  ],
})