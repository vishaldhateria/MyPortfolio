import type React from 'react'
import Link from 'next/link'
import { Search, SlidersHorizontal, Rss, LayoutList, Network, MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MediaImage } from '@/components/media-image'

type FeedShellProps = {
  title?: string
  description?: string
  children: React.ReactNode
}

export function FeedShell({ title, description, children }: FeedShellProps) {
  return (
    <div className="feed-shell">
      {(title || description) && (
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
  placeholder?: string
  typeLabel?: string
  sortLabel?: string
  rssHref?: string
  rightSlot?: React.ReactNode
}

export function FeedToolbar({
  search,
  onSearchChange,
  placeholder = 'Search...',
  typeLabel = 'Type...',
  sortLabel = 'Newest first',
  rssHref = '/rss.xml',
  rightSlot,
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label className="feed-search">
        <Search aria-hidden="true" size={13} />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={placeholder}
        />
      </label>
      <button className="feed-select" type="button">
        {typeLabel}
        <SlidersHorizontal aria-hidden="true" size={12} />
      </button>
      <button className="feed-select" type="button">
        {sortLabel}
        <SlidersHorizontal aria-hidden="true" size={12} />
      </button>
      <div className="feed-view-toggle" aria-label="View controls">
        <button type="button" aria-label="List view">
          <LayoutList size={13} />
        </button>
        <button type="button" aria-label="Graph view">
          <Network size={13} />
        </button>
      </div>
      <Link className="feed-rss" href={rssHref}>
        <Rss size={12} />
        RSS
      </Link>
      {rightSlot}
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
        <MoreHorizontal className="feed-more" aria-hidden="true" size={15} />
      </Link>
    </li>
  )
}

export function EmptyFeed({ message }: { message: string }) {
  return <div className="feed-empty">{message}</div>
}
