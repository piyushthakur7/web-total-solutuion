import { WEBSITE_STARTING_PRICE } from '../../src/siteContent';
import { Metadata } from 'next';
import PricingView, { PRICING_FAQS } from '../../src/components/PricingView';
import JsonLd, { breadcrumbSchema, faqSchema } from '../../src/components/JsonLd';

const description = `Website packages start at ${WEBSITE_STARTING_PRICE}. Get a written quote after we review your project scope.`;

export const metadata: Metadata = {
  title: 'Startup Website Pricing | Landing Pages & Marketing Sites',
  description,
  alternates: {
    canonical: 'https://www.webtotalsolution.com/pricing',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.webtotalsolution.com/pricing',
    siteName: 'Web Total Solution',
    title: 'Startup Website Pricing | Web Total Solution',
    description,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Web Total Solution pricing' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Startup Website Pricing | Web Total Solution',
    description,
    images: ['/og-image.png'],
  },
};

export default function Pricing() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: 'https://www.webtotalsolution.com/' },
          { name: 'Pricing', url: 'https://www.webtotalsolution.com/pricing' },
        ])}
      />
      <JsonLd data={faqSchema(PRICING_FAQS)} />
      <PricingView />
    </>
  );
}
