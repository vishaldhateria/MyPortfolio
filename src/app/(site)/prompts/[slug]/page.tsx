import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPromptBySlug } from '@/lib/payload'
import { CopyPromptButton } from './copy-prompt-button'
import { MediaImage } from '@/components/media-image'
import type { Metadata } from 'next'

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
      ...(prompt.coverImage &&
        typeof prompt.coverImage === 'object' &&
        prompt.coverImage.url && {
          images: [{ url: prompt.coverImage.url }],
        }),
    },
  }
}

export default async function PromptDetailPage({ params }: Props) {
  const { slug } = await params
  const prompt = await getPromptBySlug(slug, 1)

  if (!prompt) {
    notFound()
  }

  const coverUrl =
    prompt.coverImage && typeof prompt.coverImage === 'object' ? prompt.coverImage.url : null

  return (
    <div className="aihero-page">
      <Link href="/prompts" className="detail-back">
        ← Prompts
      </Link>

      <div className="detail-header">
        <p className="detail-eyebrow">{prompt.category || 'Prompt'}</p>
        <h1 className="detail-title">{prompt.title}</h1>
        {prompt.description && <p className="detail-excerpt">{prompt.description}</p>}
        {prompt.tags && prompt.tags.length > 0 && (
          <div className="detail-tags">
            {prompt.tags.map(
              (tag) =>
                tag.tag && (
                  <span key={tag.id || tag.tag} className="detail-tag">
                    #{tag.tag}
                  </span>
                ),
            )}
          </div>
        )}
      </div>

      {coverUrl && (
        <div className="detail-cover">
          <MediaImage src={coverUrl} alt={prompt.title} priority />
        </div>
      )}

      <div className="detail-section">
        <div className="detail-section-header">Prompt</div>
        <div className="detail-section-body" style={{ padding: 0 }}>
          <pre className="detail-code">{prompt.promptText}</pre>
        </div>
      </div>

      <div className="detail-actions">
        <CopyPromptButton promptText={prompt.promptText} />
      </div>

      <div style={{ marginTop: 12 }}>
        <Link href="/prompts" className="detail-back">
          ← Back to Prompts
        </Link>
      </div>
    </div>
  )
}
