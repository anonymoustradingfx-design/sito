import { useEffect, useRef } from 'react'
import { gsap } from '../lib/smooth-scroll'
import MagneticBtn from './MagneticBtn'

export default function CTASection() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return

      gsap.from('.cta-inner', {
        scale: 0.92, opacity: 0, duration: 1.1, ease: 'power4.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 78%' },
      })
      gsap.from('.cta-word', {
        yPercent: 115, opacity: 0, stagger: 0.05, duration: 1.05, ease: 'power4.out',
        scrollTrigger: { trigger: '.cta-heading', start: 'top 80%' },
        delay: 0.1,
      })
      gsap.from('.cta-sub', {
        opacity: 0, y: 20, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-sub', start: 'top 86%' },
      })
      gsap.from('.cta-btns', {
        opacity: 0, y: 24, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-btns', start: 'top 88%' },
      })
      gsap.from('.cta-trust', {
        opacity: 0, y: 16, stagger: 0.08, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-trust', start: 'top 90%' },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const heading = 'Il tuo traguardo merita un posto in prima fila.'

  return (
    <section ref={rootRef} className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[600px] -translate-y-1/2 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,rgba(201,165,103,0.11),transparent_72%)]" />

      <div className="cta-inner page-wrap relative z-10 flex flex-col items-center text-center">
        <span className="kicker">Non aspettare</span>

        <h2 className="cta-heading font-display mt-6 max-w-3xl text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[1.08] font-semibold tracking-tight text-balance">
          {heading.split(' ').map((w, i) => (
            <span key={i} className="split-word mr-[0.22em]">
              <span className="cta-word inline-block">{w}</span>
            </span>
          ))}
        </h2>

        <p className="cta-sub mt-7 max-w-lg text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
          Ogni giorno che passa il tuo conto funded rimane un PDF. Cambia la storia
          oggi — la tua targa è pronta a essere incisa.
        </p>

        <div className="cta-btns mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticBtn>
            <a href="#collezione" className="btn btn-primary">
              Configura la tua targa
            </a>
          </MagneticBtn>
          <MagneticBtn>
            <a href="#come-funziona" className="btn btn-ghost">
              Come funziona
            </a>
          </MagneticBtn>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {['✓ Spedizione in 5–7 giorni', '✓ Soddisfatti o ri-produzione gratuita', '✓ 12+ prop firm supportate'].map((t, i) => (
            <span key={i} className="cta-trust text-[0.75rem] tracking-[0.08em] text-[var(--ink-faint)] uppercase">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
