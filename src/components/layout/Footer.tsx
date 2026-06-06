import Link from 'next/link'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="flex items-center justify-between gap-3">
        <p>&copy; {new Date().getFullYear()} AI Hero-style content feed</p>
        <Link href="/contact" className="text-[#8b8b8b] hover:text-white">
          Contact
        </Link>
      </div>
    </footer>
  )
}
