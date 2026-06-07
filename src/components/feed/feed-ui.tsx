import type React from 'react'
import Link from 'next/link'
import {
  ChevronDown,
  LayoutList,
  MoreHorizontal,
  Network,
  Rss,
  Search,
} from 'lucide-react'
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
        <div className="sr-only">
          {title && <h1>{title}</h1>}
          {description && <p>{description}</p>}
        </div>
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
  rightSlot?: React.ReactNode
}

export function FeedToolbar({
  search,
  onSearchChange,
  placeholder = 'Search...',
  typeLabel = 'Type...',
  sortLabel = 'Newest first',
  rightSlot,
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar" aria-label="Post filters">
      <label className="feed-search">
        <Search aria-hidden="true" size={16} />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={placeholder}
        />
      </label>
      <button className="feed-select" type="button">
        <span>{typeLabel}</span>
        <ChevronDown aria-hidden="true" size={15} />
      </button>
      <button className="feed-select" type="button">
        <span>{sortLabel}</span>
        <ChevronDown aria-hidden="true" size={15} />
      </button>
      <div className="feed-view-toggle" aria-label="View controls">
        <button type="button" aria-label="List view">
          <LayoutList size={16} />
        </button>
        <button type="button" aria-label="Graph view">
          <Network size={16} />
        </button>
      </div>
      <Link className="feed-rss" href="/api/articles" aria-label="RSS feed">
        <Rss size={15} />
        <span>RSS</span>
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
    <li className="feed-list-item">
      <Link className="feed-item group" href={href}>
        <span className="feed-hover-gradient" aria-hidden="true" />
        <span className="feed-hover-bg" aria-hidden="true" />
        <span className="feed-item-inner">
          <span className={cn('feed-thumb', !imageUrl && 'feed-thumb-placeholder')}>
            {imageUrl ? (
              <MediaImage src={imageUrl} alt={imageAlt || title} />
            ) : (
              <span>{placeholder || title.slice(0, 2).toUpperCase()}</span>
            )}
          </span>
          <span className="feed-copy">
            <span className="feed-eyebrow">{eyebrow}</span>
            <span className="feed-title">{title}</span>
            {description && <span className="feed-description">{description}</span>}
            {children}
          </span>
          <MoreHorizontal className="feed-more" aria-hidden="true" size={20} />
        </span>
      </Link>
    </li>
  )
}

export function EmptyFeed({ message }: { message: string }) {
  return <div className="feed-empty">{message}</div>
}
