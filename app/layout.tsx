import type { Metadata } from 'next';
import { Manrope, Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import OpenAIPixel from '@/components/OpenAIPixel';
import OpenAIPageView from '@/components/OpenAIPageView';
import { ROUTES, SITE, SOCIAL } from '@/lib/site';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const TITLE = 'Credit Banc | SBA Loans, Real Estate Financing & Small Business Funding';
const DESCRIPTION =
  'Credit Banc helps business owners compare working capital, SBA, and real estate financing with monthly payment options and one-on-one guidance from a real Advisor — start to finish.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: TITLE,
    template: '%s | Credit Banc',
  },
  description: DESCRIPTION,
  applicationName: 'Credit Banc',
  keywords: [
    'SBA loans',
    'SBA financing',
    'small business loans',
    'small business funding',
    'working capital loans',
    'line of credit',
    'equipment financing',
    'business term loans',
    'commercial real estate financing',
    'fix and flip loans',
    'business acquisition loans',
    'business financing advisor',
    'Credit Banc',
  ],
  authors: [{ name: 'Credit Banc', url: SITE.baseUrl }],
  creator: 'Credit Banc',
  publisher: 'Credit Banc',
  category: 'finance',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE.baseUrl,
    siteName: 'Credit Banc',
    title: TITLE,
    description: DESCRIPTION,
    // og:image comes from app/opengraph-image.tsx (a real 1200×630 PNG).
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    // twitter:image comes from app/twitter-image.tsx.
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.ico' }],
    apple: [{ url: '/favicon.ico' }],
  },
};

const ORGANIZATION_LD = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'FinancialService'],
  '@id': `${SITE.baseUrl}#organization`,
  name: 'Credit Banc',
  alternateName: ['Credit Banc Financial', 'Creditbanc'],
  legalName: 'Credit Banc',
  url: SITE.baseUrl,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE.baseUrl}/dark%20logo.svg`,
    width: 400,
    height: 100,
  },
  image: `${SITE.baseUrl}/dark%20logo.svg`,
  description: DESCRIPTION,
  slogan: 'Credit & capital to grow',
  email: SITE.email,
  telephone: `+1-${SITE.phone}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  areaServed: {
    '@type': 'Country',
    name: 'United States',
  },
  serviceType: [
    'SBA financing',
    'Real estate financing',
    'Small business funding',
    'Working capital',
    'Equipment financing',
    'Lines of credit',
    'Term loans',
    'Commercial mortgages',
  ],
  knowsAbout: [
    'SBA 7(a) loans',
    'SBA 504 loans',
    'Working capital loans',
    'Equipment financing',
    'Lines of credit',
    'Commercial real estate financing',
    'Fix and flip financing',
    'Business acquisition financing',
    'Refinancing',
    'Startup financing',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: `+1-${SITE.phone}`,
      email: SITE.email,
      availableLanguage: ['English'],
      areaServed: 'US',
    },
  ],
  sameAs: [
    SOCIAL.facebook,
    SOCIAL.instagram,
    SOCIAL.linkedin,
    SOCIAL.youtube,
    SOCIAL.trustpilot,
  ],
};

const WEBSITE_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.baseUrl}#website`,
  url: SITE.baseUrl,
  name: 'Credit Banc',
  publisher: { '@id': `${SITE.baseUrl}#organization` },
  inLanguage: 'en-US',
};

const SERVICE_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.baseUrl}${ROUTES.sba}#service`,
    name: 'SBA Financing',
    serviceType: 'SBA loan',
    provider: { '@id': `${SITE.baseUrl}#organization` },
    areaServed: 'US',
    description:
      'Government-backed financing for working capital, acquisitions, real estate, refinancing, startup costs, and larger growth plans. Terms up to 25 years.',
    url: `${SITE.baseUrl}${ROUTES.sba}`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.baseUrl}${ROUTES.realEstate}#service`,
    name: 'Real Estate Financing',
    serviceType: 'Commercial real estate loan',
    provider: { '@id': `${SITE.baseUrl}#organization` },
    areaServed: 'US',
    description:
      'Property financing options for investors and business owners, including rentals, flips, construction, commercial mortgages, and owner-occupied real estate.',
    url: `${SITE.baseUrl}${ROUTES.realEstate}`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.baseUrl}${ROUTES.smallBusiness}#service`,
    name: 'Small Business Funding',
    serviceType: 'Small business loan',
    provider: { '@id': `${SITE.baseUrl}#organization` },
    areaServed: 'US',
    description:
      'Working capital, equipment financing, lines of credit, term loans, and other funding options for everyday business needs and growth. Up to $250K with instant decisions.',
    url: `${SITE.baseUrl}${ROUTES.smallBusiness}`,
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable}`}
    >
      <head>
        {/* Plain <script> tags so the JSON-LD is in the server HTML; next/script's beforeInteractive injects it client-side. */}
        <script
          id="ld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }}
        />
        <script
          id="ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_LD) }}
        />
        <script
          id="ld-services"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_LD) }}
        />
        {/* ChatGPT Ads measurement. Renders nothing until the pixel ID is set. */}
        <OpenAIPixel />
      </head>
      <body>
        <Providers>{children}</Providers>
        <OpenAIPageView />
      </body>
    </html>
  );
}
