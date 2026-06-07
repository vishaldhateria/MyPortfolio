import { getPayload } from 'payload'
import type { Payload, Where } from 'payload'
import path from 'path'
import { readFileSync, statSync } from 'fs'

process.loadEnvFile?.('.env')
process.env.PAYLOAD_DISABLE_DB_PUSH = 'true'

const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@example.com'
const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'change-me-in-production'

const richText = (text: string) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: [
      {
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        textStyle: '',
        children: [
          {
            type: 'text',
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            text,
            version: 1,
          },
        ],
      },
    ],
  },
})

async function ensureOne<T>(
  payload: Payload,
  collection: 'users' | 'media' | 'files' | 'articles' | 'playbooks' | 'prompts' | 'templates' | 'case-studies' | 'leads',
  where: Where,
  create: () => Promise<T>,
) {
  const existing = await payload.find({ collection, where, limit: 1 })
  if (existing.docs.length > 0) {
    return existing.docs[0] as T
  }
  return create()
}

const ensureMedia = (payload: Payload, alt: string, filename: string) =>
  ensureOne(payload, 'media', { alt: { equals: alt } }, () =>
    payload.create({
      collection: 'media',
      data: { alt },
      filePath: path.resolve(`scripts/seed-assets/${filename}`),
    }),
  )

async function run() {
  const { default: configPromise } = await import('../payload.config')
  const payload = await getPayload({ config: await configPromise })

  await ensureOne(payload, 'users', { email: { equals: adminEmail } }, () =>
    payload.create({
      collection: 'users',
      data: { email: adminEmail, password: adminPassword, name: 'Admin User' },
    }),
  )

  const articleCover = await ensureMedia(payload, 'Article workflow cover image', 'article-cover.svg')
  const playbookCover = await ensureMedia(payload, 'Playbook engine cover image', 'playbook-cover.svg')
  const promptCover = await ensureMedia(payload, 'Prompt editor cover image', 'prompt-cover.svg')
  const templateCover = await ensureMedia(payload, 'Template launch brief cover image', 'template-cover.svg')
  const caseStudyCover = await ensureMedia(payload, 'Case study system cover image', 'case-study-cover.svg')

  const templatePath = path.resolve('scripts/seed-assets/template.txt')
  const templateFile = await ensureOne(payload, 'files', { filename: { equals: 'template.txt' } }, () =>
    payload.create({
      collection: 'files',
      data: {},
      file: {
        data: readFileSync(templatePath),
        mimetype: 'text/plain',
        name: 'template.txt',
        size: statSync(templatePath).size,
      },
    }),
  )

  const statuses = ['published', 'draft'] as const

  for (const status of statuses) {
    await ensureOne(payload, 'articles', { slug: { equals: `ai-workflow-${status}` } }, () =>
      payload.create({
        collection: 'articles',
        data: {
          title: `AI Workflow ${status}`,
          slug: `ai-workflow-${status}`,
          excerpt: 'A practical workflow for turning rough AI ideas into reliable shipped content.',
          coverImage: articleCover.id,
          content: richText('Start with a small problem, write the ideal output, then turn the workflow into a repeatable prompt and review loop.'),
          category: 'Workflow',
          tags: [{ tag: 'AI' }, { tag: 'Process' }],
          seoTitle: `AI Workflow ${status}`,
          seoDescription: 'A practical workflow for AI-assisted content production.',
          status,
        },
      }),
    )

    await ensureOne(payload, 'playbooks', { slug: { equals: `content-engine-${status}` } }, () =>
      payload.create({
        collection: 'playbooks',
        data: {
          title: `Content Engine ${status}`,
          slug: `content-engine-${status}`,
          problem: richText('Good content ideas are scattered across notes, conversations, and experiments.'),
          solution: richText('Capture inputs into a single brief, generate a draft, then review with a checklist before publishing.'),
          steps: [{ step: 'Collect source material' }, { step: 'Draft with constraints' }, { step: 'Review and publish' }],
          toolsUsed: [{ tool: 'Payload CMS' }, { tool: 'Next.js' }],
          examplePrompt: 'Turn these notes into a developer-focused article outline with examples and a verification checklist.',
          coverImage: playbookCover.id,
          diagramImage: playbookCover.id,
          resourceLink: 'https://example.com/resource',
          status,
        },
      }),
    )

    await ensureOne(payload, 'prompts', { slug: { equals: `technical-editor-${status}` } }, () =>
      payload.create({
        collection: 'prompts',
        data: {
          title: `Technical Editor ${status}`,
          slug: `technical-editor-${status}`,
          description: 'Rewrite technical notes into a concise, accurate article section.',
          promptText: 'Act as a technical editor. Preserve facts, remove fluff, and return a clear section with examples.',
          coverImage: promptCover.id,
          category: 'Writing',
          tags: [{ tag: 'Editing' }, { tag: 'Prompt' }],
          status,
        },
      }),
    )

    await ensureOne(payload, 'templates', { slug: { equals: `launch-brief-${status}` } }, () =>
      payload.create({
        collection: 'templates',
        data: {
          title: `Launch Brief ${status}`,
          slug: `launch-brief-${status}`,
          description: 'A compact launch brief template for AI product/content experiments.',
          coverImage: templateCover.id,
          file: templateFile.id,
          downloadButtonLabel: 'Download Brief',
          loginRequired: status === 'draft',
          status,
        },
      }),
    )

    await ensureOne(payload, 'case-studies', { slug: { equals: `cms-content-system-${status}` } }, () =>
      payload.create({
        collection: 'case-studies',
        data: {
          projectName: `CMS Content System ${status}`,
          slug: `cms-content-system-${status}`,
          problem: richText('Publishing required engineering help for every content update.'),
          solution: richText('A Payload-backed CMS lets the editor publish articles, prompts, templates, and case studies independently.'),
          techStack: [{ tech: 'Next.js' }, { tech: 'Payload' }, { tech: 'PostgreSQL' }],
          impact: richText('Content updates move from code deployments to admin-controlled publishing.'),
          screenshots: [{ screenshot: caseStudyCover.id }],
          coverImage: caseStudyCover.id,
          status,
        },
      }),
    )
  }

  await ensureOne(payload, 'leads', { email: { equals: 'seed@example.com' } }, () =>
    payload.create({
      collection: 'leads',
      data: {
        name: 'Seed Lead',
        email: 'seed@example.com',
        company: 'Example Co',
        message: 'Interested in AI content systems.',
        status: 'new',
      },
    }),
  )

  payload.logger.info(`Seed complete. Admin: ${adminEmail} / ${adminPassword}`)
}

run()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.dir(error, { depth: 10 })
    process.exit(1)
  })
