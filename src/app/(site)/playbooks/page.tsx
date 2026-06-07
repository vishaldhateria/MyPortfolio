import { getPublishedPlaybooks } from '@/lib/payload'
import { PlaybooksListClient } from './playbooks-list-client'
import { FeedShell } from '@/components/feed/feed-ui'

export const metadata = {
  title: 'Playbooks',
  description: 'Step-by-step AI playbooks to solve real-world problems.',
}

export default async function PlaybooksPage() {
  const playbooks = await getPublishedPlaybooks(1)

  return (
    <FeedShell title="Playbooks" description="Practical workflows formatted as a fast-scanning list.">
      <PlaybooksListClient playbooks={playbooks} />
    </FeedShell>
  )
}
