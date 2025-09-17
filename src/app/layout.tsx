import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://geo-marketing-platform.com'),
  title: 'GEO Marketing Intelligence Platform | Dominate AI Search Era',
  description: 'Comprehensive analysis of Generative Engine Optimization competitors and market opportunities. Get strategic insights for ChatGPT, Perplexity, Gemini, and Claude optimization with real-time competitive intelligence across 4.5B+ AI search users.',
  keywords: 'GEO, Generative Engine Optimization, AI search, ChatGPT optimization, Perplexity, Gemini, Claude, marketing intelligence, competitor analysis, citation gap analysis, AI search visibility, llms.txt, schema markup, conversational search',
  authors: [{ name: 'GEO Intelligence Platform' }],
  creator: 'GEO Intelligence Platform',
  publisher: 'GEO Intelligence Platform',
  category: 'Business Intelligence',
  classification: 'AI Marketing Tools',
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
  openGraph: {
    type: 'website',
    title: 'GEO Marketing Intelligence Platform | Dominate AI Search Era',
    description: 'Strategic insights and competitive analysis for Generative Engine Optimization. Optimize for ChatGPT, Perplexity, Gemini, Claude with data-driven recommendations.',
    url: 'https://geo-marketing-platform.com',
    siteName: 'GEO Intelligence',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GEO Marketing Intelligence Platform - AI Search Optimization',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GEO Marketing Intelligence Platform | Dominate AI Search Era',
    description: 'Strategic insights for Generative Engine Optimization. Analyze competitors, implement GEO strategies, capture AI search traffic.',
    images: ['/og-image.png'],
    creator: '@geo_intelligence',
  },
  verification: {
    google: 'google-verification-code',
  },
  alternates: {
    canonical: 'https://geo-marketing-platform.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}