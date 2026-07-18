import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import About from '@/components/About'
import ServicesGrid from '@/components/ServicesGrid'
import WhyChooseUs from '@/components/WhyChooseUs'
import Process from '@/components/Process'
import Testimonials from '@/components/Testimonials'
import Gallery from '@/components/Gallery'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <ServicesGrid />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Contact />
    </>
  )
}
