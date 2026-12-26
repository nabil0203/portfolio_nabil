import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './globals.css'
import { contactData, educationData, personalInfo, siteMetadata } from '@/data/portfolioData'

const display = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  metadataBase: new URL(siteMetadata.url),
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.url,
    siteName: siteMetadata.siteName,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMetadata.title,
    description: siteMetadata.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personalInfo.name,
    url: siteMetadata.url,
    description: siteMetadata.description,
    image: `${siteMetadata.url}/images/profile.jpg`,
    email: `mailto:${contactData.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: contactData.location,
      addressCountry: 'BD',
    },
    alumniOf: educationData.map(edu => ({
      '@type': 'EducationalOrganization',
      name: edu.institution,
      ...(edu.url ? { url: edu.url } : {}),
    })),
    sameAs: [contactData.github, contactData.linkedin].filter(Boolean),
  }

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans min-h-screen bg-steel-50 text-steel-800">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
