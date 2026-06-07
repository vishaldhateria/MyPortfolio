'use client'

import { useMemo, useState } from 'react'
import type { Article } from '../../../../payload-types'
import { FeedItem, FeedToolbar, EmptyFeed } from '@/components/feed/feed-ui'
import { getExcerpt, lexicalToPlainText } from '@/lib/rich-text'

type Props = {
  articles: Article[]
}

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

const coverUrl = (article: Article) =>
  typeof article.coverImage === 'object' ? article.coverImage?.url || null : null

export function ArticlesListClient({ articles }: Props) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return articles
    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(q) ||
        article.excerpt?.toLowerCase().includes(q) ||
        lexicalToPlainText(article.content).toLowerCase().includes(q) ||
        article.tags?.some((tag) => tag.tag?.toLowerCase().includes(q)),
    )
  }, [articles, search])

  return (
    <>
      <FeedToolbar search={search} onSearchChange={setSearch} placeholder="Search..." typeLabel="Article" />
      {filtered.length === 0 ? (
        <EmptyFeed message="No posts match that search." />
      ) : (
        <ol className="feed-list">
          {filtered.map((article) => (
            <FeedItem
              key={article.id}
              href={`/articles/${article.slug}`}
              title={article.title}
              eyebrow={`${article.category || 'Article'} · ${formatDate(article.createdAt)}`}
              description={getExcerpt(article.content, article.excerpt, 145)}
              imageUrl={coverUrl(article)}
              placeholder="AI"
            >
              {article.tags && article.tags.length > 0 && (
                <div className="feed-tags">
                  {article.tags.slice(0, 3).map(
                    (tag) => tag.tag && <span key={tag.id || tag.tag}>#{tag.tag}</span>,
                  )}
                </div>
              )}
            </FeedItem>
          ))}
        </ol>
      )}
    </>
  )
}
