import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTemplateBySlug } from '@/lib/payload'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Download, Lock, FileText } from 'lucide-react'
import { MediaImage } from '@/components/media-image'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tmpl = await getTemplateBySlug(slug, 2)

  if (!tmpl) {
    return { title: 'Template Not Found' }
  }

  return {
    title: tmpl.title,
    description: tmpl.description || `${tmpl.title} template`,
    openGraph: {
      title: tmpl.title,
      description: tmpl.description || `${tmpl.title} template`,
      ...(tmpl.coverImage &&
        typeof tmpl.coverImage === 'object' &&
        tmpl.coverImage.url && {
          images: [{ url: tmpl.coverImage.url }],
        }),
    },
  }
}

export default async function TemplateDetailPage({ params }: Props) {
  const { slug } = await params
  const tmpl = await getTemplateBySlug(slug, 2)

  if (!tmpl) {
    notFound()
  }

  const coverUrl =
    tmpl.coverImage && typeof tmpl.coverImage === 'object'
      ? tmpl.coverImage.url
      : null

  const fileUrl =
    tmpl.file && typeof tmpl.file === 'object' ? tmpl.file.url : null

  const downloadLabel = tmpl.downloadButtonLabel || 'Download Template'

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Back link */}
        <Link
          href="/templates"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Templates
        </Link>

        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {tmpl.title}
          </h1>
          {tmpl.description && (
            <p className="text-lg text-muted-foreground">{tmpl.description}</p>
          )}
          {tmpl.loginRequired && (
            <Badge variant="secondary" className="flex items-center gap-1 w-fit">
              <Lock className="h-3 w-3" />
              Login Required
            </Badge>
          )}
        </div>

        {/* Cover image */}
        {coverUrl && (
          <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
            <MediaImage src={coverUrl} alt={tmpl.title} priority />
          </div>
        )}

        {/* Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5" />
              Template Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Status</span>
                <p className="font-medium">Available</p>
              </div>
              {fileUrl && (
                <div>
                  <span className="text-muted-foreground">File</span>
                  <p className="font-medium truncate">
                    {(tmpl.file && typeof tmpl.file === 'object' ? tmpl.file.filename : null) || 'File'}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action buttons */}
        <div className="flex gap-4 justify-center">
          {tmpl.loginRequired ? (
            <Button size="lg" disabled>
              <Lock className="h-4 w-4 mr-2" />
              Request Access
            </Button>
          ) : fileUrl ? (
            <a href={fileUrl} download>
              <Button size="lg">
                <Download className="h-4 w-4 mr-2" />
                {downloadLabel}
              </Button>
            </a>
          ) : (
            <Button size="lg" disabled>
              <Download className="h-4 w-4 mr-2" />
              No file available
            </Button>
          )}
        </div>

        {/* Footer */}
        <div className="border-t pt-6">
          <Link href="/templates">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" />
              More Templates
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}