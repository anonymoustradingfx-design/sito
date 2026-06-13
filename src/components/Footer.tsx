const FOOTER_LINKS = [
  { href: '#collezione', label: 'Collezione' },
  { href: '#come-funziona', label: 'Come funziona' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#faq', label: 'FAQ' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-[var(--line)] py-16">
      <div className="page-wrap flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-sm tracking-[0.28em] text-[var(--ink)] uppercase">
            Anonymous <span className="text-[var(--gold)]">Trading</span> Award
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">
            Trasformiamo i traguardi dei trader funded in oggetti fisici da
            esporre — targhe in plexiglass premium, incise su misura.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-10 gap-y-3 text-sm">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="page-wrap mt-14 flex flex-col items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-xs text-[var(--ink-faint)] sm:flex-row">
        <p className="m-0">&copy; {year} Anonymous Trading Award. Tutti i diritti riservati.</p>
        <p className="m-0 italic">Per chi non si accontenta di un PDF.</p>
      </div>
    </footer>
  )
}
