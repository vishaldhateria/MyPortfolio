import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPromptBySlug } from '@/lib/payload'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, MessageSquareQuote } from 'lucide-react'
import type { Metadata } from 'next'
import { CopyPromptButton } from './copy-prompt-button'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const prompt = await getPromptBySlug(slug, 1)

  if (!prompt) {
    return { title: 'Prompt Not Found' }
  }

  return {
    title: prompt.title,
    description: prompt.description || `AI prompt: ${prompt.title}`,
    openGraph: {
      title: prompt.title,
      description: prompt.description || `AI prompt: ${prompt.title}`,
    },
  }
}

export default async function PromptDetailPage({ params }: Props) {
  const { slug } = await params
  const prompt = await getPromptBySlug(slug, 1)

  if (!prompt) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <Link
          href="/prompts"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Prompts
        </Link>

        <div className="space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            {prompt.category && <Badge>{prompt.category}</Badge>}
            {prompt.tags?.map(
              (tag) =>
                tag.tag && (
                  <Badge key={tag.id || tag.tag} variant="secondary">
                    {tag.tag}
                  </Badge>
                ),
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {prompt.title}
          </h1>
          {prompt.description && (
            <p className="text-lg text-muted-foreground">{prompt.description}</p>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageSquareQuote className="h-5 w-5" />
              Prompt
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <pre className="bg-muted p-4 rounded-lg text-sm whitespace-pre-wrap overflow-x-auto leading-relaxed">
              {prompt.promptText}
            </pre>
            <CopyPromptButton promptText={prompt.promptText} />
          </CardContent>
        </Card>

        <div className="border-t pt-6">
          <Link href="/prompts">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" />
              More Prompts
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
