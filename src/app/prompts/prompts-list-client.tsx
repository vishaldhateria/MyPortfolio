'use client'

import { useState, useMemo } from 'react'
import type { Prompt } from '../../../payload-types'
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
import { Search, Copy, Check, Terminal } from 'lucide-react'
import { toast } from 'sonner'

interface Props {
  prompts: Prompt[]
}

export function PromptsListClient({ prompts }: Props) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const categories = useMemo(() => {
    const cats = new Set<string>()
    prompts.forEach((p) => {
      if (p.category) cats.add(p.category)
    })
    return Array.from(cats).sort()
  }, [prompts])

  const filtered = useMemo(() => {
    let result = prompts
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q)) ||
          p.promptText.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.tag?.toLowerCase().includes(q))),
      )
    }
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory)
    }
    return result
  }, [prompts, search, selectedCategory])

  const handleCopy = async (prompt: Prompt) => {
    try {
      await navigator.clipboard.writeText(prompt.promptText)
      setCopiedId(prompt.id)
      toast.success('Prompt copied to clipboard!')
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      toast.error('Failed to copy to clipboard.')
    }
  }

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search prompts..."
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
          <Terminal className="h-12 w-12 mx-auto text-muted-foreground" />
          <div>
            <h3 className="text-lg font-semibold">No prompts found</h3>
            <p className="text-muted-foreground text-sm">
              {search || selectedCategory
                ? 'Try adjusting your search or filter.'
                : 'Prompts will appear here once published.'}
            </p>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((prompt) => (
          <Card
            key={prompt.id}
            className="flex flex-col hover:shadow-md transition-shadow"
          >
            <CardHeader>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                {prompt.category && (
                  <Badge variant="secondary">{prompt.category}</Badge>
                )}
              </div>
              <CardTitle className="text-lg">{prompt.title}</CardTitle>
              {prompt.description && (
                <CardDescription className="line-clamp-2">
                  {prompt.description}
                </CardDescription>
              )}
            </CardHeader>
            <CardContent className="flex-1">
              <div className="bg-muted rounded-lg p-3 text-sm font-mono line-clamp-4 whitespace-pre-wrap">
                {prompt.promptText}
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {prompt.tags &&
                  prompt.tags.map(
                    (t) =>
                      t.tag && (
                        <Badge key={t.id || t.tag} variant="outline" className="text-xs">
                          {t.tag}
                        </Badge>
                      ),
                  )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(prompt)}
              >
                {copiedId === prompt.id ? (
                  <>
                    <Check className="h-4 w-4 mr-1" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Count */}
      {filtered.length > 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Showing {filtered.length} of {prompts.length} prompt
          {prompts.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}