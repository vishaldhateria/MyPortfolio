import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudyBySlug, lexicalToPlainText } from '@/lib/payload'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { RichTextRenderer } from '@/components/rich-text'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Lightbulb, BarChart3, Code2, Monitor } from 'lucide-react'
import { MediaImage } from '@/components/media-image'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cs = await getCaseStudyBySlug(slug, 2)

  if (!cs) {
    return { title: 'Case Study Not Found' }
  }

  return {
    title: cs.projectName,
    description: lexicalToPlainText(cs.problem || cs.solution).slice(0, 160),
    openGraph: {
      title: cs.projectName,
      description: lexicalToPlainText(cs.problem || cs.solution).slice(0, 160),
      ...(cs.coverImage &&
        typeof cs.coverImage === 'object' &&
        cs.coverImage.url && {
          images: [{ url: cs.coverImage.url }],
        }),
    },
  }
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params
  const cs = await getCaseStudyBySlug(slug, 2)

  if (!cs) {
    notFound()
  }

  const coverUrl =
    cs.coverImage && typeof cs.coverImage === 'object'
      ? cs.coverImage.url
      : null

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Back link */}
        <Link
          href="/case-studies"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Case Studies
        </Link>

        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {cs.projectName}
          </h1>
          {cs.techStack && cs.techStack.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <Code2 className="h-4 w-4 text-muted-foreground" />
              {cs.techStack.map(
                (t) =>
                  t.tech && (
                    <Badge key={t.id || t.tech} variant="secondary">
                      {t.tech}
                    </Badge>
                  ),
              )}
            </div>
          )}
        </div>

        {/* Cover image */}
        {coverUrl && (
          <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
            <MediaImage src={coverUrl} alt={cs.projectName} priority />
          </div>
        )}

        {/* Problem */}
        {cs.problem && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                The Problem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <RichTextRenderer content={cs.problem} />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Solution */}
        {cs.solution && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lightbulb className="h-5 w-5 text-green-500" />
                The Solution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <RichTextRenderer content={cs.solution} />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Impact */}
        {cs.impact && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="h-5 w-5 text-blue-500" />
                Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <RichTextRenderer content={cs.impact} />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Screenshots */}
        {cs.screenshots && cs.screenshots.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              Screenshots
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {cs.screenshots.map(
                (s) =>
                  s.screenshot &&
                  typeof s.screenshot === 'object' &&
                  s.screenshot.url && (
                    <div
                      key={s.id || s.screenshot.url}
                      className="relative rounded-lg overflow-hidden bg-muted aspect-video"
                    >
                      <MediaImage
                        src={s.screenshot.url}
                        alt={s.screenshot.alt || `${cs.projectName} screenshot`}
                      />
                    </div>
                  ),
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="border-t pt-6">
          <Link href="/case-studies">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" />
              More Case Studies
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}