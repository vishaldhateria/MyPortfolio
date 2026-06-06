import { getPublishedPrompts } from '@/lib/payload'
import { PromptsListClient } from './prompts-list-client'

export const metadata = {
  title: 'Prompt Library',
  description: 'A curated library of AI prompts for developers and builders.',
}

export default async function PromptsPage() {
  const prompts = await getPublishedPrompts(1)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Prompt Library</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A curated collection of AI prompts ready to copy and use in your
            projects.
          </p>
        </div>
        <PromptsListClient prompts={prompts} />
      </div>
    </div>
  )
}