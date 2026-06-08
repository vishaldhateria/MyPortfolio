import Link from 'next/link'
import { Search, Rss, LayoutList, Network, MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MediaImage } from '@/components/media-image'

type FeedShellProps = {
  title?: string
  description?: string
  children: React.ReactNode
  showIntro?: boolean
}

export function FeedShell({ title, description, children, showIntro = false }: FeedShellProps) {
  return (
    <div className="feed-shell">
      {showIntro && (title || description) && (
        <section className="feed-intro">
          {title && <h1>{title}</h1>}
          {description && <p>{description}</p>}
        </section>
      )}
      {children}
    </div>
  )
}

type FeedToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  type?: string
  onTypeChange?: (value: string) => void
  sort?: string
  onSortChange?: (value: string) => void
  types?: string[]
  typeLabel?: string
  placeholder?: string
  rssHref?: string
}

export function FeedToolbar({
  search,
  onSearchChange,
  type = 'all',
  onTypeChange = () => {},
  sort = 'newest',
  onSortChange = () => {},
  types = [],
  typeLabel = 'Type...',
  placeholder = 'Search...',
  rssHref = '/rss.xml',
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label className="feed-search">
        <Search aria-hidden="true" size={18} />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={placeholder}
        />
      </label>
      <label className="feed-select-wrap">
        <select value={type} onChange={(event) => onTypeChange(event.target.value)} aria-label="Filter by type">
          <option value="all">{typeLabel}</option>
          {types.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="feed-select-wrap feed-sort-wrap">
        <select value={sort} onChange={(event) => onSortChange(event.target.value)} aria-label="Sort posts">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="az">A-Z</option>
        </select>
      </label>
      <div className="feed-view-toggle" aria-label="View controls">
        <button type="button" aria-label="List view">
          <LayoutList size={18} />
        </button>
        <button type="button" aria-label="Graph view">
          <Network size={18} />
        </button>
      </div>
      <Link className="feed-rss" href={rssHref} aria-label="RSS feed">
        <Rss size={18} />
        <span>RSS</span>
      </Link>
    </div>
  )
}

type FeedItemProps = {
  href: string
  title: string
  eyebrow: string
  description?: string | null
  imageUrl?: string | null
  imageAlt?: string
  placeholder?: string
  children?: React.ReactNode
}

export function FeedItem({
  href,
  title,
  eyebrow,
  description,
  imageUrl,
  imageAlt,
  placeholder,
  children,
}: FeedItemProps) {
  return (
    <li>
      <Link className="feed-item" href={href}>
        <div className={cn('feed-thumb', !imageUrl && 'feed-thumb-placeholder')}>
          {imageUrl ? (
            <MediaImage src={imageUrl} alt={imageAlt || title} />
          ) : (
            <span>{placeholder || title.slice(0, 2).toUpperCase()}</span>
          )}
        </div>
        <div className="feed-copy">
          <p className="feed-eyebrow">{eyebrow}</p>
          <h3>{title}</h3>
          {description && <p className="feed-description">{description}</p>}
          {children}
        </div>
        <MoreHorizontal className="feed-more" aria-hidden="true" size={20} />
      </Link>
    </li>
  )
}

export function EmptyFeed({ message }: { message: string }) {
  return <div className="feed-empty">{message}</div>
}
