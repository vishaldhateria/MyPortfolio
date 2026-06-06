import { getPublishedTemplates } from '@/lib/payload'
import { TemplatesListClient } from './templates-list-client'
import { FeedShell } from '@/components/feed/feed-ui'

export const metadata = {
  title: 'Templates',
  description: 'Downloadable templates and resources for AI projects.',
}

export default async function TemplatesPage() {
  const templates = await getPublishedTemplates(1)

  return (
    <FeedShell title="Templates" description="Downloadable resources in a compact AIHero-inspired index.">
      <TemplatesListClient templates={templates} />
    </FeedShell>
  )
}
