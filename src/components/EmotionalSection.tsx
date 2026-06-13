import { useEffect, useRef } from 'react'
import { gsap } from '../lib/smooth-scroll'

const LINE_A = 'Qualcuno lo ha messo in un cassetto.'
const LINE_B = 'Tu lo metti sulla scrivania.'

export default function EmotionalSection() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return

      gsap.from('.em-word-a', {
        yPercent: 120,
        opacity: 0,
        stagger: 0.05,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%' },
      })
      gsap.from('.em-word-b', {
        yPercent: 120,
        opacity: 0,
        stagger: 0.06,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%' },
        delay: 0.3,
      })
      gsap.from('.em-sub', {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.em-sub', start: 'top 85%' },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[80svh] items-center justify-center overflow-hidden py-24"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-[0.12]"
        src="/video/prodotto-1.mp4"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-transparent to-[var(--bg)]" />

      <div className="page-wrap relative z-10 text-center">
        <h2 className="font-display max-w-4xl mx-auto text-[clamp(2.2rem,5.5vw,4.4rem)] leading-[1.08] font-semibold tracking-tight">
          <span className="block mb-[0.12em]">
            {LINE_A.split(' ').map((w, i) => (
              <span key={i} className="split-word mr-[0.24em]">
                <span className="em-word-a inline-block text-[var(--ink-soft)]">{w}</span>
              </span>
            ))}
          </span>
          <span className="block">
            {LINE_B.split(' ').map((w, i) => (
              <span key={i} className="split-word mr-[0.24em]">
                <span className="em-word-b inline-block text-[var(--ink)]">{w}</span>
              </span>
            ))}
          </span>
        </h2>

        <p className="em-sub mt-9 text-[1.1rem] text-[var(--ink-soft)] max-w-md mx-auto leading-relaxed">
          Il traguardo è tuo. L'oggetto fisico che lo racconta può esserlo anche.
        </p>

        <div className="mt-10">
          <a href="#collezione" className="btn btn-primary">
            Scegli la tua targa
          </a>
        </div>
      </div>
    </section>
  )
}
