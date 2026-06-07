import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudyBySlug } from '@/lib/payload'
import { lexicalToPlainText } from '@/lib/rich-text'
import { RichTextRenderer } from '@/components/rich-text'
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
    cs.coverImage && typeof cs.coverImage === 'object' ? cs.coverImage.url : null

  return (
    <div className="aihero-page">
      <Link href="/case-studies" className="detail-back">
        ← Case Studies
      </Link>

      <div className="detail-header">
        <p className="detail-eyebrow">Case Study</p>
        <h1 className="detail-title">{cs.projectName}</h1>
        {cs.techStack && cs.techStack.length > 0 && (
          <div className="detail-tags">
            {cs.techStack.map(
              (t) =>
                t.tech && (
                  <span key={t.id || t.tech} className="detail-tag">
                    {t.tech}
                  </span>
                ),
            )}
          </div>
        )}
      </div>

      {coverUrl && (
        <div className="detail-cover">
          <MediaImage src={coverUrl} alt={cs.projectName} priority />
        </div>
      )}

      {cs.problem && (
        <div className="detail-section">
          <div className="detail-section-header">The Problem</div>
          <div className="detail-section-body">
            <RichTextRenderer content={cs.problem} />
          </div>
        </div>
      )}

      {cs.solution && (
        <div className="detail-section">
          <div className="detail-section-header">The Solution</div>
          <div className="detail-section-body">
            <RichTextRenderer content={cs.solution} />
          </div>
        </div>
      )}

      {cs.impact && (
        <div className="detail-section">
          <div className="detail-section-header">Impact</div>
          <div className="detail-section-body">
            <RichTextRenderer content={cs.impact} />
          </div>
        </div>
      )}

      {cs.screenshots && cs.screenshots.length > 0 && (
        <div className="detail-section">
          <div className="detail-section-header">Screenshots</div>
          <div className="detail-section-body">
            <div className="detail-screenshots">
              {cs.screenshots.map(
                (s) =>
                  s.screenshot &&
                  typeof s.screenshot === 'object' &&
                  s.screenshot.url && (
                    <div key={s.id || s.screenshot.url} className="detail-screenshot">
                      <MediaImage
                        src={s.screenshot.url}
                        alt={s.screenshot.alt || `${cs.projectName} screenshot`}
                      />
                    </div>
                  ),
              )}
            </div>
          </div>
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <Link href="/case-studies" className="detail-back">
          ← Back to Case Studies
        </Link>
      </div>
    </div>
  )
}
