'use client'

import { useMemo, useState } from 'react'
import { EmptyFeed, FeedItem, FeedToolbar } from '@/components/feed/feed-ui'

export type UnifiedFeedEntry = {
  id: string
  href: string
  title: string
  type: string
  date: string
  description?: string | null
  imageUrl?: string | null
  placeholder: string
  tags?: string[]
}

type Props = {
  entries: UnifiedFeedEntry[]
}

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

export function UnifiedFeedClient({ entries }: Props) {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [sort, setSort] = useState('newest')

  const types = useMemo(() => Array.from(new Set(entries.map((entry) => entry.type))).sort(), [entries])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const result = entries.filter((entry) => {
      const matchesSearch =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.description?.toLowerCase().includes(q) ||
        entry.type.toLowerCase().includes(q) ||
        entry.tags?.some((tag) => tag.toLowerCase().includes(q))
      const matchesType = type === 'all' || entry.type === type
      return matchesSearch && matchesType
    })

    return [...result].sort((a, b) => {
      if (sort === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime()
      if (sort === 'az') return a.title.localeCompare(b.title)
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
  }, [entries, search, sort, type])

  return (
    <>
      <FeedToolbar
        search={search}
        onSearchChange={setSearch}
        type={type}
        onTypeChange={setType}
        sort={sort}
        onSortChange={setSort}
        types={types}
      />
      {filtered.length === 0 ? (
        <EmptyFeed message="No posts match that search." />
      ) : (
        <ol className="feed-list">
          {filtered.map((entry) => (
            <FeedItem
              key={entry.id}
              href={entry.href}
              title={entry.title}
              eyebrow={`${entry.type} · ${formatDate(entry.date)}`}
              description={entry.description}
              imageUrl={entry.imageUrl}
              placeholder={entry.placeholder}
            >
              {entry.tags && entry.tags.length > 0 && (
                <div className="feed-tags">
                  {entry.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              )}
            </FeedItem>
          ))}
        </ol>
      )}
    </>
  )
}
