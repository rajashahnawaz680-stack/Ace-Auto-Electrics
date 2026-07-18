import type { Metadata } from 'next'
import ServicesGrid from '@/components/ServicesGrid'
import Contact from '@/components/Contact'
import { Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Auto Electrical Services | Ace Auto Electrics Bathurst',
  description: 'Complete auto electrical services in Bathurst NSW. Battery replacement, diagnostics, air conditioning, wiring repairs, 4WD accessories & fleet maintenance. Call (02) 6331 4219.',
}

export default function ServicesPage() {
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
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            backgroundImage: `url('https://images.unsplash.com/photo-1486754735734-325b5831c3ad?q=80&w=2070&auto=format&fit=crop')`,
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
              background: 'rgba(0,82,204,0.2)',
              border: '1px solid rgba(0,82,204,0.3)',
              color: '#60a5fa',
              padding: '0.4rem 1.1rem',
              borderRadius: '50px',
              fontSize: '0.78rem',
              fontWeight: 600,
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            <Zap size={13} />
            Auto Electrical Services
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
            Our Comprehensive{' '}
            <span style={{ background: 'linear-gradient(135deg, #0066ff, #ff6b00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Services
            </span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', maxWidth: '550px', margin: '0 auto', lineHeight: 1.75 }}>
            From a simple battery check to complex fault finding, we cover it all.
          </p>
        </div>
      </section>

      <ServicesGrid />
      <Contact />
    </>
  )
}
