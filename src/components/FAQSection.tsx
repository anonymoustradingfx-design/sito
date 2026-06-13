import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/smooth-scroll'

const FAQS = [
  {
    q: 'Quanto tempo ci vuole per ricevere la targa?',
    a: 'Produciamo e spediamo in 5–7 giorni lavorativi dalla conferma dell\'ordine. Per spedizioni internazionali aggiungere 2–3 giorni.',
  },
  {
    q: 'Posso personalizzare il testo?',
    a: 'Sì. Puoi inserire il tuo nome, la prop firm, l\'importo del conto e qualsiasi messaggio personale. La targa è completamente su misura.',
  },
  {
    q: 'Supportate tutte le prop firm?',
    a: 'Sì. FTMO, Funded Next, The5ers, E8 Funding, TopStep e tutte le principali prop firm. Se la tua non è nell\'elenco, contattaci — ci adattiamo.',
  },
  {
    q: 'Che materiali usate?',
    a: 'Plexiglass acrilico di fascia alta, 8mm nella versione Standard e 10mm nelle versioni Premium ed Elite. L\'incisione è al laser, non stampata. Il supporto Elite è in alluminio anodizzato.',
  },
  {
    q: 'Qual è la politica di reso?',
    a: 'Se non sei soddisfatto al 100%, offriamo una ri-produzione gratuita o il rimborso completo entro 30 giorni dalla ricezione.',
  },
  {
    q: 'Fate spedizioni internazionali?',
    a: 'Sì, spediamo in tutta Europa. Spedizione gratuita sopra i €100.',
  },
]

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)

  const toggle = () => {
    const el = bodyRef.current
    if (!el) return

    if (!open) {
      gsap.fromTo(el, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.44, ease: 'power3.out' })
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.36, ease: 'power3.in' })
    }
    setOpen(!open)
  }

  return (
    <div className={`faq-item border-b border-[var(--line)] last:border-b-0`} style={{ '--i': index } as React.CSSProperties}>
      <button
        onClick={toggle}
        className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-[var(--gold)]"
        aria-expanded={open}
      >
        <span className="text-[0.95rem] font-medium text-[var(--ink)] leading-snug">{q}</span>
        <span
          className="shrink-0 text-[var(--gold)] transition-transform duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          +
        </span>
      </button>

      <div ref={bodyRef} style={{ height: 0, overflow: 'hidden', opacity: 0 }}>
        <p className="pb-6 text-sm leading-relaxed text-[var(--ink-soft)]">{a}</p>
      </div>
    </div>
  )
}

export default function FAQSection() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return

      gsap.from('.faq-kicker', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 84%' },
      })
      gsap.from('.faq-heading', {
        opacity: 0, y: 26, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.faq-heading', start: 'top 82%' },
      })
      gsap.from('.faq-item', {
        opacity: 0,
        y: 18,
        stagger: 0.07,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.faq-list', start: 'top 78%' },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="faq" ref={rootRef} className="section-pad overflow-hidden">
      <div className="page-wrap max-w-3xl">
        <span className="kicker faq-kicker">FAQ</span>
        <h2 className="faq-heading font-display mt-6 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.1] font-semibold tracking-tight">
          Domande frequenti.
        </h2>

        <div className="faq-list mt-12 divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-raised)] px-8">
          {FAQS.map((f, i) => (
            <FAQItem key={i} q={f.q} a={f.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
