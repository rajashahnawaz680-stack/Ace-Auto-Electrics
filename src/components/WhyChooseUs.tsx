'use client'

import { Users, Shield, DollarSign, Clock, Heart, Cpu } from 'lucide-react'

const reasons = [
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Our technicians bring over 20 years of hands-on auto electrical experience, handling everything from basic repairs to complex diagnostic challenges.',
    color: '#0052cc',
  },
  {
    icon: Shield,
    title: 'Quality Parts Only',
    description: 'We source premium OEM-grade and reputable aftermarket parts, ensuring your repairs last and come with a full workmanship guarantee.',
    color: '#ff6b00',
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Fair, transparent pricing with no hidden fees. We provide detailed quotes upfront and work to deliver the best value for your budget.',
    color: '#10b981',
  },
  {
    icon: Clock,
    title: 'Fast Service',
    description: 'We understand your vehicle is essential. Our efficient team works to minimise your downtime and get you back on the road as quickly as possible.',
    color: '#8b5cf6',
  },
  {
    icon: Heart,
    title: 'Customer Satisfaction',
    description: 'With 42+ glowing Google reviews, our customers speak for us. We are not happy until you are 100% satisfied with our service.',
    color: '#ef4444',
  },
  {
    icon: Cpu,
    title: 'Latest Diagnostic Equipment',
    description: 'We invest in cutting-edge diagnostic technology to accurately identify faults across all modern vehicle platforms and systems.',
    color: '#0052cc',
  },
]

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="section-padding"
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,82,204,0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-100px',
          left: '-100px',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,0,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="container-custom" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div
            className="badge"
            style={{
              background: 'rgba(0,82,204,0.2)',
              border: '1px solid rgba(0,82,204,0.3)',
              color: '#60a5fa',
              margin: '0 auto 1.25rem',
            }}
          >
            <Shield size={13} />
            Why Choose Us
          </div>
          <h2
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: 'white',
              marginBottom: '1.25rem',
              lineHeight: 1.15,
            }}
          >
            The Ace Auto Electrics{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #0066ff, #ff6b00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Difference
            </span>
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'rgba(255,255,255,0.65)',
              maxWidth: '550px',
              margin: '0 auto',
              lineHeight: 1.75,
            }}
          >
            Choosing the right auto electrician matters. Here&apos;s why thousands of
            Bathurst drivers trust us with their vehicles.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {reasons.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="card-hover"
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px',
                padding: '2rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.borderColor = `${color}40`
                e.currentTarget.style.transform = 'translateY(-6px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: `${color}22`,
                  border: `1.5px solid ${color}44`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                }}
              >
                <Icon size={26} color={color} />
              </div>
              <h3
                style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'white',
                  marginBottom: '0.75rem',
                }}
              >
                {title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.75 }}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
