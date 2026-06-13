import { useEffect, useRef } from 'react'
import { gsap } from '../lib/smooth-scroll'
import ProductImage from './ProductImage'

import imgMain from '../assets/prodotto/Graded_shop_the_french_trader-20.webp'
import imgDetail from '../assets/prodotto/Comm.C_001-1.webp'

const POINTS = [
  { label: 'Plexiglass acrilico 8–10mm', desc: 'Spesso, pesante, premium. Non il plexiglass sottile dei gadget da fiera.' },
  { label: 'Incisione laser sub-millimetrica', desc: 'Ogni carattere inciso con precisione chirurgica. Non stampato — inciso.' },
  { label: 'Supporto in acciaio spazzolato', desc: 'Presente nelle versioni Premium ed Elite. Stabile, freddo al tatto, durevole.' },
  { label: 'Imballaggio su misura', desc: 'Spugna sagomata, scatola rigida. Arriva come un regalo di lusso.' },
]

export default function QualitySection() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return

      gsap.from('.qs-kicker', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 84%' },
      })
      gsap.from('.qs-heading', {
        opacity: 0, y: 26, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.qs-heading', start: 'top 82%' },
      })
      gsap.from('.qs-point', {
        opacity: 0, x: 36, stagger: 0.13, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: '.qs-list', start: 'top 78%' },
      })

      gsap.to('.qs-img-main', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('.qs-img-detail', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={rootRef} className="section-pad overflow-hidden">
      <div className="page-wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Images — stacked on mobile, side-by-side positioning on desktop */}
        <div className="relative h-[340px] sm:h-[440px] lg:h-[580px]">
          <div className="qs-img-main absolute inset-0 overflow-hidden rounded-3xl">
            <ProductImage src={imgMain} alt="Qualità prodotto" className="h-full w-full" />
          </div>
          <div className="qs-img-detail glass-panel absolute -bottom-6 -right-4 h-36 w-28 overflow-hidden rounded-2xl border border-[var(--gold-line)] shadow-2xl sm:-right-6 sm:h-52 sm:w-40">
            <ProductImage src={imgDetail} alt="Dettaglio incisione" className="h-full w-full" />
          </div>
        </div>

        <div>
          <span className="kicker qs-kicker">Qualità e materiali</span>
          <h2 className="qs-heading font-display mt-6 text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.12] font-semibold tracking-tight text-balance">
            Costruita per durare quanto il tuo traguardo.
          </h2>

          <ul className="qs-list mt-10 space-y-7">
            {POINTS.map((p, i) => (
              <li key={i} className="qs-point flex gap-5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold)]" />
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">{p.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
