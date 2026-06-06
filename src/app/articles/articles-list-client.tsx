'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import type { Article } from '../../../payload-types'
import { getExcerpt, lexicalToPlainText } from '@/lib/rich-text'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, Calendar, FileText } from 'lucide-react'
import { MediaImage } from '@/components/media-image'

interface Props {
  articles: Article[]
}

export function ArticlesListClient({ articles }: Props) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set<string>()
    articles.forEach((a) => {
      if (a.category) cats.add(a.category)
    })
    return Array.from(cats).sort()
  }, [articles])

  // Filter
  const filtered = useMemo(() => {
    let result = articles
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          (a.excerpt && a.excerpt.toLowerCase().includes(q)) ||
          lexicalToPlainText(a.content).toLowerCase().includes(q) ||
          (a.tags && a.tags.some((t) => t.tag?.toLowerCase().includes(q))),
      )
    }
    if (selectedCategory) {
      result = result.filter((a) => a.category === selectedCategory)
    }
    return result
  }, [articles, search, selectedCategory])

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getCoverUrl = (article: Article): string | null => {
    if (!article.coverImage) return null
    if (typeof article.coverImage === 'object') {
      return article.coverImage.url || null
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === null ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(null)}
          >
            All
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() =>
                setSelectedCategory(selectedCategory === cat ? null : cat)
              }
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-16 space-y-4">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
          <div>
            <h3 className="text-lg font-semibold">No articles found</h3>
            <p className="text-muted-foreground text-sm">
              {search || selectedCategory
                ? 'Try adjusting your search or filter.'
                : 'Articles will appear here once published.'}
            </p>
          </div>
        </div>
      )}

      {/* Article Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => {
          const coverUrl = getCoverUrl(article)
          const excerpt = getExcerpt(article.content, article.excerpt, 160)
          return (
            <Link key={article.id} href={`/articles/${article.slug}`}>
              <Card className="h-full flex flex-col hover:shadow-md transition-shadow overflow-hidden">
                {coverUrl && (
                  <div className="aspect-video relative overflow-hidden bg-muted">
                    <MediaImage src={coverUrl} alt={article.title} />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2 flex-wrap">
                    {article.category && (
                      <Badge variant="secondary">{article.category}</Badge>
                    )}
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(article.createdAt)}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                  {excerpt && (
                    <CardDescription className="line-clamp-3">
                      {excerpt}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardFooter className="mt-auto">
                  <div className="flex items-center gap-2 flex-wrap">
                    {article.tags &&
                      article.tags.map(
                        (t) =>
                          t.tag && (
                            <Badge key={t.id || t.tag} variant="outline">
                              {t.tag}
                            </Badge>
                          ),
                      )}
                  </div>
                </CardFooter>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Result count */}
      {filtered.length > 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Showing {filtered.length} of {articles.length} article
          {articles.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}