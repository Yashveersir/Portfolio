import type { Metadata } from 'next';
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageLoader from '@/components/PageLoader';
import ThemeProvider from '@/components/ThemeProvider';
import CommandPalette from '@/components/CommandPalette';
import Terminal from '@/components/Terminal';
import AIChatbot from '@/components/AIChatbot';
import { ToastContainer } from '@/components/Toast';
import { PortfolioProvider } from '@/hooks/usePortfolioData';
import { Analytics } from "@vercel/analytics/next";
import Script from 'next/script';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yashveer Singh | Full-Stack & Generative AI Software Engineer | Team Lead',
  description: 'Official portfolio of Yashveer Singh — Full-Stack Developer & Generative AI Specialist. Team Lead at Obrive Industries building real-time GPS ingestion (NestJS, Redis, Socket.IO) and multi-LLM architectures. B.Tech CSE (8.6 CGPA). Open for hire.',
  keywords: [
    'Yashveer Singh',
    'Yashveer Singh Portfolio',
    'Full-Stack Developer India',
    'Generative AI Specialist',
    'Obrive Industries Team Lead',
    'NestJS Developer',
    'Next.js 16 Developer',
    'MERN Stack Developer',
    'Redis Socket.IO Engineer',
    'Burdwan Software Engineer',
    'AI Engineer India',
    'TypeScript Developer'
  ],
  authors: [{ name: 'Yashveer Singh' }],
  creator: 'Yashveer Singh',
  metadataBase: new URL('https://yashveersingh.xyz'),
  alternates: {
    canonical: 'https://yashveersingh.xyz',
  },
  icons: {
    icon: '/icon.svg',
  },
  verification: {
    google: 'rP5SFGFWNd2zFjbNfD3Qn7j5WojzWlr--Jo0OdttDzc',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yashveersingh.xyz',
    siteName: 'Yashveer Singh Portfolio',
    title: 'Yashveer Singh | Full-Stack & Generative AI Software Engineer',
    description: 'Full-Stack Developer & Team Lead at Obrive Industries. Specialized in NestJS, Next.js, Socket.IO, Redis, and Generative AI pipelines. Open for opportunities.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yashveer Singh — Full-Stack & AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yashveer Singh | Full-Stack & Generative AI Engineer',
    description: 'Full-Stack Developer & Team Lead at Obrive Industries. Specialized in NestJS, Next.js, and GenAI pipelines.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth overflow-x-clip w-full max-w-[100vw] ${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
      </head>
      <body className={`${dmSans.className} antialiased min-h-screen overflow-x-clip w-full max-w-[100vw] selection:bg-[var(--cyan)]/30`} suppressHydrationWarning>
        <Script
          id="structured-data"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "ProfilePage",
                  "@id": "https://yashveersingh.xyz/#profilepage",
                  "url": "https://yashveersingh.xyz",
                  "name": "Yashveer Singh | Full-Stack & Generative AI Software Engineer",
                  "mainEntity": {
                    "@id": "https://yashveersingh.xyz/#person"
                  }
                },
                {
                  "@type": "Person",
                  "@id": "https://yashveersingh.xyz/#person",
                  "name": "Yashveer Singh",
                  "alternateName": ["Yashveer", "Yashveersir", "Yashveer Singh Portfolio"],
                  "url": "https://yashveersingh.xyz",
                  "image": {
                    "@type": "ImageObject",
                    "url": "https://yashveersingh.xyz/myImage.jpeg",
                    "caption": "Yashveer Singh"
                  },
                  "jobTitle": "Full-Stack Software Engineer & Team Lead",
                  "description": "Full-Stack Software Engineer and Computer Science student (8.6 CGPA) specializing in NestJS, React, Socket.IO, Redis, and Generative AI systems.",
                  "worksFor": {
                    "@type": "Organization",
                    "name": "Obrive Industries Private Limited",
                    "url": "https://obrive.com"
                  },
                  "alumniOf": {
                    "@type": "EducationalOrganization",
                    "name": "University Institute of Technology, Burdwan University"
                  },
                  "hasOccupation": {
                    "@type": "Occupation",
                    "name": "Full-Stack Software Engineer",
                    "occupationalCategory": "15-1254.00"
                  },
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Burdwan",
                    "addressRegion": "West Bengal",
                    "addressCountry": "India"
                  },
                  "email": "mailto:work.yashveersingh@gmail.com",
                  "telephone": "+918873394750",
                  "sameAs": [
                    "https://github.com/Yashveersir",
                    "https://www.linkedin.com/in/yashveer-singh-41bb36280",
                    "https://yashveersingh.xyz"
                  ],
                  "knowsAbout": [
                    "Full-Stack Development",
                    "Generative AI",
                    "NestJS",
                    "Next.js",
                    "React",
                    "Node.js",
                    "Socket.IO",
                    "Redis",
                    "Docker",
                    "PostgreSQL",
                    "MongoDB",
                    "TypeScript",
                    "Linux Administration",
                    "Microservices",
                    "Multi-LLM Swarm Architecture"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://yashveersingh.xyz/#website",
                  "url": "https://yashveersingh.xyz",
                  "name": "Yashveer Singh Portfolio",
                  "publisher": {
                    "@id": "https://yashveersingh.xyz/#person"
                  }
                }
              ]
            })
          }}
        />
        <PortfolioProvider>
          <div className="relative w-full overflow-x-clip">
            {/* Skip to content — keyboard accessibility */}
            <a
              href="#hero"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[var(--cyan)] focus:text-[#05070B] focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:rounded"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Skip to content
            </a>
            <div className="noise-overlay" />
            <ThemeProvider />
            <PageLoader />
            <CustomCursor />
            <ScrollProgress />
            <Navbar />
            <CommandPalette />
            <Terminal />
            <AIChatbot />
            <ToastContainer />
            <main id="main-content">{children}</main>
            <Footer />
          </div>
        </PortfolioProvider>
        <Analytics />
      </body>
    </html>
  );
}
