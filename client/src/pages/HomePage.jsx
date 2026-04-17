import Hero from '../components/Hero'
import StatsBar from '../components/StatsBar'
import ServicesSection from '../components/ServicesSection'
import WhyUs from '../components/WhyUs'
import Testimonials from '../components/Testimonials'
import CTABanner from '../components/CTABanner'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <StatsBar />
      <ServicesSection />
      <WhyUs />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  )
}
