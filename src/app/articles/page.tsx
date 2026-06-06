import { getPublishedArticles } from '@/lib/payload'
import { ArticlesListClient } from './articles-list-client'

export const metadata = {
  title: 'Articles',
  description: 'Browse our collection of AI articles for developers and builders.',
}

export default async function ArticlesPage() {
  const articles = await getPublishedArticles(1)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Articles</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            In-depth articles about AI development, best practices, and emerging patterns.
          </p>
        </div>
        <ArticlesListClient articles={articles} />
      </div>
    </div>
  )
}