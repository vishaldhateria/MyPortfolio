'use client'

import { useMemo, useState } from 'react'
import type { Template } from '../../../../payload-types'
import { FeedItem, FeedToolbar, EmptyFeed } from '@/components/feed/feed-ui'

type Props = {
  templates: Template[]
}

const coverUrl = (template: Template) =>
  typeof template.coverImage === 'object' ? template.coverImage?.url || null : null

export function TemplatesListClient({ templates }: Props) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return templates
    return templates.filter(
      (template) =>
        template.title.toLowerCase().includes(q) || template.description?.toLowerCase().includes(q),
    )
  }, [templates, search])

  return (
    <>
      <FeedToolbar search={search} onSearchChange={setSearch} placeholder="Search..." typeLabel="Template" />
      {filtered.length === 0 ? (
        <EmptyFeed message="No templates match that search." />
      ) : (
        <ol className="feed-list">
          {filtered.map((template) => (
            <FeedItem
              key={template.id}
              href={`/templates/${template.slug}`}
              title={template.title}
              eyebrow={`Template · ${template.loginRequired ? 'Request access' : template.downloadButtonLabel || 'Download'}`}
              description={template.description}
              imageUrl={coverUrl(template)}
              placeholder="TM"
            />
          ))}
        </ol>
      )}
    </>
  )
}
