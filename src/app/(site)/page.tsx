import { FeedShell } from '@/components/feed/feed-ui'
import { UnifiedFeedClient } from '@/components/feed/unified-feed-client'
import { getUnifiedFeedEntries } from '@/lib/feed'

export default async function Home() {
  const entries = await getUnifiedFeedEntries()

  return (
    <FeedShell title="Posts" description="AI engineering posts and resources.">
      <UnifiedFeedClient entries={entries} />
    </FeedShell>
  )
}
