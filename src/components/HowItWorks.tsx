import { useEffect, useRef } from 'react'
import { gsap } from '../lib/smooth-scroll'

const STEPS = [
  {
    n: '01',
    title: 'Scegli il formato',
    desc: 'Standard, Premium o Elite. Indica la prop firm, il conto e il tuo nome. Ci pensiamo noi per tutto il resto.',
  },
  {
    n: '02',
    title: 'Personalizziamo',
    desc: 'Incidiamo al laser ogni dettaglio. Ogni targa viene controllata a mano prima di essere imballata.',
  },
  {
    n: '03',
    title: 'La ricevi a casa',
    desc: 'Packaging premium, consegna in 5–7 giorni lavorativi. Garantita al 100% — o la rifacciamo.',
  },
]

export default function HowItWorks() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return

      gsap.from('.hiw-kicker', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 84%' },
      })
      gsap.from('.hiw-heading', {
        opacity: 0, y: 26, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.hiw-heading', start: 'top 82%' },
      })

      gsap.fromTo(
        '.hiw-line-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hiw-steps',
            start: 'top 72%',
            end: 'bottom 80%',
            scrub: 1.2,
          },
        },
      )

      gsap.from('.hiw-step', {
        opacity: 0,
        y: 40,
        stagger: 0.18,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.hiw-steps', start: 'top 74%' },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="come-funziona" ref={rootRef} className="section-pad overflow-hidden">
      <div className="page-wrap">
        <span className="kicker hiw-kicker">Come funziona</span>
        <h2 className="hiw-heading font-display mt-6 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.1] font-semibold tracking-tight">
          Tre passi. Niente di più.
        </h2>

        <div className="hiw-steps relative mt-16">
          <div className="absolute left-[calc(16.66%+1rem)] right-[calc(16.66%+1rem)] top-6 hidden h-px bg-[var(--line)] md:block">
            <div
              className="hiw-line-fill h-full origin-left bg-gradient-to-r from-[var(--gold)] to-[var(--gold-bright)]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={i} className="hiw-step flex flex-col items-center text-center md:items-start md:text-left">
                <div className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--gold-line)] bg-[var(--bg-card)] text-[var(--gold)]">
                  <span className="font-display text-xs font-semibold tracking-[0.1em]">{s.n}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--ink)]">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
