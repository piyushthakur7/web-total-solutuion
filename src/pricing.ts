<<<<<<< HEAD
import { WEBSITE_STARTING_PRICE } from './siteContent';
=======
import { WEBSITE_PACKAGES, type WebsitePackage, formatUsd, getPackage } from './siteContent';
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0

export const BUDGET_RANGES = [
  `Under ${WEBSITE_STARTING_PRICE}`,
  WEBSITE_STARTING_PRICE,
  `Above ${WEBSITE_STARTING_PRICE}`,
  'Not sure yet',
];

<<<<<<< HEAD
// Accept a submission from an enquiry form that was already open when pricing changed.
const LEGACY_BUDGET_RANGES = [
  'Under ₹9,999', '₹9,999 – ₹49,999', '₹49,999 – ₹99,999', '₹99,999 – ₹2,00,000', 'Above ₹2,00,000',
  'Under $1,200', '$1,200 – $2,500', '$2,500 – $5,000', '$5,000 – $10,000', 'Above $10,000',
];

export function isWebsiteBudget(value: string) {
  return BUDGET_RANGES.includes(value) || LEGACY_BUDGET_RANGES.includes(value);
=======
/** A saved selection takes priority over IP location. Unknown countries use USD. */
export function resolvePricingMarket(country?: string | null, preference?: string | null): PricingMarket {
  if (preference === 'india' || preference === 'international') return preference;
  return country?.trim().toUpperCase() === 'IN' ? 'india' : 'international';
}

export function pricingCurrency(market: PricingMarket) {
  return market === 'india' ? 'INR' : 'USD';
}

export function websitePackagesForMarket(market: PricingMarket): WebsitePackage[] {
  return market === 'india'
    ? WEBSITE_PACKAGES.map((pkg) => ({ ...pkg, ...pkg.india }))
    : WEBSITE_PACKAGES;
}

export function websitePackageForMarket(slug: string | null | undefined, market: PricingMarket): WebsitePackage | undefined {
  const pkg = getPackage(slug);
  return pkg && market === 'india' ? { ...pkg, ...pkg.india } : pkg;
}

export function packageAmount(pkg: WebsitePackage, market: PricingMarket) {
  return market === 'india' ? pkg.fromInr : pkg.from;
}

export function formatPackagePrice(pkg: WebsitePackage, market: PricingMarket) {
  return market === 'india' ? `₹${pkg.fromInr.toLocaleString('en-IN')}` : formatUsd(pkg.from);
}

export function budgetRanges(market: PricingMarket): string[] {
  const prices = WEBSITE_PACKAGES.map((pkg) => formatPackagePrice(pkg, market));
  const upper = market === 'india' ? '₹2,00,000' : '$10,000';
  return [`Under ${prices[0]}`, `${prices[0]} – ${prices[1]}`, `${prices[1]} – ${prices[2]}`,
    `${prices[2]} – ${upper}`, `Above ${upper}`, 'Not sure yet'];
}

/** Localize existing website-package prose; care-plan and CRM prices stay intact. */
export function localizePricingText(text: string, market: PricingMarket): string {
  if (market !== 'india') return text;
  let result = text;
  for (const pkg of WEBSITE_PACKAGES) {
    result = result.replaceAll(pkg.name, pkg.india.name);
    const usd = formatUsd(pkg.from).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    result = result.replace(new RegExp(`${usd}(?!\\d|,\\d)(?: USD)?`, 'g'), (match) =>
      `${formatPackagePrice(pkg, market)}${match.endsWith(' USD') ? ' INR' : ''}`);
  }
  return result
    .replace(/starting prices in USD/gi, 'starting prices in INR')
    .replace(/starting price in USD/g, 'starting price in INR')
    .replace(/Published USD starting prices/g, 'Published INR starting prices')
    .replace(/all in USD/g, 'all in INR')
    .replace(/quote in USD/g, 'quote in INR')
    .replace(/Quoted and paid in USD/g, 'Quoted and paid in INR');
}

/** Plain content objects only; never mutates the shared international content. */
export function localizeWebsiteContent<T>(value: T, market: PricingMarket): T {
  if (typeof value === 'string') return localizePricingText(value, market) as T;
  if (Array.isArray(value)) return value.map((item) => localizeWebsiteContent(item, market)) as T;
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, localizeWebsiteContent(item, market)]),
  ) as T;
  return value;
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
}
