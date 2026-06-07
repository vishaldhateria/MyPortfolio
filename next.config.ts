import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    remotePatterns: [
      // Local Payload uploads in development
      {
        protocol: 'http',
        hostname: 'localhost',
        pathname: '/**',
      },
      // Vercel Blob storage in production
      {
        protocol: 'https',
        hostname: '**.blob.vercel-storage.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

export default withPayload(nextConfig)
