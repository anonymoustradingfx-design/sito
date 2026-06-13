import { useEffect, useRef } from 'react'
import { gsap } from '../lib/smooth-scroll'

const BAD = [
  'Nascosto in una cartella download',
  'Invisibile a chi entra nel tuo studio',
  'Sparisce dalla memoria in pochi giorni',
  'Non racconta nessun traguardo reale',
]

const GOOD = [
  'Sulla scrivania, ogni mattina',
  'Visibile a chiunque — senza spiegazioni',
  'Dura per sempre, cresce con te',
  'Racconta chi sei senza dire una parola',
]

const STATS = [
  { v: 340, suffix: '+', l: 'trader premiati' },
  { v: 12, suffix: '+', l: 'prop firm supportate' },
  { v: 4.9, suffix: '', l: 'rating medio ★' },
]

function animateCounter(el: HTMLElement, target: number, suffix: string, decimals = 0) {
  gsap.fromTo(
    { val: 0 },
    { val: target },
    {
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: function () {
        el.textContent = this.targets()[0].val.toFixed(decimals) + suffix
      },
    },
  )
}

export default function ProblemSection() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return

      gsap.from('.ps-kicker', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 84%' },
      })
      gsap.from('.ps-word', {
        yPercent: 115, opacity: 0, stagger: 0.04, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.ps-heading', start: 'top 80%' },
      })
      gsap.from('.ps-sub', {
        opacity: 0, y: 20, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.ps-sub', start: 'top 86%' },
      })
      gsap.from('.ps-card', {
        opacity: 0, y: 48, stagger: 0.16, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: '.ps-grid', start: 'top 78%' },
      })

      // Counter animation on stats
      const statEls = document.querySelectorAll<HTMLElement>('.ps-stat-val')
      gsap.from('.ps-stat', {
        opacity: 0, y: 24, stagger: 0.1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ps-stats',
          start: 'top 88%',
          onEnter: () => {
            statEls.forEach((el, i) => {
              const s = STATS[i]
              animateCounter(el, s.v, s.suffix, s.v % 1 !== 0 ? 1 : 0)
            })
          },
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const heading = 'Il tuo conto funded vale migliaia. Il PDF no.'

  return (
    <section ref={rootRef} className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(201,165,103,0.07),transparent_70%)] blur-3xl" />

      <div className="page-wrap">
        <span className="kicker ps-kicker">Il problema</span>

        <h2 className="ps-heading font-display mt-6 max-w-3xl text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.1] font-semibold tracking-tight text-balance">
          {heading.split(' ').map((w, i) => (
            <span key={i} className="split-word mr-[0.22em]">
              <span className="ps-word inline-block">{w}</span>
            </span>
          ))}
        </h2>

        <p className="ps-sub mt-6 max-w-xl text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
          Mesi di disciplina. Drawdown studiati. Un traguardo che pochissimi raggiungono.
          La celebrazione? Un file che nessuno vedrà mai.
        </p>

        <div className="ps-grid mt-14 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] sm:grid-cols-[1fr_1px_1fr]">
          <div className="ps-card bg-[var(--bg-raised)] p-8 sm:p-10">
            <p className="mb-1 text-[0.68rem] font-semibold tracking-[0.24em] text-[var(--ink-faint)] uppercase">
              Il PDF
            </p>
            <ul className="mt-6 space-y-4">
              {BAD.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[var(--ink-soft)]">
                  <span className="mt-0.5 shrink-0 text-[var(--ink-faint)]">✕</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden bg-[var(--line)] sm:block" />

          <div className="ps-card bg-[var(--bg-raised)] p-8 sm:p-10">
            <p className="mb-1 text-[0.68rem] font-semibold tracking-[0.24em] text-[var(--gold)] uppercase">
              La Targa
            </p>
            <ul className="mt-6 space-y-4">
              {GOOD.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[var(--ink-soft)]">
                  <span className="mt-0.5 shrink-0 text-[var(--gold)]">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ps-stats mt-8 grid grid-cols-3 divide-x divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)]">
          {STATS.map((s, i) => (
            <div key={i} className="ps-stat px-4 py-8 text-center sm:px-8">
              <p
                className="ps-stat-val font-display text-[clamp(1.5rem,3.2vw,2.4rem)] font-semibold text-[var(--gold)]"
              >
                0{s.suffix}
              </p>
              <p className="mt-1 text-[0.68rem] tracking-[0.1em] text-[var(--ink-faint)] uppercase">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
