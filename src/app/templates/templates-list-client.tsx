'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import type { Template } from '../../../payload-types'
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
import { Button } from '@/components/ui/button'
import { Search, Download, Lock, FileText, Eye } from 'lucide-react'
import { MediaImage } from '@/components/media-image'

interface Props {
  templates: Template[]
}

export function TemplatesListClient({ templates }: Props) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return templates
    const q = search.toLowerCase()
    return templates.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q)),
    )
  }, [templates, search])

  const getCoverUrl = (t: Template): string | null => {
    if (!t.coverImage) return null
    if (typeof t.coverImage === 'object') {
      return t.coverImage.url || null
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search templates..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-16 space-y-4">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
          <div>
            <h3 className="text-lg font-semibold">No templates found</h3>
            <p className="text-muted-foreground text-sm">
              {search
                ? 'Try a different search term.'
                : 'Templates will appear here once published.'}
            </p>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((t) => {
          const coverUrl = getCoverUrl(t)
          return (
            <Card
              key={t.id}
              className="h-full flex flex-col hover:shadow-md transition-shadow overflow-hidden"
            >
              {coverUrl && (
                <div className="aspect-video relative overflow-hidden bg-muted">
                  <MediaImage src={coverUrl} alt={t.title} />
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{t.title}</CardTitle>
                {t.description && (
                  <CardDescription className="line-clamp-3">
                    {t.description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="flex-1">
                {t.loginRequired && (
                  <Badge variant="secondary" className="flex items-center gap-1 w-fit">
                    <Lock className="h-3 w-3" />
                    Login Required
                  </Badge>
                )}
              </CardContent>
              <CardFooter>
                <div className="flex w-full gap-2">
                  <Link href={`/templates/${t.slug}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </Button>
                  </Link>
                  {t.loginRequired ? (
                    <Button size="sm" disabled className="flex-1">
                      <Lock className="h-4 w-4 mr-1" />
                      Request Access
                    </Button>
                  ) : (
                    <Link href={`/templates/${t.slug}`} className="flex-1">
                      <Button size="sm" className="w-full">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </Link>
                  )}
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      {/* Count */}
      {filtered.length > 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Showing {filtered.length} of {templates.length} template
          {templates.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}