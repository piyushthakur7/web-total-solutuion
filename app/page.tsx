import { Metadata } from 'next';
import HomeView from '../src/components/HomeView';
import JsonLd, { faqSchema } from '../src/components/JsonLd';
import { HOME_FAQS } from '../src/siteContent';

const title = 'Next.js Websites for Funded Startups and SaaS | Web Total Solution';
const description =
  'Next.js websites for funded startups and SaaS companies: strategy, design and development from a founder-led studio in India working with clients worldwide.';

// Portfolio content is served from InsForge; re-check every 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://www.webtotalsolution.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.webtotalsolution.com',
    siteName: 'Web Total Solution',
    title,
    description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Web Total Solution: Next.js websites for startups and SaaS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />
      <HomeView />
    </>
  );
}
