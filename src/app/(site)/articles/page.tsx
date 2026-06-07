import { FeedShell } from '@/components/feed/feed-ui'
import { UnifiedFeedClient } from '@/components/feed/unified-feed-client'
import { getUnifiedFeedEntries } from '@/lib/feed'

export const metadata = {
  title: 'AI Engineering Posts',
  description: 'Browse AI engineering posts, playbooks, prompts, templates, and case studies.',
}

export default async function ArticlesPage() {
  const entries = await getUnifiedFeedEntries()

  return (
    <FeedShell title="Posts" description="AI engineering posts and resources.">
      <UnifiedFeedClient entries={entries} />
    </FeedShell>
  )
}
