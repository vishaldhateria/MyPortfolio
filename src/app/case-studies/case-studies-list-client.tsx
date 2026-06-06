'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import type { CaseStudy } from '../../../payload-types'
import { lexicalToPlainText } from '@/lib/rich-text'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Search, Briefcase, BarChart3 } from 'lucide-react'
import { MediaImage } from '@/components/media-image'

interface Props {
  caseStudies: CaseStudy[]
}

export function CaseStudiesListClient({ caseStudies }: Props) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return caseStudies
    const q = search.toLowerCase()
    return caseStudies.filter(
      (cs) =>
        cs.projectName.toLowerCase().includes(q) ||
        lexicalToPlainText(cs.problem).toLowerCase().includes(q) ||
        lexicalToPlainText(cs.solution).toLowerCase().includes(q) ||
        (cs.techStack &&
          cs.techStack.some((t) => t.tech?.toLowerCase().includes(q))),
    )
  }, [caseStudies, search])

  const getCoverUrl = (cs: CaseStudy): string | null => {
    if (!cs.coverImage) return null
    if (typeof cs.coverImage === 'object') {
      return cs.coverImage.url || null
    }
    return null
  }

  const getImpactText = (cs: CaseStudy): string => {
    const text = lexicalToPlainText(cs.impact)
    return text.length > 120 ? text.slice(0, 120) + '...' : text
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search case studies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-16 space-y-4">
          <Briefcase className="h-12 w-12 mx-auto text-muted-foreground" />
          <div>
            <h3 className="text-lg font-semibold">No case studies found</h3>
            <p className="text-muted-foreground text-sm">
              {search
                ? 'Try a different search term.'
                : 'Case studies will appear here once published.'}
            </p>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cs) => {
          const coverUrl = getCoverUrl(cs)
          const impactText = getImpactText(cs)

          return (
            <Link key={cs.id} href={`/case-studies/${cs.slug}`}>
              <Card className="h-full flex flex-col hover:shadow-md transition-shadow overflow-hidden">
                {coverUrl && (
                  <div className="aspect-video relative overflow-hidden bg-muted">
                    <MediaImage src={coverUrl} alt={cs.projectName} />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{cs.projectName}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 flex-1">
                  {cs.techStack && cs.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {cs.techStack.map(
                        (t) =>
                          t.tech && (
                            <Badge key={t.id || t.tech} variant="secondary" className="text-xs">
                              {t.tech}
                            </Badge>
                          ),
                      )}
                    </div>
                  )}
                  {impactText && (
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1">
                        <BarChart3 className="h-3 w-3" />
                        Impact
                      </p>
                      <CardDescription className="line-clamp-3">
                        {impactText}
                      </CardDescription>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>Case Study</span>
                  </div>
                </CardFooter>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Count */}
      {filtered.length > 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Showing {filtered.length} of {caseStudies.length} case stud
          {caseStudies.length !== 1 ? 'ies' : 'y'}
        </p>
      )}
    </div>
  )
}