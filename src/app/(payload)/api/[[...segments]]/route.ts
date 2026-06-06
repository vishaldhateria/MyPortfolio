import configPromise from '../../../../../payload.config'
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST, REST_PUT } from '@payloadcms/next/routes'

type PayloadRESTHandler = (
  request: Request,
  args: { params: Promise<{ slug?: string[] }> },
) => Promise<Response>

type CatchAllArgs = {
  params: Promise<{ segments?: string[] }>
}

const raw = {
  GET: REST_GET(configPromise),
  POST: REST_POST(configPromise),
  PUT: REST_PUT(configPromise),
  PATCH: REST_PATCH(configPromise),
  DELETE: REST_DELETE(configPromise),
  OPTIONS: REST_OPTIONS(configPromise),
}

// Payload expects `slug` in params, while this Next.js catch-all route is named `segments`.
const remap = (handler: PayloadRESTHandler) => async (request: Request, { params }: CatchAllArgs) => {
  const unwrapped = await params
  return handler(request, {
    params: Promise.resolve({ slug: unwrapped.segments ?? [] }),
  })
}

export const GET = remap(raw.GET)
export const POST = remap(raw.POST)
export const PUT = remap(raw.PUT)
export const PATCH = remap(raw.PATCH)
export const DELETE = remap(raw.DELETE)
export const OPTIONS = remap(raw.OPTIONS)
