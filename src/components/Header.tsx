import { Link } from '@tanstack/react-router'
import logoSrc from '../assets/logo.png'

const NAV_LINKS = [
  { href: '#collezione', label: 'Collezione' },
  { href: '#come-funziona', label: 'Come funziona' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[rgba(10,10,12,0.62)] backdrop-blur-xl">
      <nav className="page-wrap flex items-center justify-between gap-3 py-4 sm:gap-6">
        <Link to="/" className="shrink-0">
          <img src={logoSrc} alt="Anonymous Trading Award" className="h-10 w-auto sm:h-14" />
        </Link>

        <div className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <a href="#collezione" className="btn btn-primary btn-sm shrink-0">
          Acquista ora
        </a>
      </nav>
    </header>
  )
}
