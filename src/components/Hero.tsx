import { useEffect, useRef } from 'react'
import { gsap } from '../lib/smooth-scroll'
import ProductScene from './ProductScene'

const HEADLINE = 'Il tuo conto funded merita più di un PDF.'

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(
          ['.hero-kicker', '.hero-word > span', '.hero-sub', '.hero-cta', '.hero-visual'],
          { clearProps: 'all' },
        )
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.set('.hero-word > span', { yPercent: 115, opacity: 0 })
        .set(['.hero-kicker', '.hero-sub', '.hero-cta', '.hero-visual'], { opacity: 0, y: 26 })
        .to('.hero-kicker', { opacity: 1, y: 0, duration: 0.7 }, 0.1)
        .to('.hero-word > span', { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.045 }, 0.24)
        .to('.hero-sub', { opacity: 1, y: 0, duration: 0.8 }, '-=0.55')
        .to('.hero-cta', { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
        .to('.hero-visual', { opacity: 1, y: 0, duration: 1.3, ease: 'power4.out' }, 0.4)
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const words = HEADLINE.split(' ')

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      <div className="pointer-events-none absolute -top-44 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,165,103,0.16),transparent_68%)] blur-2xl" />

      <div className="page-wrap relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div>
          <span className="kicker hero-kicker">Anonymous Trading Award</span>

          <h1 className="font-display text-balance mt-6 max-w-xl text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.06] font-semibold tracking-tight text-[var(--ink)]">
            {words.map((word, i) => (
              <span key={i} className="split-word hero-word mr-[0.28em]">
                <span>{word}</span>
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-7 max-w-md text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
            Targhe in plexiglass premium incise su misura: trasformiamo il tuo
            traguardo da trader funded in un oggetto fisico da esporre — non
            l'ennesimo certificato chiuso in un PDF.
          </p>

          <div className="hero-cta mt-9 flex flex-wrap items-center gap-4">
            <a href="#collezione" className="btn btn-primary">
              Scopri la collezione
            </a>
            <a href="#come-funziona" className="btn btn-ghost">
              Come funziona
            </a>
          </div>
        </div>

        <div className="hero-visual relative h-[420px] sm:h-[520px] lg:h-[620px]">
          <ProductScene />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.66rem] tracking-[0.32em] text-[var(--ink-faint)] uppercase sm:flex">
        <span>Scorri</span>
        <span className="h-10 w-px bg-gradient-to-b from-[var(--gold)] to-transparent" />
      </div>
    </section>
  )
}
