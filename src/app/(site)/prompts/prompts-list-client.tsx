'use client'

import { useMemo, useState } from 'react'
import type { Prompt } from '../../../../payload-types'
import { FeedItem, FeedToolbar, EmptyFeed } from '@/components/feed/feed-ui'

type Props = {
  prompts: Prompt[]
}

export function PromptsListClient({ prompts }: Props) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return prompts
    return prompts.filter(
      (prompt) =>
        prompt.title.toLowerCase().includes(q) ||
        prompt.description?.toLowerCase().includes(q) ||
        prompt.promptText.toLowerCase().includes(q) ||
        prompt.tags?.some((tag) => tag.tag?.toLowerCase().includes(q)),
    )
  }, [prompts, search])

  return (
    <>
      <FeedToolbar search={search} onSearchChange={setSearch} placeholder="Search..." typeLabel="Prompt" />
      {filtered.length === 0 ? (
        <EmptyFeed message="No prompts match that search." />
      ) : (
        <ol className="feed-list">
          {filtered.map((prompt) => (
            <FeedItem
              key={prompt.id}
              href={`/prompts/${prompt.slug}`}
              title={prompt.title}
              eyebrow={`${prompt.category || 'Prompt'} · Copy-ready`}
              description={prompt.description || prompt.promptText.slice(0, 150)}
              placeholder="PR"
            >
              {prompt.tags && prompt.tags.length > 0 && (
                <div className="feed-tags">
                  {prompt.tags.slice(0, 3).map(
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
