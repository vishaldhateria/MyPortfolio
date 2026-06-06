import Link from 'next/link'

const navLinks = [
  { href: '/articles', label: 'Learn' },
  { href: '/playbooks', label: 'Live' },
  { href: '/prompts', label: 'Browse all' },
]

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-brand" aria-label="AI Content home">
          <span className="site-brand-mark">AI</span>
          <span>Hero</span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
