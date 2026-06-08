'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const learnLinks = [
  { href: '/articles', label: 'Posts', description: 'Articles and field notes' },
  { href: '/playbooks', label: 'Playbooks', description: 'Step-by-step workflows' },
  { href: '/prompts', label: 'Prompts', description: 'Copy-ready AI prompts' },
]

const liveLinks = [
  { href: '/templates', label: 'Templates', description: 'Downloadable resources' },
  { href: '/case-studies', label: 'Case Studies', description: 'Project breakdowns' },
  { href: '/contact', label: 'Contact', description: 'Request access or help' },
]

function MenuButton({ label, items }: { label: string; items: typeof learnLinks }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div className="site-menu" ref={ref}>
      <button
        type="button"
        className="site-menu-trigger"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <div className="site-menu-panel" role="menu">
          {items.map((item) => (
            <Link key={item.href} href={item.href} role="menuitem" onClick={() => setOpen(false)}>
              <span>{item.label}</span>
              <small>{item.description}</small>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-brand" aria-label="AI Content home">
          <span className="site-brand-logo" aria-hidden="true" />
          <span className="site-brand-text"><strong>AI</strong><span>Hero</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          <MenuButton label="Learn" items={learnLinks} />
          <MenuButton label="Live" items={liveLinks} />
          <Link className="site-nav-link" href="/articles">Browse all</Link>
        </nav>
        <nav className="site-user-nav" aria-label="User navigation">
          <Link href="/contact">Newsletter</Link>
          <Link href="/admin/login">Log In</Link>
        </nav>
      </div>
    </header>
  )
}
