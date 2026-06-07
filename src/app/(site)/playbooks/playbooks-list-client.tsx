'use client'

import { useMemo, useState } from 'react'
import type { Playbook } from '../../../../payload-types'
import { FeedItem, FeedToolbar, EmptyFeed } from '@/components/feed/feed-ui'
import { lexicalToPlainText } from '@/lib/rich-text'

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

type Props = {
  playbooks: Playbook[]
}

const coverUrl = (playbook: Playbook) =>
  typeof playbook.coverImage === 'object' ? playbook.coverImage?.url || null : null

export function PlaybooksListClient({ playbooks }: Props) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return playbooks
    return playbooks.filter(
      (playbook) =>
        playbook.title.toLowerCase().includes(q) ||
        lexicalToPlainText(playbook.problem).toLowerCase().includes(q) ||
        lexicalToPlainText(playbook.solution).toLowerCase().includes(q) ||
        playbook.toolsUsed?.some((tool) => tool.tool?.toLowerCase().includes(q)),
    )
  }, [playbooks, search])

  return (
    <>
      <FeedToolbar search={search} onSearchChange={setSearch} placeholder="Search..." typeLabel="Playbook" />
      {filtered.length === 0 ? (
        <EmptyFeed message="No playbooks match that search." />
      ) : (
        <ol className="feed-list">
          {filtered.map((playbook) => {
            const description = lexicalToPlainText(playbook.problem).slice(0, 150)
            const tools = playbook.toolsUsed?.map((tool) => tool.tool).filter(Boolean).slice(0, 3)
            return (
              <FeedItem
                key={playbook.id}
                href={`/playbooks/${playbook.slug}`}
                title={playbook.title}
                eyebrow={`Playbook · ${formatDate(playbook.createdAt)}`}
                description={description}
                imageUrl={coverUrl(playbook)}
                placeholder="PB"
              >
                {tools && tools.length > 0 && (
                  <div className="feed-tags">
                    {tools.map((tool) => (
                      <span key={tool}>#{tool}</span>
                    ))}
                  </div>
                )}
              </FeedItem>
            )
          })}
        </ol>
      )}
    </>
  )
}
