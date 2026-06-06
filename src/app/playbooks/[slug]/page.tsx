import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPlaybookBySlug, lexicalToPlainText } from '@/lib/payload'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { RichTextRenderer } from '@/components/rich-text'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, ExternalLink, Wrench, Lightbulb, ListChecks, MessageSquareQuote } from 'lucide-react'
import { MediaImage } from '@/components/media-image'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const pb = await getPlaybookBySlug(slug, 2)

  if (!pb) {
    return { title: 'Playbook Not Found' }
  }

  return {
    title: pb.title,
    description: lexicalToPlainText(pb.problem || pb.solution).slice(0, 160),
    openGraph: {
      title: pb.title,
      description: lexicalToPlainText(pb.problem || pb.solution).slice(0, 160),
      ...(pb.coverImage &&
        typeof pb.coverImage === 'object' &&
        pb.coverImage.url && {
          images: [{ url: pb.coverImage.url }],
        }),
    },
  }
}

export default async function PlaybookDetailPage({ params }: Props) {
  const { slug } = await params
  const pb = await getPlaybookBySlug(slug, 2)

  if (!pb) {
    notFound()
  }

  const coverUrl =
    pb.coverImage && typeof pb.coverImage === 'object'
      ? pb.coverImage.url
      : null

  const diagramUrl =
    pb.diagramImage && typeof pb.diagramImage === 'object'
      ? pb.diagramImage.url
      : null

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Back link */}
        <Link
          href="/playbooks"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Playbooks
        </Link>

        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {pb.title}
          </h1>
          {pb.toolsUsed && pb.toolsUsed.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <Wrench className="h-4 w-4 text-muted-foreground" />
              {pb.toolsUsed.map(
                (t) =>
                  t.tool && (
                    <Badge key={t.id || t.tool} variant="secondary">
                      {t.tool}
                    </Badge>
                  ),
              )}
            </div>
          )}
        </div>

        {/* Cover image */}
        {coverUrl && (
          <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
            <MediaImage src={coverUrl} alt={pb.title} priority />
          </div>
        )}

        {/* Problem */}
        {pb.problem && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                The Problem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <RichTextRenderer content={pb.problem} />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Solution */}
        {pb.solution && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lightbulb className="h-5 w-5 text-green-500" />
                The Solution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <RichTextRenderer content={pb.solution} />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Steps */}
        {pb.steps && pb.steps.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <ListChecks className="h-5 w-5 text-blue-500" />
                Steps
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 list-decimal list-inside">
                {pb.steps.map(
                  (s, i) =>
                    s.step && (
                      <li key={s.id || i} className="text-muted-foreground">
                        {s.step}
                      </li>
                    ),
                )}
              </ol>
            </CardContent>
          </Card>
        )}

        {/* Example Prompt */}
        {pb.examplePrompt && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MessageSquareQuote className="h-5 w-5 text-purple-500" />
                Example Prompt
              </CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg text-sm whitespace-pre-wrap overflow-x-auto">
                {pb.examplePrompt}
              </pre>
            </CardContent>
          </Card>
        )}

        {/* Resource Link */}
        {pb.resourceLink && (
          <div className="text-center">
            <a
              href={pb.resourceLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button>
                <ExternalLink className="h-4 w-4 mr-2" />
                View Resource
              </Button>
            </a>
          </div>
        )}

        {/* Diagram */}
        {diagramUrl && (
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Diagram</h2>
            <div className="relative rounded-lg overflow-hidden bg-muted aspect-video">
              <MediaImage src={diagramUrl} alt={`${pb.title} diagram`} className="object-contain" />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="border-t pt-6">
          <Link href="/playbooks">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" />
              More Playbooks
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}