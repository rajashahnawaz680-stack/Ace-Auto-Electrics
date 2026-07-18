import { Images } from 'lucide-react'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop',
    alt: 'Auto electrician workshop',
    label: 'Auto Electrical Workshop',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?q=80&w=600&auto=format&fit=crop',
    alt: 'Vehicle diagnostics',
    label: 'Vehicle Diagnostics',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=600&auto=format&fit=crop',
    alt: 'Battery replacement',
    label: 'Battery Replacement',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=600&auto=format&fit=crop',
    alt: 'AC repair service',
    label: 'Air Conditioning Repairs',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1546614042-7df3c24c9e5d?q=80&w=600&auto=format&fit=crop',
    alt: '4WD accessories',
    label: '4WD Accessories Fitting',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
    alt: 'Professional workshop team',
    label: 'Our Expert Team',
    span: 'col-span-2',
  },
]

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="section-padding"
      style={{ background: '#f8faff' }}
    >
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge" style={{ margin: '0 auto 1.25rem' }}>
            <Images size={13} />
            Our Work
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
            Inside Our{' '}
            <span className="gradient-text-blue">Workshop</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '1rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.75 }}>
            A glimpse into our state-of-the-art workshop and the quality work we deliver every day.
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gridTemplateRows: 'auto',
            gap: '1rem',
          }}
        >
          {/* Large image */}
          <div
            className="gallery-item"
            style={{
              gridColumn: 'span 2',
              gridRow: 'span 2',
              height: '400px',
              borderRadius: '20px',
              overflow: 'hidden',
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            <img
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
            />
            <div className="gallery-overlay" />
            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.9rem',
                zIndex: 2,
              }}
            >
              {galleryImages[0].label}
            </div>
          </div>

          {/* Small images - top right */}
          {[galleryImages[1], galleryImages[2], galleryImages[3], galleryImages[4]].map((img) => (
            <div
              key={img.alt}
              className="gallery-item"
              style={{
                height: '194px',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer',
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              />
              <div className="gallery-overlay" />
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.75rem',
                  left: '0.75rem',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  zIndex: 2,
                }}
              >
                {img.label}
              </div>
            </div>
          ))}

          {/* Wide bottom image */}
          <div
            className="gallery-item"
            style={{
              gridColumn: 'span 4',
              height: '220px',
              borderRadius: '20px',
              overflow: 'hidden',
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            <img
              src={galleryImages[5].src}
              alt={galleryImages[5].alt}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
            />
            <div className="gallery-overlay" />
            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.9rem',
                zIndex: 2,
              }}
            >
              {galleryImages[5].label}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
