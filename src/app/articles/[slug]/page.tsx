import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getArticleBySlug, lexicalToPlainText } from '@/lib/payload'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { RichTextRenderer } from '@/components/rich-text'
import { ArrowLeft, Calendar } from 'lucide-react'
import { MediaImage } from '@/components/media-image'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug, 2)

  if (!article) {
    return { title: 'Article Not Found' }
  }

  return {
    title: article.seoTitle || article.title,
    description:
      article.seoDescription ||
      article.excerpt ||
      lexicalToPlainText(article.content).slice(0, 160),
    openGraph: {
      title: article.seoTitle || article.title,
      description:
        article.seoDescription ||
        article.excerpt ||
        lexicalToPlainText(article.content).slice(0, 160),
      ...(article.coverImage &&
        typeof article.coverImage === 'object' &&
        article.coverImage.url && {
          images: [{ url: article.coverImage.url }],
        }),
    },
  }
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug, 2)

  if (!article) {
    notFound()
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const coverUrl =
    article.coverImage && typeof article.coverImage === 'object'
      ? article.coverImage.url
      : null

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Back link */}
        <Link
          href="/articles"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Articles
        </Link>

        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            {article.category && <Badge>{article.category}</Badge>}
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(article.createdAt)}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="text-lg text-muted-foreground">{article.excerpt}</p>
          )}
          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {article.tags.map(
                (t) =>
                  t.tag && (
                    <Badge key={t.id || t.tag} variant="secondary">
                      {t.tag}
                    </Badge>
                  ),
              )}
            </div>
          )}
        </div>

        {/* Cover image */}
        {coverUrl && (
          <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
            <MediaImage src={coverUrl} alt={article.title} priority />
          </div>
        )}

        {/* Content */}
        {article.content && (
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <RichTextRenderer content={article.content} />
          </div>
        )}

        {/* Footer */}
        <div className="border-t pt-6 flex justify-between items-center">
          <Link href="/articles">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" />
              More Articles
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}