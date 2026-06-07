import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPlaybookBySlug } from '@/lib/payload'
import { lexicalToPlainText } from '@/lib/rich-text'
import { RichTextRenderer } from '@/components/rich-text'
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
    pb.coverImage && typeof pb.coverImage === 'object' ? pb.coverImage.url : null

  const diagramUrl =
    pb.diagramImage && typeof pb.diagramImage === 'object' ? pb.diagramImage.url : null

  return (
    <div className="aihero-page">
      <Link href="/playbooks" className="detail-back">
        ← Playbooks
      </Link>

      <div className="detail-header">
        <p className="detail-eyebrow">Playbook</p>
        <h1 className="detail-title">{pb.title}</h1>
        {pb.toolsUsed && pb.toolsUsed.length > 0 && (
          <div className="detail-tags">
            {pb.toolsUsed.map(
              (t) =>
                t.tool && (
                  <span key={t.id || t.tool} className="detail-tag">
                    {t.tool}
                  </span>
                ),
            )}
          </div>
        )}
      </div>

      {coverUrl && (
        <div className="detail-cover">
          <MediaImage src={coverUrl} alt={pb.title} priority />
        </div>
      )}

      {pb.problem && (
        <div className="detail-section">
          <div className="detail-section-header">The Problem</div>
          <div className="detail-section-body">
            <RichTextRenderer content={pb.problem} />
          </div>
        </div>
      )}

      {pb.solution && (
        <div className="detail-section">
          <div className="detail-section-header">The Solution</div>
          <div className="detail-section-body">
            <RichTextRenderer content={pb.solution} />
          </div>
        </div>
      )}

      {pb.steps && pb.steps.length > 0 && (
        <div className="detail-section">
          <div className="detail-section-header">Steps</div>
          <div className="detail-section-body">
            <ol style={{ paddingLeft: 16, margin: 0 }}>
              {pb.steps.map(
                (s, i) =>
                  s.step && (
                    <li key={s.id || i} style={{ marginBottom: 6, color: '#8a8a8a', fontSize: 12 }}>
                      {s.step}
                    </li>
                  ),
              )}
            </ol>
          </div>
        </div>
      )}

      {pb.examplePrompt && (
        <div className="detail-section">
          <div className="detail-section-header">Example Prompt</div>
          <div className="detail-section-body" style={{ padding: 0 }}>
            <pre className="detail-code">{pb.examplePrompt}</pre>
          </div>
        </div>
      )}

      {pb.resourceLink && (
        <div className="detail-actions">
          <a
            href={pb.resourceLink}
            target="_blank"
            rel="noopener noreferrer"
            className="detail-btn detail-btn-primary"
          >
            View Resource ↗
          </a>
        </div>
      )}

      {diagramUrl && (
        <div className="detail-section" style={{ marginTop: 8 }}>
          <div className="detail-section-header">Diagram</div>
          <div className="detail-cover" style={{ margin: 0, border: 0 }}>
            <MediaImage src={diagramUrl} alt={`${pb.title} diagram`} className="object-contain" />
          </div>
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <Link href="/playbooks" className="detail-back">
          ← Back to Playbooks
        </Link>
      </div>
    </div>
  )
}
