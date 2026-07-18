import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Ace Auto Electrics | Bathurst Auto Electrical Specialists | NSW',
  description: 'Bathurst\'s trusted auto electrical specialists. Expert auto electrical repairs, battery replacement, air conditioning, vehicle diagnostics and fault finding. Serving Bathurst & Central West NSW. Call (02) 6331 4219.',
  keywords: [
    'auto electrician Bathurst',
    'auto electrical Bathurst NSW',
    'car electrician Bathurst',
    'battery replacement Bathurst',
    'auto air conditioning Bathurst',
    'vehicle diagnostics Bathurst',
    '4WD accessories Bathurst',
    'fleet maintenance Bathurst',
    'auto electrical repairs Central West NSW',
    'wiring repairs Bathurst',
  ].join(', '),
  authors: [{ name: 'Ace Auto Electrics' }],
  creator: 'Ace Auto Electrics',
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://aceautoelectrics.com.au',
    title: 'Ace Auto Electrics | Bathurst Auto Electrical Specialists',
    description: 'Professional auto electrical repairs, diagnostics, air conditioning and battery solutions in Bathurst NSW. 20+ years experience. Call (02) 6331 4219.',
    siteName: 'Ace Auto Electrics',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ace Auto Electrics | Bathurst Auto Electrical Specialists',
    description: 'Professional auto electrical repairs in Bathurst NSW. 20+ years experience. 42+ Google Reviews.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'Ace Auto Electrics',
  image: 'https://aceautoelectrics.com.au/og-image.jpg',
  '@id': 'https://aceautoelectrics.com.au',
  url: 'https://aceautoelectrics.com.au',
  telephone: '+61263314219',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '84 Havannah Street',
    addressLocality: 'Bathurst',
    addressRegion: 'NSW',
    postalCode: '2795',
    addressCountry: 'AU',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -33.4158,
    longitude: 149.578,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
  ],
  sameAs: [
    'https://www.facebook.com/aceautoelectrics',
    'https://www.instagram.com/aceautoelectrics',
  ],
  priceRange: '$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '42',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
