import { AuthorityStrip } from '../components/home/AuthorityStrip'
import { BrandIntro } from '../components/home/BrandIntro'
import { ContactPreview } from '../components/home/ContactPreview'
import { Differentials } from '../components/home/Differentials'
import { ExperienceSection } from '../components/home/ExperienceSection'
import { FAQ } from '../components/home/FAQ'
import { FeaturedServices } from '../components/home/FeaturedServices'
import { FinalCTA } from '../components/home/FinalCTA'
import { Hero } from '../components/home/Hero'
import { MobileBookingBar } from '../components/home/MobileBookingBar'
import { ResultsGallery } from '../components/home/ResultsGallery'
import { WhatsAppFloat } from '../components/home/WhatsAppFloat'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <Header />
      <Hero />
      <AuthorityStrip />
      <BrandIntro />
      <FeaturedServices />
      <Differentials />
      <ResultsGallery />
      <ExperienceSection />
      <FAQ />
      <FinalCTA />
      <ContactPreview />
      <Footer />
      <WhatsAppFloat />
      <MobileBookingBar />
    </main>
  )
}
