import { Phone, Calendar, Star, Shield, Clock, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('https://images.unsplash.com/photo-1486754735734-325b5831c3ad?q=80&w=2070&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      {/* Dark Overlay */}
      <div className="hero-overlay" style={{ position: 'absolute', inset: 0 }} />

      {/* Decorative gradient orbs */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,82,204,0.3) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '5%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,0,0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="container-custom" style={{ position: 'relative', zIndex: 10, padding: '8rem 1.5rem 5rem' }}>
        <div style={{ maxWidth: '750px' }}>
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(255,107,0,0.2)',
              border: '1px solid rgba(255,107,0,0.4)',
              color: '#ff8c00',
              padding: '0.4rem 1.1rem',
              borderRadius: '50px',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '1.75rem',
            }}
          >
            <Star size={13} fill="#ff8c00" />
            42+ 5-Star Google Reviews · Bathurst NSW
          </div>

          {/* Main Headline */}
          <h1
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              fontWeight: 900,
              color: 'white',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em',
            }}
          >
            Bathurst&apos;s Trusted{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #0066ff, #ff6b00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Auto Electrical
            </span>{' '}
            Specialists
          </h1>

          {/* Subheading */}
          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'rgba(255,255,255,0.82)',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
              maxWidth: '600px',
            }}
          >
            Professional Auto Electrical Repairs, Diagnostics, Air Conditioning
            and Battery Solutions for all vehicles in Bathurst and the Central West.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
            <a href="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}>
              <Calendar size={18} />
              Book Now
            </a>
            <a href="tel:+61263314219" className="btn-secondary" style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}>
              <Phone size={18} />
              (02) 6331 4219
            </a>
          </div>

          {/* Trust Indicators */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[
              { icon: Shield, text: 'Quality Parts Guaranteed' },
              { icon: Clock, text: 'Fast Turnaround' },
              { icon: MapPin, text: 'Locally Based in Bathurst' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem' }}>
                <Icon size={16} color="#ff8c00" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Stats Card */}
      <div
        style={{
          position: 'absolute',
          bottom: '3rem',
          right: '5%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1px',
          background: 'rgba(255,255,255,0.15)',
          borderRadius: '20px',
          overflow: 'hidden',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.2)',
        }}
        className="hidden lg:grid"
      >
        {[
          { number: '20+', label: 'Years Experience' },
          { number: '42+', label: 'Google Reviews' },
          { number: '5,000+', label: 'Vehicles Serviced' },
          { number: '100%', label: 'Satisfaction Rate' },
        ].map(({ number, label }) => (
          <div
            key={label}
            style={{
              padding: '1.25rem 1.75rem',
              background: 'rgba(26, 26, 46, 0.75)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '1.6rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #0066ff, #ff6b00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {number}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)', marginTop: '0.2rem' }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '0.75rem',
        }}
        className="hidden lg:flex"
      >
        <div
          style={{
            width: '1px',
            height: '60px',
            background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.4))',
          }}
        />
      </div>
    </section>
  )
}
