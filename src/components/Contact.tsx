'use client'

import { useState } from 'react'
import { Phone, MapPin, Clock, Mail, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicle: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-padding" style={{ background: '#f8faff' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge" style={{ margin: '0 auto 1.25rem' }}>
            <Phone size={13} />
            Get In Touch
          </div>
          <h2
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: '#1a1a2e',
              marginBottom: '1.25rem',
            }}
          >
            Book Your{' '}
            <span className="gradient-text-blue">Appointment</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '1rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.75 }}>
            Ready to get your vehicle sorted? Fill in the form below and we&apos;ll be in touch promptly.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
          }}
        >
          {/* Contact Info */}
          <div>
            <h3
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 700,
                fontSize: '1.4rem',
                color: '#1a1a2e',
                marginBottom: '2rem',
              }}
            >
              Contact Information
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
              {[
                {
                  icon: MapPin,
                  label: 'Address',
                  value: '84 Havannah Street\nBathurst NSW 2795',
                  color: '#0052cc',
                  link: 'https://maps.google.com/?q=84+Havannah+Street+Bathurst+NSW+2795',
                },
                {
                  icon: Phone,
                  label: 'Phone',
                  value: '(02) 6331 4219',
                  color: '#ff6b00',
                  link: 'tel:+61263314219',
                },
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'info@aceautoelectrics.com.au',
                  color: '#0052cc',
                  link: 'mailto:info@aceautoelectrics.com.au',
                },
                {
                  icon: Clock,
                  label: 'Opening Hours',
                  value: 'Monday–Friday\n8:00 AM – 5:00 PM',
                  color: '#10b981',
                  link: null,
                },
              ].map(({ icon: Icon, label, value, color, link }) => (
                <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: `${color}15`,
                      border: `1.5px solid ${color}25`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} color={color} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                      {label}
                    </div>
                    {link ? (
                      <a href={link} style={{ color: '#1a1a2e', fontSize: '0.95rem', textDecoration: 'none', lineHeight: 1.6, display: 'block', whiteSpace: 'pre-line' }}>
                        {value}
                      </a>
                    ) : (
                      <div style={{ color: '#1a1a2e', fontSize: '0.95rem', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                        {value}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map Embed */}
            <div
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
                border: '1px solid rgba(0,82,204,0.1)',
              }}
            >
              <iframe
                title="Ace Auto Electrics Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.1826854399455!2d149.57800507635!3d-33.41584997334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b0d8e8b2ef8e3f5%3A0x1234567890abcdef!2s84+Havannah+St%2C+Bathurst+NSW+2795!5e0!3m2!1sen!2sau!4v1700000000000!5m2!1sen!2sau"
                width="100%"
                height="260"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div
            style={{
              background: 'white',
              borderRadius: '24px',
              padding: '2.5rem',
              boxShadow: '0 10px 50px rgba(0,0,0,0.07)',
              border: '1px solid rgba(0,82,204,0.08)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    background: 'rgba(16,185,129,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                  }}
                >
                  <CheckCircle size={36} color="#10b981" />
                </div>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.5rem', color: '#1a1a2e', marginBottom: '0.75rem' }}>
                  Message Sent!
                </h3>
                <p style={{ color: '#64748b', lineHeight: 1.7 }}>
                  Thank you for contacting Ace Auto Electrics. We&apos;ll be in touch within 1 business day. For urgent matters, please call us directly on{' '}
                  <a href="tel:+61263314219" style={{ color: '#0052cc', fontWeight: 600 }}>
                    (02) 6331 4219
                  </a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1.3rem', color: '#1a1a2e', marginBottom: '1.75rem' }}>
                  Send Us a Message
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '0.4rem' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="input-style"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '0.4rem' }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      className="input-style"
                      placeholder="04XX XXX XXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '0.4rem' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="input-style"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '0.4rem' }}>
                    Vehicle Make & Model
                  </label>
                  <input
                    type="text"
                    className="input-style"
                    placeholder="e.g. Toyota Hilux 2020"
                    value={formData.vehicle}
                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '0.4rem' }}>
                    Service Required
                  </label>
                  <select
                    className="input-style"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="">Select a service...</option>
                    <option value="auto-electrical">Auto Electrical Repairs</option>
                    <option value="battery">Battery Testing & Replacement</option>
                    <option value="aircon">Air Conditioning Repairs</option>
                    <option value="diagnostics">Vehicle Diagnostics</option>
                    <option value="starter">Starter Motor / Alternator</option>
                    <option value="wiring">Wiring Repairs</option>
                    <option value="4wd">4WD Accessories</option>
                    <option value="fleet">Fleet Maintenance</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div style={{ marginBottom: '1.75rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: '0.4rem' }}>
                    Message
                  </label>
                  <textarea
                    className="input-style"
                    placeholder="Please describe the issue or service you require..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
                >
                  <Send size={17} />
                  Send Message
                </button>

                <p style={{ marginTop: '1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem' }}>
                  Or call us directly:{' '}
                  <a href="tel:+61263314219" style={{ color: '#0052cc', fontWeight: 600, textDecoration: 'none' }}>
                    (02) 6331 4219
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
