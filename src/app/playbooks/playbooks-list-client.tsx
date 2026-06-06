'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import type { Playbook } from '../../../payload-types'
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
import { Search, BookOpen, ExternalLink, Wrench } from 'lucide-react'
import { MediaImage } from '@/components/media-image'

interface Props {
  playbooks: Playbook[]
}

export function PlaybooksListClient({ playbooks }: Props) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return playbooks
    const q = search.toLowerCase()
    return playbooks.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        lexicalToPlainText(p.problem).toLowerCase().includes(q) ||
        lexicalToPlainText(p.solution).toLowerCase().includes(q) ||
        (p.toolsUsed &&
          p.toolsUsed.some((t) => t.tool?.toLowerCase().includes(q))),
    )
  }, [playbooks, search])

  const getCoverUrl = (pb: Playbook): string | null => {
    if (!pb.coverImage) return null
    if (typeof pb.coverImage === 'object') {
      return pb.coverImage.url || null
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search playbooks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-16 space-y-4">
          <BookOpen className="h-12 w-12 mx-auto text-muted-foreground" />
          <div>
            <h3 className="text-lg font-semibold">No playbooks found</h3>
            <p className="text-muted-foreground text-sm">
              {search
                ? 'Try a different search term.'
                : 'Playbooks will appear here once published.'}
            </p>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((pb) => {
          const coverUrl = getCoverUrl(pb)
          const problemText = lexicalToPlainText(pb.problem).slice(0, 200)
          const solutionText = lexicalToPlainText(pb.solution).slice(0, 200)

          return (
            <Link key={pb.id} href={`/playbooks/${pb.slug}`}>
              <Card className="h-full flex flex-col hover:shadow-md transition-shadow overflow-hidden">
                {coverUrl && (
                  <div className="aspect-video relative overflow-hidden bg-muted">
                    <MediaImage src={coverUrl} alt={pb.title} />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{pb.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 flex-1">
                  {problemText && (
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                        Problem
                      </p>
                      <CardDescription className="line-clamp-2">
                        {problemText}
                      </CardDescription>
                    </div>
                  )}
                  {solutionText && (
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                        Solution
                      </p>
                      <CardDescription className="line-clamp-2">
                        {solutionText}
                      </CardDescription>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <div className="flex items-center gap-2 flex-wrap w-full">
                    {pb.toolsUsed && pb.toolsUsed.length > 0 && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Wrench className="h-3 w-3" />
                        {pb.toolsUsed
                          .map((t) => t.tool)
                          .filter(Boolean)
                          .join(', ')}
                      </div>
                    )}
                    {(pb.resourceLink || pb.examplePrompt) && (
                      <div className="ml-auto">
                        <Badge variant="outline" className="text-xs">
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Resources
                        </Badge>
                      </div>
                    )}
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
          Showing {filtered.length} of {playbooks.length} playbook
          {playbooks.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}