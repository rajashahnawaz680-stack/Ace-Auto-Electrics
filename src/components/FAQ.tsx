'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'What types of vehicles do you service?',
    answer: 'We service all types of vehicles including passenger cars, SUVs, 4WDs, utes, light trucks, heavy vehicles, and commercial fleet vehicles. Our technicians are experienced with all major makes and models, both Australian and imported.',
  },
  {
    question: 'How long does an auto electrical diagnosis take?',
    answer: 'A standard diagnostic check typically takes 1–2 hours depending on the complexity of the fault. Complex or intermittent electrical issues may require additional time for thorough testing. We always provide an estimated timeframe before commencing work.',
  },
  {
    question: 'Do you offer a warranty on your repairs?',
    answer: 'Yes, all our workmanship is backed by a comprehensive warranty. Parts installed are also covered by the manufacturer\'s warranty. We are proud of the quality of our work and stand firmly behind every job we complete.',
  },
  {
    question: 'Can you come to me if my car won\'t start?',
    answer: 'While we primarily operate from our workshop at 84 Havannah Street, Bathurst, we can assist with arranging towing services to get your vehicle to us. Please call us on (02) 6331 4219 and we will advise you on the best course of action.',
  },
  {
    question: 'What are your trading hours?',
    answer: 'We are open Monday to Friday from 8:00 AM to 5:00 PM. We are closed on weekends and public holidays. We recommend booking ahead to secure your preferred time slot, especially for complex jobs.',
  },
  {
    question: 'How much does auto electrical work typically cost?',
    answer: 'Costs vary depending on the type of repair, parts required and time involved. We provide free, no-obligation quotes before commencing any work. Our pricing is transparent and competitive, with no hidden charges or surprise fees.',
  },
  {
    question: 'Do you do air conditioning re-gassing?',
    answer: 'Yes, we offer full A/C system services including re-gassing, leak detection, compressor replacement, and complete system repairs. We use quality refrigerant and follow all environmental regulations for safe disposal.',
  },
  {
    question: 'Can you service my fleet of vehicles?',
    answer: 'Absolutely. We offer dedicated fleet maintenance programs for businesses in Bathurst and the Central West region. We provide priority scheduling, competitive fleet rates, and detailed service records to keep your vehicles on the road and compliant.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      id="faq"
      className="section-padding"
      style={{ background: 'white' }}
    >
      <div className="container-custom">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '4rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Header */}
          <div style={{ position: 'sticky', top: '6rem' }}>
            <div className="badge">
              <HelpCircle size={13} />
              FAQ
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
              Frequently Asked{' '}
              <span className="gradient-text-blue">Questions</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              Everything you need to know about our auto electrical services in Bathurst. Can&apos;t find your answer? Give us a call!
            </p>
            <a href="tel:+61263314219" className="btn-blue">
              Call (02) 6331 4219
            </a>
          </div>

          {/* Right: Accordion */}
          <div>
            {faqs.map(({ question, answer }, index) => (
              <div
                key={index}
                className="faq-item"
                style={{ paddingBottom: '0' }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1.5rem 0',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontWeight: 600,
                      fontSize: '1rem',
                      color: openIndex === index ? '#0052cc' : '#1a1a2e',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {question}
                  </span>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: openIndex === index ? '#0052cc' : 'rgba(0,82,204,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.3s ease',
                      transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <ChevronDown size={16} color={openIndex === index ? 'white' : '#0052cc'} />
                  </div>
                </button>

                {openIndex === index && (
                  <div
                    style={{
                      paddingBottom: '1.5rem',
                      color: '#64748b',
                      fontSize: '0.92rem',
                      lineHeight: 1.8,
                      borderTop: '1px solid rgba(0,82,204,0.08)',
                      paddingTop: '1rem',
                    }}
                  >
                    {answer}
                  </div>
                )}
                <div style={{ height: '1px', background: 'rgba(0,82,204,0.08)' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
