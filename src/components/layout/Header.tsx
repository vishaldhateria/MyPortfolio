import Link from 'next/link'

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="site-brand" aria-label="AIHero">
        <span className="site-brand-glyph" aria-hidden="true">◆</span>
        <span>AI</span>
        <span>Hero</span>
      </Link>
      <nav className="site-nav" aria-label="Main">
        <button type="button">Learn</button>
        <button type="button">Live</button>
        <Link href="/articles">Browse all</Link>
      </nav>
      <nav className="site-user-nav" aria-label="User navigation">
        <Link href="/contact">Newsletter</Link>
        <Link href="/admin">Log In</Link>
      </nav>
    </header>
  )
}
