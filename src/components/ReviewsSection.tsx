import { useEffect, useRef } from 'react'
import { gsap } from '../lib/smooth-scroll'
import ProductImage from './ProductImage'

import imgFtmoCollab from '../assets/prodotto/Blog___FTMO_X_Funded_Award_Collab.webp'
import imgFtmo from '../assets/prodotto/FTMO_2.webp'

const REVIEWS = [
  {
    initials: 'MR',
    name: 'Marco R.',
    firm: 'FTMO · $100K',
    text: 'Finalmente qualcosa che celebra davvero questo traguardo. Tenerla sulla scrivania ogni mattina è la motivazione che non sapevo di avere.',
  },
  {
    initials: 'LM',
    name: 'Luca M.',
    firm: 'Funded Next · €200K',
    text: "La qualità del plexiglass è incredibile. L'incisione è nitida, il supporto è solido. Vale ogni centesimo — e pensavo di spendere troppo.",
  },
  {
    initials: 'SG',
    name: 'Sara G.',
    firm: 'The5ers · $150K',
    text: "L'ho regalata a mio marito per il suo primo funded. La sua faccia quando l'ha aperta vale tutta la storia.",
  },
  {
    initials: 'AP',
    name: 'Andrea P.',
    firm: 'E8 Funding · €50K',
    text: 'Arrivata in 6 giorni, imballaggio curatissimo. La personalizzazione era esattamente come la volevo — niente errori, nessun compromesso.',
  },
]

export default function ReviewsSection() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return

      gsap.from('.rv-kicker', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 84%' },
      })
      gsap.from('.rv-heading', {
        opacity: 0, y: 26, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.rv-heading', start: 'top 82%' },
      })
      gsap.from('.rv-card:nth-child(odd)', {
        opacity: 0, x: -40, duration: 0.85, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.rv-grid', start: 'top 76%' },
      })
      gsap.from('.rv-card:nth-child(even)', {
        opacity: 0, x: 40, duration: 0.85, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.rv-grid', start: 'top 76%' },
      })
      gsap.from('.rv-partner', {
        opacity: 0, y: 40, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.rv-partner', start: 'top 84%' },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="recensioni" ref={rootRef} className="section-pad overflow-hidden">
      <div className="page-wrap">
        <span className="kicker rv-kicker">Recensioni</span>
        <h2 className="rv-heading font-display mt-6 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.1] font-semibold tracking-tight">
          Cosa dicono i trader.
        </h2>

        <div className="rv-grid mt-14 grid gap-5 sm:grid-cols-2">
          {REVIEWS.map((r, i) => (
            <div key={i} className="rv-card glass-panel flex flex-col gap-5 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--gold-soft)] text-sm font-semibold text-[var(--gold)]">
                  {r.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">{r.name}</p>
                  <p className="text-xs text-[var(--ink-faint)]">{r.firm}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className="text-xs text-[var(--gold)]">★</span>
                  ))}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-soft)]">"{r.text}"</p>
            </div>
          ))}
        </div>

        {/* FTMO Partner */}
        <div className="rv-partner mt-16 overflow-hidden rounded-3xl border border-[var(--gold-line)] bg-[var(--bg-raised)]">
          <div className="grid md:grid-cols-[1.2fr_0.8fr]">
            <div className="p-8 sm:p-12">
              <span className="kicker">Partner ufficiale</span>
              <h3 className="font-display mt-5 text-[clamp(1.5rem,3vw,2.4rem)] font-semibold leading-tight text-[var(--ink)]">
                Collaborazione ufficiale con FTMO.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">
                Anonymous Trading Award è partner ufficiale di FTMO. I trader FTMO ricevono
                supporto dedicato e personalizzazione completa del logo sulla loro targa.
              </p>
              <a href="#collezione" className="btn btn-primary mt-8 inline-flex">
                Configura la tua
              </a>
            </div>
            <div className="relative hidden overflow-hidden md:block">
              <ProductImage
                src={imgFtmoCollab}
                alt="FTMO x Anonymous Trading Award"
                className="h-full w-full"
                showBrand={false}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-raised)] via-transparent to-transparent" />
              <img
                src={imgFtmo}
                alt="FTMO"
                className="absolute bottom-6 right-6 h-10 w-auto object-contain opacity-80"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
