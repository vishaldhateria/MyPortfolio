'use client'

import { useMemo, useState } from 'react'
import type { CaseStudy } from '../../../../payload-types'
import { FeedItem, FeedToolbar, EmptyFeed } from '@/components/feed/feed-ui'
import { lexicalToPlainText } from '@/lib/rich-text'

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

type Props = {
  caseStudies: CaseStudy[]
}

const coverUrl = (caseStudy: CaseStudy) =>
  typeof caseStudy.coverImage === 'object' ? caseStudy.coverImage?.url || null : null

export function CaseStudiesListClient({ caseStudies }: Props) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return caseStudies
    return caseStudies.filter(
      (caseStudy) =>
        caseStudy.projectName.toLowerCase().includes(q) ||
        lexicalToPlainText(caseStudy.problem).toLowerCase().includes(q) ||
        lexicalToPlainText(caseStudy.solution).toLowerCase().includes(q) ||
        caseStudy.techStack?.some((tech) => tech.tech?.toLowerCase().includes(q)),
    )
  }, [caseStudies, search])

  return (
    <>
      <FeedToolbar search={search} onSearchChange={setSearch} placeholder="Search..." typeLabel="Case study" />
      {filtered.length === 0 ? (
        <EmptyFeed message="No case studies match that search." />
      ) : (
        <ol className="feed-list">
          {filtered.map((caseStudy) => {
            const tech = caseStudy.techStack?.map((item) => item.tech).filter(Boolean).slice(0, 3)
            return (
              <FeedItem
                key={caseStudy.id}
                href={`/case-studies/${caseStudy.slug}`}
                title={caseStudy.projectName}
                eyebrow={`Case Study · ${formatDate(caseStudy.createdAt)}`}
                description={lexicalToPlainText(caseStudy.impact).slice(0, 150)}
                imageUrl={coverUrl(caseStudy)}
                placeholder="CS"
              >
                {tech && tech.length > 0 && (
                  <div className="feed-tags">
                    {tech.map((item) => (
                      <span key={item}>#{item}</span>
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
