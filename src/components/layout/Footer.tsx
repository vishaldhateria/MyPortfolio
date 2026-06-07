import Link from 'next/link'

export function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} AIHero-style content system</span>
      <nav aria-label="Footer">
        <Link href="/articles">Posts</Link>
        <Link href="/contact">Newsletter</Link>
        <Link href="/admin">Log In</Link>
      </nav>
    </footer>
  )
}
