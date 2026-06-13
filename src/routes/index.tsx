import { createFileRoute } from '@tanstack/react-router'
import { useSmoothScroll } from '../lib/smooth-scroll'
import Hero from '../components/Hero'
import TrustBar from '../components/TrustBar'
import ProblemSection from '../components/ProblemSection'
import CollectionSection from '../components/CollectionSection'
import HowItWorks from '../components/HowItWorks'
import QualitySection from '../components/QualitySection'
import EmotionalSection from '../components/EmotionalSection'
import ReviewsSection from '../components/ReviewsSection'
import FAQSection from '../components/FAQSection'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  useSmoothScroll()

  return (
    <main>
      <Hero />
      <TrustBar />
      <ProblemSection />
      <CollectionSection />
      <HowItWorks />
      <QualitySection />
      <EmotionalSection />
      <ReviewsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
