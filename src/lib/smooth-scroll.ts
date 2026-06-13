import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Lenis e ScrollTrigger devono condividere lo stesso ciclo RAF — altrimenti
 * sfasano di 1-2 frame e i pin/trigger "tremano" durante lo scroll.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const syncLenis = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(syncLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(syncLenis)
      lenis.destroy()
    }
  }, [])
}

export { gsap, ScrollTrigger }
