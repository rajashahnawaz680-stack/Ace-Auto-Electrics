import { Calendar, Search, Cpu, Wrench, CheckCircle, Car } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Calendar,
    title: 'Book Appointment',
    description: 'Call us or book online. We offer flexible scheduling including early morning appointments to suit your busy lifestyle.',
    color: '#0052cc',
  },
  {
    step: '02',
    icon: Car,
    title: 'Vehicle Inspection',
    description: 'Our technicians perform a thorough visual inspection of your vehicle\'s electrical systems and components.',
    color: '#ff6b00',
  },
  {
    step: '03',
    icon: Cpu,
    title: 'Electrical Diagnosis',
    description: 'Using latest diagnostic software, we accurately identify faults, read fault codes and analyse system performance.',
    color: '#0052cc',
  },
  {
    step: '04',
    icon: Wrench,
    title: 'Professional Repair',
    description: 'Our qualified auto electricians carry out all repairs using quality parts with precision and care.',
    color: '#ff6b00',
  },
  {
    step: '05',
    icon: Search,
    title: 'Final Testing',
    description: 'We perform comprehensive post-repair testing to verify all systems are working perfectly before handover.',
    color: '#0052cc',
  },
  {
    step: '06',
    icon: CheckCircle,
    title: 'Customer Handover',
    description: 'We explain all work completed, provide a detailed invoice and ensure you are completely satisfied.',
    color: '#ff6b00',
  },
]

export default function Process() {
  return (
    <section id="process" className="section-padding" style={{ background: '#f8faff' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge" style={{ margin: '0 auto 1.25rem' }}>
            <Wrench size={13} />
            How We Work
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
            Our Simple{' '}
            <span className="gradient-text-blue">6-Step Process</span>
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: '#64748b',
              maxWidth: '550px',
              margin: '0 auto',
              lineHeight: 1.75,
            }}
          >
            From your first call to final handover, we make the auto electrical repair process
            smooth, transparent and hassle-free.
          </p>
        </div>

        {/* Steps Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {steps.map(({ step, icon: Icon, title, description, color }, index) => (
            <div
              key={step}
              className="card-hover"
              style={{
                background: 'white',
                borderRadius: '20px',
                padding: '2.25rem',
                border: '1px solid rgba(0,82,204,0.08)',
                boxShadow: '0 2px 20px rgba(0,0,0,0.04)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Step number background */}
              <div
                style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '-10px',
                  fontSize: '6rem',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 900,
                  color: index % 2 === 0 ? 'rgba(0,82,204,0.05)' : 'rgba(255,107,0,0.05)',
                  lineHeight: 1,
                  userSelect: 'none',
                }}
              >
                {step}
              </div>

              {/* Step number badge */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: color,
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  marginBottom: '1.25rem',
                }}
              >
                {step}
              </div>

              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: `${color}12`,
                  border: `1.5px solid ${color}25`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                <Icon size={24} color={color} />
              </div>

              <h3
                style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: '#1a1a2e',
                  marginBottom: '0.65rem',
                }}
              >
                {title}
              </h3>
              <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.7 }}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
