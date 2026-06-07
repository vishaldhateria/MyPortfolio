import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTemplateBySlug } from '@/lib/payload'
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
    tmpl.coverImage && typeof tmpl.coverImage === 'object' ? tmpl.coverImage.url : null

  const fileUrl =
    tmpl.file && typeof tmpl.file === 'object' ? tmpl.file.url : null

  const downloadLabel = tmpl.downloadButtonLabel || 'Download Template'

  return (
    <div className="aihero-page">
      <Link href="/templates" className="detail-back">
        ← Templates
      </Link>

      <div className="detail-header">
        <p className="detail-eyebrow">
          Template{tmpl.loginRequired ? ' · Login Required' : ''}
        </p>
        <h1 className="detail-title">{tmpl.title}</h1>
        {tmpl.description && <p className="detail-excerpt">{tmpl.description}</p>}
      </div>

      {coverUrl && (
        <div className="detail-cover">
          <MediaImage src={coverUrl} alt={tmpl.title} priority />
        </div>
      )}

      {fileUrl && (
        <div className="detail-section">
          <div className="detail-section-header">File</div>
          <div className="detail-section-body">
            <p style={{ margin: 0, color: '#686868', fontSize: 11 }}>
              {(tmpl.file && typeof tmpl.file === 'object' ? tmpl.file.filename : null) || 'File available for download'}
            </p>
          </div>
        </div>
      )}

      <div className="detail-actions">
        {tmpl.loginRequired ? (
          <button type="button" className="detail-btn" disabled>
            🔒 Request Access
          </button>
        ) : fileUrl ? (
          <a href={fileUrl} download className="detail-btn detail-btn-primary">
            ↓ {downloadLabel}
          </a>
        ) : (
          <button type="button" className="detail-btn" disabled>
            No file available
          </button>
        )}
      </div>

      <div style={{ marginTop: 12 }}>
        <Link href="/templates" className="detail-back">
          ← Back to Templates
        </Link>
      </div>
    </div>
  )
}
