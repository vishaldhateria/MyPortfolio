import { getPublishedCaseStudies } from '@/lib/payload'
import { CaseStudiesListClient } from './case-studies-list-client'

export const metadata = {
  title: 'Case Studies',
  description:
    'Real-world AI project case studies showcasing problems, solutions, and impact.',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getPublishedCaseStudies(1)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Case Studies</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world examples of AI projects — from problem to solution to
            measurable impact.
          </p>
        </div>
        <CaseStudiesListClient caseStudies={caseStudies} />
      </div>
    </div>
  )
}