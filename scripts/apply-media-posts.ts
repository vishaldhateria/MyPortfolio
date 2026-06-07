import { getPayload } from 'payload'

process.loadEnvFile?.('.env')
process.env.PAYLOAD_DISABLE_DB_PUSH = 'true'

const mediaByAlt = async (payload: Awaited<ReturnType<typeof getPayload>>, alt: string) => {
  const result = await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1 })
  const doc = result.docs[0]
  if (!doc) throw new Error(`Missing media asset: ${alt}`)
  return doc.id
}

async function run() {
  const { default: configPromise } = await import('../payload.config')
  const payload = await getPayload({ config: await configPromise })

  const articleCover = await mediaByAlt(payload, 'Article workflow cover image')
  const playbookCover = await mediaByAlt(payload, 'Playbook engine cover image')
  const promptCover = await mediaByAlt(payload, 'Prompt editor cover image')
  const templateCover = await mediaByAlt(payload, 'Template launch brief cover image')
  const caseStudyCover = await mediaByAlt(payload, 'Case study system cover image')

  for (const status of ['published', 'draft'] as const) {
    await payload.update({ collection: 'articles', where: { slug: { equals: `ai-workflow-${status}` } }, data: { coverImage: articleCover } })
    await payload.update({ collection: 'playbooks', where: { slug: { equals: `content-engine-${status}` } }, data: { coverImage: playbookCover, diagramImage: playbookCover } })
    await payload.update({ collection: 'prompts', where: { slug: { equals: `technical-editor-${status}` } }, data: { coverImage: promptCover } })
    await payload.update({ collection: 'templates', where: { slug: { equals: `launch-brief-${status}` } }, data: { coverImage: templateCover } })
    await payload.update({ collection: 'case-studies', where: { slug: { equals: `cms-content-system-${status}` } }, data: { coverImage: caseStudyCover, screenshots: [{ screenshot: caseStudyCover }] } })
  }

  payload.logger.info('Applied distinct media images to seeded posts')
}

run()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.dir(error, { depth: 10 })
    process.exit(1)
  })
