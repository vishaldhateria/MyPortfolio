import type { WidgetServerProps } from 'payload'

const collections = [
  { slug: 'articles', label: 'Articles' },
  { slug: 'playbooks', label: 'Playbooks' },
  { slug: 'prompts', label: 'Prompts' },
  { slug: 'templates', label: 'Templates' },
  { slug: 'case-studies', label: 'Case Studies' },
  { slug: 'leads', label: 'Leads' },
] as const

type CollectionSlug = (typeof collections)[number]['slug']

async function countCollection(req: WidgetServerProps['req'], collection: CollectionSlug, status?: string) {
  const result = await req.payload.count({
    collection,
    ...(status
      ? {
          where: {
            status: { equals: status },
          },
        }
      : {}),
  })

  return result.totalDocs
}

export async function ContentStatsWidget({ req }: WidgetServerProps) {
  const stats = await Promise.all(
    collections.map(async (item) => {
      const [total, published, draft] = await Promise.all([
        countCollection(req, item.slug),
        item.slug === 'leads' ? Promise.resolve(null) : countCollection(req, item.slug, 'published'),
        item.slug === 'leads' ? Promise.resolve(null) : countCollection(req, item.slug, 'draft'),
      ])

      return { ...item, total, published, draft }
    }),
  )

  const leadBreakdown = await Promise.all(
    ['new', 'reviewed', 'replied', 'archived'].map(async (status) => ({
      status,
      total: await countCollection(req, 'leads', status),
    })),
  )

  return (
    <section className="payload-admin-stats">
      <div className="payload-admin-stats__head">
        <h2>Content overview</h2>
        <p>Counts for published content, drafts, and lead pipeline status.</p>
      </div>
      <div className="payload-admin-stats__grid">
        {stats.map((item) => (
          <article className="payload-admin-stat-card" key={item.slug}>
            <span>{item.label}</span>
            <strong>{item.total}</strong>
            {item.published !== null && item.draft !== null ? (
              <small>
                {item.published} published / {item.draft} drafts
              </small>
            ) : null}
          </article>
        ))}
      </div>
      <div className="payload-admin-stats__lead">
        Leads: {leadBreakdown.map((entry) => `${entry.status}: ${entry.total}`).join(' · ')}
      </div>
    </section>
  )
}
