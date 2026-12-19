import { Metadata } from 'next';
import LandingPageView from '../../src/components/LandingPageView';
import JsonLd, { breadcrumbSchema, faqSchema, serviceSchema } from '../../src/components/JsonLd';
import { LANDING_PAGES } from '../../src/landingPages';

const config = LANDING_PAGES.international;
const url = `https://www.webtotalsolution.com/${config.slug}`;

export const metadata: Metadata = {
  title: { absolute: config.meta.title },
  description: config.meta.description,
  alternates: { canonical: url },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url,
    siteName: 'Web Total Solution',
    title: config.meta.title,
    description: config.meta.description,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: config.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: config.meta.title,
    description: config.meta.description,
    images: ['/og-image.png'],
  },
};

export default function InternationalPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: config.serviceName,
            description: config.meta.description,
            url,
            areaServed: ['United States', 'United Kingdom', 'United Arab Emirates'].map((name) => ({ '@type': 'Country', name })),
          }),
          faqSchema(config.faqs),
          breadcrumbSchema([
            { name: 'Home', url: 'https://www.webtotalsolution.com/' },
            { name: config.serviceName, url },
          ]),
        ]}
      />
      <LandingPageView config={config} />
    </>
  );
}
