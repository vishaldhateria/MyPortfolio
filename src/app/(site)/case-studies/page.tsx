import { getPublishedCaseStudies } from '@/lib/payload'
import { CaseStudiesListClient } from './case-studies-list-client'
import { FeedShell } from '@/components/feed/feed-ui'

export const metadata = {
  title: 'Case Studies',
  description: 'Real-world AI project case studies showcasing problems, solutions, and impact.',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getPublishedCaseStudies(1)

  return (
    <FeedShell title="Case Studies" description="Outcome-focused project notes in the same dense browsing system.">
      <CaseStudiesListClient caseStudies={caseStudies} />
    </FeedShell>
  )
}
