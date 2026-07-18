import type { Metadata } from 'next'
import Contact from '@/components/Contact'
import FAQ from '@/components/FAQ'
import { Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us | Ace Auto Electrics Bathurst | Book an Appointment',
  description: 'Contact Ace Auto Electrics in Bathurst NSW. Book your auto electrical appointment online or call (02) 6331 4219. Located at 84 Havannah Street, Bathurst. Open Mon–Fri 8am–5pm.',
}

export default function ContactPage() {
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
            background: 'radial-gradient(circle at 30% 50%, rgba(0,82,204,0.3), transparent 60%), radial-gradient(circle at 70% 50%, rgba(255,107,0,0.2), transparent 60%)',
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
            <Phone size={13} />
            Get In Touch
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
            Book Your{' '}
            <span style={{ background: 'linear-gradient(135deg, #0066ff, #ff6b00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Appointment
            </span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', maxWidth: '550px', margin: '0 auto', lineHeight: 1.75 }}>
            Get your vehicle booked in with Bathurst&apos;s most trusted auto electricians today.
          </p>
        </div>
      </section>

      <Contact />
      <FAQ />
    </>
  )
}
