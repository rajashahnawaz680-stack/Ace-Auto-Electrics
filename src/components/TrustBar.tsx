'use client'

import { Star, Award, Wrench, Clock, Users, MapPin } from 'lucide-react'

const trustItems = [
  { icon: Star, value: '42+ Reviews', sub: 'Google Reviews', color: '#f59e0b' },
  { icon: Award, value: '20+ Years', sub: 'Experience', color: '#0052cc' },
  { icon: Clock, value: 'Fast', sub: 'Turnaround', color: '#ff6b00' },
  { icon: Wrench, value: 'Quality', sub: 'Parts Only', color: '#10b981' },
  { icon: Users, value: 'Local', sub: 'Trusted Team', color: '#8b5cf6' },
  { icon: MapPin, value: 'Bathurst', sub: 'Based & Proud', color: '#0052cc' },
]

export default function TrustBar() {
  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        padding: '0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top accent line */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, #0052cc, #ff6b00, #0052cc, #ff6b00)' }} />

      <div className="container-custom">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '0',
          }}
        >
          {trustItems.map(({ icon: Icon, value, sub, color }, index) => (
            <div
              key={sub}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                padding: '1.5rem 1.25rem',
                borderRight: index < trustItems.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                transition: 'background 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: `${color}22`,
                  border: `1px solid ${color}33`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={18} color={color} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: 'white',
                    lineHeight: 1.2,
                  }}
                >
                  {value}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.2 }}>
                  {sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent line */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, #ff6b00, #0052cc, #ff6b00)' }} />
    </section>
  )
}
