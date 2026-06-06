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
    <section style={{ border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 24 }}>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>Content overview</h2>
        <p style={{ margin: '4px 0 0', color: 'var(--theme-elevation-600)' }}>
          Counts for published content, drafts, and lead pipeline status.
        </p>
      </div>
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        {stats.map((item) => (
          <article key={item.slug} style={{ border: '1px solid var(--theme-elevation-100)', borderRadius: 6, padding: 16 }}>
            <div style={{ color: 'var(--theme-elevation-600)', fontSize: 13 }}>{item.label}</div>
            <strong style={{ display: 'block', fontSize: 28, lineHeight: 1.2 }}>{item.total}</strong>
            {item.published !== null && item.draft !== null ? (
              <div style={{ color: 'var(--theme-elevation-600)', fontSize: 13 }}>
                {item.published} published / {item.draft} drafts
              </div>
            ) : null}
          </article>
        ))}
      </div>
      <div style={{ marginTop: 16, color: 'var(--theme-elevation-600)', fontSize: 13 }}>
        Leads: {leadBreakdown.map((entry) => `${entry.status}: ${entry.total}`).join(' · ')}
      </div>
    </section>
  )
}
