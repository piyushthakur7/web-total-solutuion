/** Campaign pricing and enquiry budgets match the main website. */
<<<<<<< HEAD
import { BUDGET_RANGES, isWebsiteBudget } from './pricing';
import { LANDING_PAGE_PACKAGE, SUPPORT_DETAIL, WEBSITE_STARTING_PRICE, revisionLabel } from './siteContent';
=======
import { BUDGET_RANGES } from './lead';
import { INDIA_DOMAIN_HOSTING_TERM, SUPPORT_DETAIL, revisionLabel } from './siteContent';
import { budgetRanges, formatPackagePrice, pricingCurrency, websitePackagesForMarket, type PricingMarket } from './pricing';
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0

export const ADS_PATH = '/website-design-development';
export const ADS_CTA = 'Get My Website Quote';
export const ADS_WHATSAPP = 'https://wa.me/916291519364?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20business%20website.';

export const ADS_WEBSITE_TYPES = [
  'Business / Corporate', 'E-commerce', 'School / Coaching', 'Real Estate',
  'Interior Design', 'Clinic / Healthcare', 'Hotel / Hospitality', 'Custom Website',
] as const;
export const ADS_BUDGETS = BUDGET_RANGES;
export const ADS_TIMELINES = ['As soon as possible', 'Within a month', 'Within 1–3 months', 'Just exploring'] as const;
export const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid'] as const;

export interface AdsLead {
  name: string;
  phone: string;
  email: string;
  business: string;
  businessType: string;
  website: string;
  websiteType: string;
  budget: string;
  timeline: string;
  details: string;
}
export const EMPTY_ADS_LEAD: AdsLead = {
  name: '', phone: '', email: '', business: '', businessType: '', website: '',
  websiteType: '', budget: '', timeline: '', details: '',
};
export type AdsErrors = Partial<Record<keyof AdsLead, string>>;

export function validateAdsLead(fields: AdsLead): AdsErrors {
  const errors: AdsErrors = {};
  if (!fields.name.trim()) errors.name = 'Please enter your full name.';
  else if (fields.name.length > 120) errors.name = 'Please keep your name under 120 characters.';
  const digits = fields.phone.replace(/\D/g, '');
  if (!/^[+\d\s().-]+$/.test(fields.phone) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number, including your country code if outside India.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()) || fields.email.length > 254) {
    errors.email = 'Please enter an email address like you@company.com.';
  }
  for (const key of ['business', 'businessType', 'website'] as const) {
    if (fields[key].length > 240) errors[key] = 'Please keep this under 240 characters.';
  }
  if (fields.website && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(fields.website)) {
    errors.website = 'Enter the full website address, starting with https://, or leave it empty.';
  }
  if (fields.websiteType && !(ADS_WEBSITE_TYPES as readonly string[]).includes(fields.websiteType)) errors.websiteType = 'Choose a website type from the list.';
  if (fields.budget && !isWebsiteBudget(fields.budget)) errors.budget = 'Choose a budget from the list.';
  if (fields.timeline && !(ADS_TIMELINES as readonly string[]).includes(fields.timeline)) errors.timeline = 'Choose a timeline from the list.';
  if (fields.details.length > 2000) errors.details = 'Please keep project details under 2,000 characters.';
  return errors;
}

/** Allowlisted campaign values only; arbitrary query parameters never enter the CRM. */
export function campaignFromSearch(search: string): Record<string, string> {
  const params = new URLSearchParams(search);
  return Object.fromEntries(CAMPAIGN_KEYS.flatMap((key) => {
    const value = params.get(key)?.replace(/[\x00-\x1f\x7f]/g, '').slice(0, 200);
    return value ? [[key, value]] : [];
  }));
}

<<<<<<< HEAD
export function adsLeadMessage(fields: AdsLead, campaign: Record<string, string>) {
  const lines = [
    'Website design & development campaign enquiry',
    `Offer viewed: ${LANDING_PAGE_PACKAGE.name}, starting at ${WEBSITE_STARTING_PRICE}; final scope subject to written quote.`,
=======
export function adsLeadMessage(fields: AdsLead, campaign: Record<string, string>, market: PricingMarket = 'international') {
  const [starter] = websitePackagesForMarket(market);
  const lines = [
    'Website design & development campaign enquiry',
    `Offer viewed: ${starter.name}, starting at ${formatPackagePrice(starter, market)} ${pricingCurrency(market)}; final scope subject to written quote.`,
    `Website pricing region: ${market}`,
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
    `Name: ${fields.name}`, `Email: ${fields.email}`, `Phone / WhatsApp: ${fields.phone}`,
    fields.business && `Business name: ${fields.business}`,
    fields.businessType && `Business type: ${fields.businessType}`,
    fields.website && `Current website: ${fields.website}`,
    fields.websiteType && `Website required: ${fields.websiteType}`,
    fields.budget && `Approximate budget: ${fields.budget}`,
    fields.timeline && `Expected timeline: ${fields.timeline}`,
    `Project details: ${fields.details || '(not provided)'}`,
    ...Object.entries(campaign).map(([key, value]) => `${key}: ${value}`),
  ];
  return lines.filter(Boolean).join('\n');
}

<<<<<<< HEAD
export const ADS_FAQS = [
  { question: 'How much does a business website cost?', answer: `Our website packages start at ${WEBSITE_STARTING_PRICE}. We confirm the final price in writing after reviewing your requirements. E-commerce and application development are quoted separately.` },
  { question: `What is included in the ${LANDING_PAGE_PACKAGE.name}?`, answer: `${LANDING_PAGE_PACKAGE.scope} Included: ${LANDING_PAGE_PACKAGE.includes.join('; ')}. ${revisionLabel(LANDING_PAGE_PACKAGE)}. Additional pages, copywriting and integrations are quoted separately.` },
  { question: 'How long does development take?', answer: 'We confirm a delivery estimate after reviewing your requirements, content and integrations. Your quote includes the agreed schedule. Content readiness and design approvals affect the launch date.' },
  { question: 'Will my website work on mobile?', answer: 'Yes. Websites are built responsively and checked on mobile, tablet and desktop so visitors can read your content and contact your business across screen sizes.' },
  { question: 'Can you redesign my existing website?', answer: 'Yes. Share your current website and what you want to improve. We review the existing pages, content and functionality, then quote for the redesign and any migration work.' },
  { question: 'Are domain, hosting and taxes included?', answer: 'Domain registration, hosting, renewals and paid tools are separate from the package price. These costs and any applicable taxes are itemised in the written quote. Ask us for the complete first-year and recurring costs before proceeding.' },
  { question: 'Can I add an online store or custom features?', answer: 'Yes. Online payments, product catalogues, bookings, dashboards and advanced integrations are scoped and priced separately. Tell us what you need and we will recommend a suitable approach.' },
  { question: 'What support is available after launch?', answer: SUPPORT_DETAIL },
];
=======
export function adsFaqs(market: PricingMarket) {
  const packages = websitePackagesForMarket(market);
  const [starter] = packages;
  const currency = pricingCurrency(market);
  return [
    { question: 'How much does a business website cost?', answer: `Our website packages start at ${packages.map((pkg) => `${formatPackagePrice(pkg, market)} ${currency} for the ${pkg.name}`).join(', ')}. The final quote follows a scope review. E-commerce and application development are quoted separately.` },
    { question: `What is included in the ${starter.name}?`, answer: `${starter.scope} Included: ${starter.includes.join('; ')}. ${revisionLabel(starter)}. Additional pages, copywriting and integrations are quoted separately.` },
    { question: 'How long does development take?', answer: 'We confirm a delivery estimate after reviewing your requirements, content and integrations. Your quote includes the agreed schedule. Content readiness and design approvals affect the launch date.' },
    { question: 'Will my website work on mobile?', answer: 'Yes. Websites are built responsively and checked on mobile, tablet and desktop so visitors can read your content and contact your business across screen sizes.' },
    { question: 'Can you redesign my existing website?', answer: 'Yes. Share your current website and what you want to improve. We review the existing pages, content and functionality, then quote for the redesign and any migration work.' },
    { question: 'Are domain, hosting and taxes included?', answer: market === 'india'
      ? `${INDIA_DOMAIN_HOSTING_TERM} Paid tools and applicable taxes are listed in the quote.`
      : 'Domain registration, hosting, renewals and paid tools are separate from the package price. These costs and any applicable taxes are itemised in the written quote.' },
    { question: 'Can I add an online store or custom features?', answer: 'Yes. Online payments, product catalogues, bookings, dashboards and advanced integrations are scoped and priced separately. Tell us what you need and we will recommend a suitable approach.' },
    { question: 'What support is available after launch?', answer: SUPPORT_DETAIL },
  ];
}
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
