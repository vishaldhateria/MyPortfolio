import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getArticleBySlug } from '@/lib/payload'
import { lexicalToPlainText } from '@/lib/rich-text'
import { RichTextRenderer } from '@/components/rich-text'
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

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug, 2)

  if (!article) {
    notFound()
  }

  const coverUrl =
    article.coverImage && typeof article.coverImage === 'object'
      ? article.coverImage.url
      : null

  return (
    <div className="aihero-page">
      <Link href="/articles" className="detail-back">
        ← Articles
      </Link>

      <div className="detail-header">
        <p className="detail-eyebrow">
          {article.category || 'Article'} · {formatDate(article.createdAt)}
        </p>
        <h1 className="detail-title">{article.title}</h1>
        {article.excerpt && <p className="detail-excerpt">{article.excerpt}</p>}
        {article.tags && article.tags.length > 0 && (
          <div className="detail-tags">
            {article.tags.map(
              (t) =>
                t.tag && (
                  <span key={t.id || t.tag} className="detail-tag">
                    #{t.tag}
                  </span>
                ),
            )}
          </div>
        )}
      </div>

      {coverUrl && (
        <div className="detail-cover">
          <MediaImage src={coverUrl} alt={article.title} priority />
        </div>
      )}

      {article.content && (
        <div className="detail-section">
          <div className="detail-section-body">
            <RichTextRenderer content={article.content} />
          </div>
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <Link href="/articles" className="detail-back">
          ← Back to Articles
        </Link>
      </div>
    </div>
  )
}
