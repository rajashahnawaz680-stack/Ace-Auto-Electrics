import Link from 'next/link'
import {
  Zap, Battery, RotateCcw, Cpu, Wind, Search,
  Cable, Lightbulb, Truck, Plug, Settings, AlertTriangle, ArrowRight
} from 'lucide-react'

const services = [
  {
    icon: Zap,
    title: 'Auto Electrical Repairs',
    description: 'Complete electrical fault diagnosis and repair for all vehicle makes and models, from simple fixes to complex wiring issues.',
    color: '#0052cc',
    bg: 'rgba(0,82,204,0.08)',
    border: 'rgba(0,82,204,0.15)',
  },
  {
    icon: Battery,
    title: 'Battery Testing & Replacement',
    description: 'Comprehensive battery health checks, load testing, and premium replacement batteries with full fitment service.',
    color: '#ff6b00',
    bg: 'rgba(255,107,0,0.08)',
    border: 'rgba(255,107,0,0.15)',
  },
  {
    icon: RotateCcw,
    title: 'Starter Motors',
    description: 'Expert starter motor testing, rebuilding and replacement to ensure your vehicle starts reliably every time.',
    color: '#0052cc',
    bg: 'rgba(0,82,204,0.08)',
    border: 'rgba(0,82,204,0.15)',
  },
  {
    icon: Cpu,
    title: 'Alternators',
    description: 'Alternator diagnostics, repairs and replacements to keep your electrical system charged and running efficiently.',
    color: '#ff6b00',
    bg: 'rgba(255,107,0,0.08)',
    border: 'rgba(255,107,0,0.15)',
  },
  {
    icon: Wind,
    title: 'Air Conditioning Repairs',
    description: 'Full A/C system diagnostics, re-gassing, compressor repairs and component replacement for comfortable driving.',
    color: '#0052cc',
    bg: 'rgba(0,82,204,0.08)',
    border: 'rgba(0,82,204,0.15)',
  },
  {
    icon: Search,
    title: 'Vehicle Diagnostics',
    description: 'State-of-the-art computer diagnostics to quickly identify faults, clear error codes and provide actionable solutions.',
    color: '#ff6b00',
    bg: 'rgba(255,107,0,0.08)',
    border: 'rgba(255,107,0,0.15)',
  },
  {
    icon: Cable,
    title: 'Wiring Repairs',
    description: 'Precision rewiring, loom repairs, harness replacements and custom wiring solutions for cars, 4WDs and trucks.',
    color: '#0052cc',
    bg: 'rgba(0,82,204,0.08)',
    border: 'rgba(0,82,204,0.15)',
  },
  {
    icon: Lightbulb,
    title: 'Lighting Installation',
    description: 'LED upgrades, driving light fitting, interior lighting conversions and compliance checks for road safety.',
    color: '#ff6b00',
    bg: 'rgba(255,107,0,0.08)',
    border: 'rgba(255,107,0,0.15)',
  },
  {
    icon: Truck,
    title: '4WD Accessories',
    description: 'Bull bars, winches, dual battery systems, lift kits and off-road electrical accessories professionally fitted.',
    color: '#0052cc',
    bg: 'rgba(0,82,204,0.08)',
    border: 'rgba(0,82,204,0.15)',
  },
  {
    icon: Plug,
    title: 'Trailer Wiring',
    description: 'Trailer plug installations, breakaway systems, electric brake controllers and caravan wiring for safe towing.',
    color: '#ff6b00',
    bg: 'rgba(255,107,0,0.08)',
    border: 'rgba(255,107,0,0.15)',
  },
  {
    icon: Settings,
    title: 'Fleet Maintenance',
    description: 'Scheduled electrical servicing, preventive maintenance programs and priority turnaround for business fleets.',
    color: '#0052cc',
    bg: 'rgba(0,82,204,0.08)',
    border: 'rgba(0,82,204,0.15)',
  },
  {
    icon: AlertTriangle,
    title: 'Electrical Fault Finding',
    description: 'Systematic diagnostic process to pinpoint intermittent faults, shorts, open circuits and parasitic drain issues.',
    color: '#ff6b00',
    bg: 'rgba(255,107,0,0.08)',
    border: 'rgba(255,107,0,0.15)',
  },
]

export default function ServicesGrid() {
  return (
    <section id="services" className="section-padding" style={{ background: '#f8faff' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge" style={{ margin: '0 auto 1.25rem' }}>
            <Zap size={13} fill="#0052cc" />
            Our Services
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
            Comprehensive Auto Electrical{' '}
            <span className="gradient-text-blue">Solutions</span>
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: '#64748b',
              maxWidth: '580px',
              margin: '0 auto',
              lineHeight: 1.75,
            }}
          >
            From routine battery checks to complex fault finding, we offer complete
            auto electrical services for every vehicle type in Bathurst and the Central West.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {services.map(({ icon: Icon, title, description, color, bg, border }) => (
            <div
              key={title}
              className="card-hover"
              style={{
                background: 'white',
                borderRadius: '20px',
                padding: '2rem',
                border: `1px solid ${border}`,
                boxShadow: '0 2px 20px rgba(0,0,0,0.04)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Corner accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '80px',
                  height: '80px',
                  background: `radial-gradient(circle at top right, ${color}15, transparent)`,
                  borderRadius: '0 20px 0 80px',
                }}
              />
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: bg,
                  border: `1.5px solid ${border}`,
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
              <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                {description}
              </p>
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: color,
                  fontSize: '0.83rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'gap 0.2s ease',
                }}
              >
                Get a Quote <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/services" className="btn-blue">
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
