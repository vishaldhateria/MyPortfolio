import { getPublishedPrompts } from '@/lib/payload'
import { PromptsListClient } from './prompts-list-client'
import { FeedShell } from '@/components/feed/feed-ui'

export const metadata = {
  title: 'Prompt Library',
  description: 'A curated library of AI prompts for developers and builders.',
}

export default async function PromptsPage() {
  const prompts = await getPublishedPrompts(1)

  return (
    <FeedShell title="Prompts" description="Copy-ready prompts in the same compact feed UI.">
      <PromptsListClient prompts={prompts} />
    </FeedShell>
  )
}
