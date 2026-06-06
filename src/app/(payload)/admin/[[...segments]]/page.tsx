import configPromise from '../../../../../payload.config'
import { generatePageMetadata, RootPage } from '@payloadcms/next/views'
import { importMap } from '../importMap.js'
import type { Metadata } from 'next'

type PageArgs = {
  params: Promise<{
    segments: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

export const generateMetadata = async ({
  params,
  searchParams,
}: PageArgs): Promise<Metadata> => {
  return generatePageMetadata({ config: configPromise, params, searchParams })
}

const Page = async ({ params, searchParams }: PageArgs) => {
  return RootPage({ config: configPromise, importMap, params, searchParams })
}

export default Page
