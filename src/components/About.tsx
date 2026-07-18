import { CheckCircle2, Award, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const highlights = [
  'Over 20 years of specialised auto electrical experience in Bathurst',
  'Fully qualified and licensed auto electricians',
  'Latest diagnostic equipment and technology',
  'All major brands and vehicle types serviced',
  'Transparent pricing with no hidden charges',
  'Servicing cars, 4WDs, trucks, and commercial fleets',
]

export default function About() {
  return (
    <section id="about" className="section-padding" style={{ background: 'white' }}>
      <div className="container-custom">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Image side */}
          <div style={{ position: 'relative' }}>
            {/* Main image */}
            <div
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 30px 80px rgba(0,52,120,0.2)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop"
                alt="Auto electrician at work in Bathurst"
                style={{ width: '100%', height: '480px', objectFit: 'cover', display: 'block' }}
              />
              {/* Overlay gradient */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(26,26,46,0.4), transparent)',
                }}
              />
            </div>

            {/* Floating badge */}
            <div
              style={{
                position: 'absolute',
                top: '2rem',
                left: '-1.5rem',
                background: 'white',
                borderRadius: '16px',
                padding: '1.25rem 1.5rem',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                border: '1px solid rgba(0,82,204,0.1)',
              }}
            >
              <div
                style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '2.25rem',
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, #0052cc, #ff6b00)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1,
                }}
              >
                20+
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500, marginTop: '0.25rem' }}>
                Years of<br />Excellence
              </div>
            </div>

            {/* Bottom stat */}
            <div
              style={{
                position: 'absolute',
                bottom: '2rem',
                right: '-1.5rem',
                background: 'linear-gradient(135deg, #0052cc, #0066ff)',
                borderRadius: '16px',
                padding: '1.25rem 1.5rem',
                boxShadow: '0 20px 60px rgba(0,82,204,0.4)',
                color: 'white',
              }}
            >
              <div
                style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '2rem',
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                5,000+
              </div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.85)', fontWeight: 500, marginTop: '0.25rem' }}>
                Vehicles<br />Serviced
              </div>
            </div>

            {/* Award icon */}
            <div
              style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #ff6b00, #ff8c00)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 30px rgba(255,107,0,0.4)',
              }}
            >
              <Award size={28} color="white" />
            </div>
          </div>

          {/* Content side */}
          <div>
            <div className="badge">
              <Award size={13} fill="#0052cc" />
              About Ace Auto Electrics
            </div>
            <h2
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: '#1a1a2e',
                marginBottom: '1.25rem',
                lineHeight: 1.2,
              }}
            >
              Bathurst&apos;s Premier Auto Electrical{' '}
              <span className="gradient-text-blue">Workshop</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              Founded in Bathurst over 20 years ago, Ace Auto Electrics has grown to become the Central West&apos;s most trusted name in auto electrical services. We&apos;ve built our reputation on one simple principle: doing the job right the first time.
            </p>
            <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              Our team of fully licensed and experienced technicians are equipped with the latest diagnostic tools and a genuine passion for getting you back on the road safely. Whether it&apos;s your family car, 4WD, truck, or commercial fleet, we treat every vehicle with the same level of care and professionalism.
            </p>

            {/* Highlights */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.25rem' }}>
              {highlights.map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <CheckCircle2 size={18} color="#0052cc" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#374151', fontSize: '0.92rem', lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn-blue">
              Learn More About Us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
