import { getPublishedTemplates } from '@/lib/payload'
import { TemplatesListClient } from './templates-list-client'

export const metadata = {
  title: 'Templates',
  description: 'Downloadable templates and resources for AI projects.',
}

export default async function TemplatesPage() {
  const templates = await getPublishedTemplates(1)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Templates</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready-to-use templates and resources to accelerate your AI projects.
          </p>
        </div>
        <TemplatesListClient templates={templates} />
      </div>
    </div>
  )
}