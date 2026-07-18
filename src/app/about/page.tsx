import type { Metadata } from 'next'
import About from '@/components/About'
import WhyChooseUs from '@/components/WhyChooseUs'
import Testimonials from '@/components/Testimonials'
import { Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | Ace Auto Electrics Bathurst NSW',
  description: 'Learn about Ace Auto Electrics - Bathurst\'s most trusted auto electrical specialists for over 20 years. Qualified technicians, quality parts, and exceptional service. Call (02) 6331 4219.',
}

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section
        style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0d2954 100%)',
          paddingTop: '10rem',
          paddingBottom: '5rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0, right: 0, bottom: 0, left: 0,
            backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
          }}
        />
        <div style={{ position: 'relative', zIndex: 10 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(255,107,0,0.2)',
              border: '1px solid rgba(255,107,0,0.3)',
              color: '#ff8c00',
              padding: '0.4rem 1.1rem',
              borderRadius: '50px',
              fontSize: '0.78rem',
              fontWeight: 600,
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            <Award size={13} />
            About Us
          </div>
          <h1
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
              fontWeight: 900,
              color: 'white',
              lineHeight: 1.1,
              marginBottom: '1.25rem',
            }}
          >
            Bathurst&apos;s Most Trusted{' '}
            <span style={{ background: 'linear-gradient(135deg, #0066ff, #ff6b00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Auto Electricians
            </span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', maxWidth: '580px', margin: '0 auto', lineHeight: 1.75 }}>
            Over 20 years of serving Bathurst and the Central West with honest, professional auto electrical services.
          </p>
        </div>
      </section>

      <About />
      <WhyChooseUs />
      <Testimonials />
    </>
  )
}
