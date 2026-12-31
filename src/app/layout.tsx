import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import { Toaster } from 'react-hot-toast'
import { Analytics } from '@vercel/analytics/react'

export const metadata: Metadata = {
  title: {
    default: 'Deepanshu Bhardwaj | Cloud, Platform & SRE Engineer',
    template: '%s | Deepanshu Bhardwaj'
  },
  description: 'Cloud, platform, and reliability engineering portfolio: hands-on infrastructure and delivery work, plus system design practice for distributed systems.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/logo.png',
  },
  metadataBase: new URL('https://thetechguy.co.in'),
  keywords: [
    'Platform Engineer',
    'Site Reliability Engineering',
    'Distributed Systems',
    'System Design',
    'Cisco NSO',
    'SD-WAN',
    'Data Center Networking',
    'DevOps Engineer',
    'Cloud Infrastructure',
    'CI/CD',
    'Kubernetes',
    'Docker',
    'AWS',
    'Terraform',
    'Infrastructure as Code'
  ],
  authors: [{ name: 'Deepanshu Bhardwaj' }],
  creator: 'Deepanshu Bhardwaj',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://thetechguy.co.in',
    title: 'Deepanshu Bhardwaj | Cloud, Platform & SRE Engineer',
    description: 'Hands-on cloud infrastructure and delivery work, with system design practice for reliable distributed systems.',
    siteName: 'Deepanshu Bhardwaj Portfolio',
  },
  twitter: {
    card: 'summary',
    title: 'Deepanshu Bhardwaj | Cloud, Platform & SRE Engineer',
    description: 'Cloud, platform, and reliability engineering portfolio with hands-on infrastructure work and system design practice.',
    creator: '@realthetechguy',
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Deepanshu Bhardwaj',
  description: 'Cloud infrastructure, platform engineering, reliability, and system design.',
  url: 'https://thetechguy.co.in',
  sameAs: [
    'https://github.com/deepanshub9',
    'https://linkedin.com/in/deepanshub',
    'https://x.com/realthetechguy',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Cisco',
  },
  knowsAbout: [
    'DevOps',
    'Cloud Computing',
    'Kubernetes',
    'Docker',
    'CI/CD',
    'Infrastructure as Code',
    'AWS',
    'Terraform',
    'Distributed Systems',
    'Platform Engineering',
    'Site Reliability Engineering',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              className: 'dark:bg-gray-800 dark:text-white',
            }}
          />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
