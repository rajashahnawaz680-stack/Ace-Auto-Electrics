import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Mark Henderson',
    location: 'Bathurst, NSW',
    rating: 5,
    date: '2 weeks ago',
    text: 'Absolutely fantastic service from the team at Ace Auto Electrics. My Hilux had a persistent electrical fault that two other workshops couldn\'t diagnose. These guys found and fixed it in under 2 hours. Highly recommend!',
    vehicle: 'Toyota Hilux',
  },
  {
    name: 'Sarah Collins',
    location: 'Orange, NSW',
    rating: 5,
    date: '1 month ago',
    text: 'Brought my Subaru in for air conditioning repairs before summer. The team was professional, explained everything clearly and the price was very reasonable. Cold air is blowing perfectly now! Will definitely be back.',
    vehicle: 'Subaru Forester',
  },
  {
    name: 'James Tran',
    location: 'Bathurst, NSW',
    rating: 5,
    date: '6 weeks ago',
    text: 'Had my dual battery system installed for my 4WD. The workmanship is top-notch and they even showed me how to properly use the system. Very friendly team and great value. Couldn\'t be happier.',
    vehicle: 'Ford Ranger 4WD',
  },
  {
    name: 'Lisa Moroney',
    location: 'Kelso, NSW',
    rating: 5,
    date: '2 months ago',
    text: 'Battery died on me unexpectedly. Called Ace and they had me booked in the same morning. New battery fitted in 30 minutes at a very competitive price. Lifesavers! My go-to for all auto electrical from now on.',
    vehicle: 'Honda CR-V',
  },
  {
    name: 'Peter Okafor',
    location: 'Lithgow, NSW',
    rating: 5,
    date: '3 months ago',
    text: 'Our fleet trucks need regular electrical maintenance and Ace Auto handles all of it. They\'re reliable, thorough and their fleet servicing rates are excellent. The whole team is responsive and professional.',
    vehicle: 'Fleet Manager',
  },
  {
    name: 'Angela Russo',
    location: 'Bathurst, NSW',
    rating: 5,
    date: '3 months ago',
    text: 'Starter motor gave out on my Commodore in the morning rush. Ace Auto Electrics had it towed, diagnosed and back on the road before lunch. Exceptional service and they kept me updated the whole way through.',
    vehicle: 'Holden Commodore',
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding"
      style={{ background: 'white' }}
    >
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge" style={{ margin: '0 auto 1.25rem' }}>
            <Star size={13} fill="#0052cc" />
            Customer Reviews
          </div>
          <h2
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: '#1a1a2e',
              marginBottom: '1.25rem',
              lineHeight: 1.15,
            }}
          >
            What Our Customers{' '}
            <span className="gradient-text-blue">Say</span>
          </h2>

          {/* Overall Rating */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            {[1,2,3,4,5].map((s) => (
              <Star key={s} size={22} color="#f59e0b" fill="#f59e0b" />
            ))}
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.25rem', color: '#1a1a2e' }}>
              5.0
            </span>
          </div>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            Based on 42+ Google Reviews
          </p>
        </div>

        {/* Reviews Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {testimonials.map(({ name, location, rating, date, text, vehicle }) => (
            <div
              key={name}
              className="card-hover testimonial-card"
              style={{
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                position: 'relative',
              }}
            >
              {/* Quote icon */}
              <div
                style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  color: 'rgba(0,82,204,0.12)',
                }}
              >
                <Quote size={36} fill="currentColor" />
              </div>

              {/* Stars */}
              <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} size={16} color="#f59e0b" fill="#f59e0b" />
                ))}
              </div>

              {/* Review text */}
              <p style={{ color: '#374151', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
                &ldquo;{text}&rdquo;
              </p>

              {/* Reviewer */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', paddingTop: '1rem', borderTop: '1px solid rgba(0,82,204,0.08)' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #0052cc, #ff6b00)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '1rem',
                    flexShrink: 0,
                  }}
                >
                  {name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1a1a2e' }}>{name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    {location} · {vehicle}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#94a3b8' }}>{date}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Review CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a
            href="https://g.page/r/review"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: 'white',
              border: '2px solid rgba(0,82,204,0.2)',
              borderRadius: '50px',
              padding: '0.875rem 2rem',
              color: '#0052cc',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 20px rgba(0,82,204,0.1)',
            }}
          >
            <Star size={16} fill="#f59e0b" color="#f59e0b" />
            Leave a Google Review
          </a>
        </div>
      </div>
    </section>
  )
}
