import { useEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { gsap } from '../lib/smooth-scroll'
import { PRODUCT_LIST } from '../lib/products'
import ProductImage from './ProductImage'
import MagneticBtn from './MagneticBtn'

export default function CollectionSection() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return

      gsap.from('.col-kicker', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 84%' },
      })
      gsap.from('.col-heading', {
        opacity: 0, y: 28, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.col-heading', start: 'top 82%' },
      })
      gsap.from('.col-card', {
        clipPath: 'inset(100% 0 0 0 round 24px)',
        opacity: 0,
        stagger: 0.16,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.col-grid', start: 'top 76%' },
      })

      // Card image parallax on hover
      document.querySelectorAll<HTMLElement>('.col-card').forEach(card => {
        const img = card.querySelector<HTMLElement>('.col-card-img')
        if (!img) return

        card.addEventListener('mousemove', (e: MouseEvent) => {
          const rect = card.getBoundingClientRect()
          const rx = ((e.clientY - rect.top) / rect.height - 0.5) * 10
          const ry = ((e.clientX - rect.left) / rect.width - 0.5) * -10
          gsap.to(card, { rotateX: rx, rotateY: ry, duration: 0.5, ease: 'power2.out', transformPerspective: 800 })
          gsap.to(img, { scale: 1.06, duration: 0.5, ease: 'power2.out' })
        })

        card.addEventListener('mouseleave', () => {
          gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'elastic.out(1, 0.6)' })
          gsap.to(img, { scale: 1, duration: 0.5, ease: 'power2.out' })
        })
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="collezione" ref={rootRef} className="section-pad overflow-hidden">
      <div className="page-wrap">
        <span className="kicker col-kicker">La collezione</span>
        <h2 className="col-heading font-display mt-6 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.1] font-semibold tracking-tight">
          Scegli la tua targa.
        </h2>

        <div className="col-grid mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_LIST.map((p, i) => (
            <div
              key={i}
              className={`col-card group glass-panel relative flex flex-col overflow-hidden rounded-3xl ${
                p.highlight ? 'border-[var(--gold-line)] shadow-[0_0_60px_-20px_rgba(201,165,103,0.25)]' : ''
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {p.tag && (
                <span className="absolute left-4 top-4 z-10 rounded-full bg-[var(--gold)] px-3 py-1 text-[0.65rem] font-semibold tracking-[0.14em] text-[#14110a] uppercase">
                  {p.tag}
                </span>
              )}

              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-card)]">
                <div className="col-card-img h-full w-full transition-transform duration-500">
                  <ProductImage
                    src={p.images[0]}
                    alt={p.name}
                    className="h-full w-full"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--ink)]">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{p.desc}</p>
                </div>

                <div className="mt-auto flex items-center justify-between gap-3">
                  <span className="font-display text-xl font-semibold text-[var(--gold)]">
                    Da €{p.price}
                  </span>
                  <MagneticBtn>
                    <Link
                      to="/prodotto/$slug"
                      params={{ slug: p.slug }}
                      className={`btn btn-sm ${p.highlight ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Configura
                    </Link>
                  </MagneticBtn>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-[var(--ink-faint)]">
          Ogni targa è incisa su misura — nome, prop firm, importo del conto, messaggio personalizzato.
        </p>
      </div>
    </section>
  )
}
