import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/smooth-scroll'

const ITEMS = [
  'Conto Funded',
  'Payout Verificati',
  'FTMO',
  'Milestone Raggiunte',
  'Trader Certificati',
  'Risultati Reali',
]

export default function TrustBar() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      gsap.set('.trust-track', { opacity: reduceMotion ? 1 : 0 })

      gsap.to('.trust-track', {
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 88%' },
      })

      if (!reduceMotion) {
        gsap.to('.trust-track', {
          xPercent: -50,
          duration: 30,
          ease: 'none',
          repeat: -1,
        })
      }
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const loop = [...ITEMS, ...ITEMS]

  return (
    <section ref={rootRef} className="relative border-y border-[var(--line)] py-10">
      <div className="page-wrap mb-6 flex items-center justify-center">
        <p className="max-w-xl text-center text-sm tracking-[0.01em] text-[var(--ink-soft)]">
          Qualunque sia la prop firm che ti ha dato fiducia, il traguardo è tuo —
          e merita di essere celebrato.
        </p>
      </div>
      <div className="overflow-hidden">
        <div className="trust-track flex w-max items-center gap-12 will-change-transform">
          {loop.map((item, i) => (
            <span
              key={i}
              className="font-display flex items-center gap-12 text-lg tracking-[0.08em] whitespace-nowrap text-[var(--ink-faint)] uppercase sm:text-xl"
            >
              {item}
              <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
